import { Router } from 'express';
import { fetchGithubProfile } from '../services/github';
import { fetchCodeforcesProfile } from '../services/codeforces';
import { fetchLeetcodeProfile } from '../services/leetcode';
import { generatePortfolioAI } from '../services/ai';
import { getCache, setCache } from '../services/redis';
import prisma from '../utils/db';

const router = Router();

router.post('/generate', async (req, res) => {
  const { githubUsername, codeforcesHandle, leetcodeUsername, linkedinUrl } = req.body;

  if (!githubUsername) {
    return res.status(400).json({ error: 'GitHub username is required.' });
  }

  // Anti-fragility: Cache Check
  const cacheKey = `portfolio:${githubUsername}`;
  const cachedPortfolio = await getCache(cacheKey);
  if (cachedPortfolio) {
    return res.json({ success: true, data: cachedPortfolio, source: 'cache' });
  }

  try {
    // 1. Fetch Data
    const githubData = await fetchGithubProfile(githubUsername);
    let codeforcesData = null;
    
    if (codeforcesHandle) {
       const cfResp = await fetchCodeforcesProfile(codeforcesHandle);
       if (cfResp.success) codeforcesData = cfResp.data;
    }

    let leetcodeData = null;
    if (leetcodeUsername) {
       const lcResp = await fetchLeetcodeProfile(leetcodeUsername);
       if (lcResp.success) leetcodeData = lcResp.data;
    }

    // 2. Generate AI Portfolio
    const aiResp = await generatePortfolioAI(
      githubData.success ? githubData.data : { error: 'Failed to fetch GitHub' },
      codeforcesData,
      leetcodeData
    );

    if (!aiResp.success) {
      throw new Error('AI Generation failed');
    }

    const portfolioData = aiResp.data;

    // 3. Save to DB
    // First, find or create the User
    const user = await prisma.user.upsert({
      where: { githubUsername },
      update: { codeforcesHandle, leetcodeHandle: leetcodeUsername, linkedinUrl },
      create: { githubUsername, codeforcesHandle, leetcodeHandle: leetcodeUsername, linkedinUrl }
    });

    const savedPortfolio = await prisma.portfolio.create({
      data: {
        userId: user.id,
        bio: portfolioData.bio,
        projects: JSON.stringify(portfolioData.projects),
        skills: JSON.stringify(portfolioData.skills),
        aiInsights: JSON.stringify(portfolioData.aiInsights),
        score: portfolioData.score
      }
    });

    // 4. Cache the result (using the original un-stringified portfolioData so it is correct for frontend immediate response)
    const result = { 
      ...savedPortfolio,
      user,
      rawStats: {
        github: githubData.success ? githubData.data : null,
        codeforces: codeforcesData,
        leetcode: leetcodeData
      },
      projects: portfolioData.projects,
      skills: portfolioData.skills,
      aiInsights: portfolioData.aiInsights,
      generatedData: portfolioData 
    };
    await setCache(cacheKey, result, 86400); // Cache for 24 hours

    res.json({ success: true, data: result, source: 'fresh' });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  
  try {
    const portfolio = await prisma.portfolio.findUnique({
      where: { id },
      include: { user: true }
    });
    
    if (!portfolio) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }
    
    // Parse SQLite string fields back into JSON objects
    const parsedPortfolio = {
      ...portfolio,
      projects: typeof portfolio.projects === 'string' ? JSON.parse(portfolio.projects) : portfolio.projects,
      skills: typeof portfolio.skills === 'string' ? JSON.parse(portfolio.skills) : portfolio.skills,
      aiInsights: typeof portfolio.aiInsights === 'string' ? JSON.parse(portfolio.aiInsights) : portfolio.aiInsights,
      // For GET we won't have the live rawStats unless we re-fetch them. Since it's a portfolio view, we fetch them fresh!
    };
    
    // Asynchronously fetch fresh raw stats for the portfolio viewer so stats are always up to date!
    const [gh, cf, lc] = await Promise.all([
      fetchGithubProfile(portfolio.user.githubUsername),
      portfolio.user.codeforcesHandle ? fetchCodeforcesProfile(portfolio.user.codeforcesHandle) : Promise.resolve(null),
      portfolio.user.leetcodeHandle ? fetchLeetcodeProfile(portfolio.user.leetcodeHandle) : Promise.resolve(null)
    ]);
    
    (parsedPortfolio as any).rawStats = {
      github: gh?.success ? gh.data : null,
      codeforces: cf?.success ? cf.data : null,
      leetcode: lc?.success ? lc.data : null
    };

    res.json({ success: true, data: parsedPortfolio });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
