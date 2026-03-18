import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key_for_local_testing',
});

export async function generatePortfolioAI(githubData: any, codeforcesData: any, leetcodeData: any, linkedInUrl?: string) {
  try {
    const prompt = `
      You are an expert tech recruiter and AI copywriter. I will provide you with data from a software engineer's GitHub, Codeforces, and LeetCode. 
      Analyze the data and generate a JSON object representing their professional portfolio.

      GitHub Data:
      ${JSON.stringify(githubData)}
      
      Codeforces Data:
      ${JSON.stringify(codeforcesData)}
      
      LeetCode Data (if any):
      ${JSON.stringify(leetcodeData)}
      
      Return a VALID JSON object (with no markdown wrapping) matching the following structure:
      {
        "bio": "A professional and engaging 2-3 sentence bio",
        "projects": [
           { "name": "Repo Name", "description": "Engaging description based on repo", "techStack": ["Lang 1", "Lang 2"] }
        ],
        "skills": {
           "languages": ["..."],
           "frameworks": ["..."],
           "other": ["..."]
        },
        "aiInsights": {
           "strengths": ["...", "..."],
           "weaknesses": ["..."],
           "usp": "Unique Selling Proposition (1 sentence)",
           "recruiterMessage": "Why hire this candidate? (2 sentences)"
        },
        "score": 85
      }
      
      Make sure to calculate a purely heuristic 'score' from 0-100 based on their open-source contributions, competitive programming rating, and consistency.
    `;

    if (process.env.OPENAI_API_KEY === undefined || process.env.OPENAI_API_KEY === '') {
      // Mocked AI Response for Local Testing without an API Key
      return {
        success: true,
        data: {
          "bio": "I am a passionate software engineer specializing in scalable backend architectures and modern frontend frameworks. I thrive on solving complex computational problems and building robust user experiences.",
          "projects": [
            { "name": "AI Portfolio Generator", "description": "Developed an anti-fragile portfolio platform using Next.js and Prisma.", "techStack": ["Next.js", "TypeScript", "PostgreSQL"] },
            { "name": "Distributed Task Queue", "description": "Built a high-performance Redis-backed job queue for background processing.", "techStack": ["Node.js", "Redis", "Docker"] }
          ],
          "skills": {
            "languages": ["TypeScript", "Python", "Go"],
            "frameworks": ["React", "Next.js", "Express", "Tailwind CSS"],
            "other": ["PostgreSQL", "Redis", "Docker"]
          },
          "aiInsights": {
            "strengths": ["System Design", "Algorithm Optimization", "Rapid Prototyping"],
            "weaknesses": ["Low-level systems programming"],
            "usp": "Combines deep architectural knowledge with strong product intuition to deliver comprehensive, scalable solutions.",
            "recruiterMessage": "This candidate is a strong full-stack developer with a proven ability to build complex, anti-fragile systems from scratch. Their balance of system design and frontend polish makes them an immediate asset."
          },
          "score": 88
        }
      };
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      response_format: { type: 'json_object' }
    });

    return {
      success: true,
      data: JSON.parse(response.choices[0].message.content || '{}')
    };
  } catch (error: any) {
    console.error('Error generating AI Portfolio:', error.message);
    return { success: false, error: error.message };
  }
}
