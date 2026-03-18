"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const github_1 = require("../services/github");
const codeforces_1 = require("../services/codeforces");
const ai_1 = require("../services/ai");
const redis_1 = require("../services/redis");
const db_1 = __importDefault(require("../utils/db"));
const router = (0, express_1.Router)();
router.post('/generate', async (req, res) => {
    const { githubUsername, codeforcesHandle, leetcodeUsername, linkedinUrl } = req.body;
    if (!githubUsername) {
        return res.status(400).json({ error: 'GitHub username is required.' });
    }
    // Anti-fragility: Cache Check
    const cacheKey = `portfolio:${githubUsername}`;
    const cachedPortfolio = await (0, redis_1.getCache)(cacheKey);
    if (cachedPortfolio) {
        return res.json({ success: true, data: cachedPortfolio, source: 'cache' });
    }
    try {
        // 1. Fetch Data
        const githubData = await (0, github_1.fetchGithubProfile)(githubUsername);
        let codeforcesData = null;
        if (codeforcesHandle) {
            const cfResp = await (0, codeforces_1.fetchCodeforcesProfile)(codeforcesHandle);
            if (cfResp.success)
                codeforcesData = cfResp.data;
        }
        // Fallback/mock for LeetCode / LinkedIn for now
        const leetcodeData = leetcodeUsername ? { mock: true, handle: leetcodeUsername, solved: 150 } : null;
        // 2. Generate AI Portfolio
        const aiResp = await (0, ai_1.generatePortfolioAI)(githubData.success ? githubData.data : { error: 'Failed to fetch GitHub' }, codeforcesData, leetcodeData);
        if (!aiResp.success) {
            throw new Error('AI Generation failed');
        }
        const portfolioData = aiResp.data;
        // 3. Save to DB
        // First, find or create the User
        const user = await db_1.default.user.upsert({
            where: { githubUsername },
            update: { codeforcesHandle, leetcodeHandle: leetcodeUsername, linkedinUrl },
            create: { githubUsername, codeforcesHandle, leetcodeHandle: leetcodeUsername, linkedinUrl }
        });
        const savedPortfolio = await db_1.default.portfolio.create({
            data: {
                userId: user.id,
                bio: portfolioData.bio,
                projects: portfolioData.projects,
                skills: portfolioData.skills,
                aiInsights: portfolioData.aiInsights,
                score: portfolioData.score
            }
        });
        // 4. Cache the result
        const result = { ...savedPortfolio, generatedData: portfolioData };
        await (0, redis_1.setCache)(cacheKey, result, 86400); // Cache for 24 hours
        res.json({ success: true, data: result, source: 'fresh' });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const portfolio = await db_1.default.portfolio.findUnique({
            where: { id },
            include: { user: true }
        });
        if (!portfolio) {
            return res.status(404).json({ error: 'Portfolio not found' });
        }
        res.json({ success: true, data: portfolio });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
exports.default = router;
