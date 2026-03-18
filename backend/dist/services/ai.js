"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generatePortfolioAI = generatePortfolioAI;
const openai_1 = __importDefault(require("openai"));
const openai = new openai_1.default({
    apiKey: process.env.OPENAI_API_KEY,
});
async function generatePortfolioAI(githubData, codeforcesData, leetcodeData, linkedInUrl) {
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
    }
    catch (error) {
        console.error('Error generating AI Portfolio:', error.message);
        return { success: false, error: error.message };
    }
}
