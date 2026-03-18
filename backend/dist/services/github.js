"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchGithubProfile = fetchGithubProfile;
const axios_1 = __importDefault(require("axios"));
const GITHUB_API_URL = 'https://api.github.com';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const headers = GITHUB_TOKEN
    ? { Authorization: `token ${GITHUB_TOKEN}` }
    : {};
async function fetchGithubProfile(username) {
    try {
        const userResp = await axios_1.default.get(`${GITHUB_API_URL}/users/${username}`, { headers });
        const reposResp = await axios_1.default.get(`${GITHUB_API_URL}/users/${username}/repos?per_page=100&sort=pushed`, { headers });
        const user = userResp.data;
        const repos = reposResp.data.map((repo) => ({
            name: repo.name,
            description: repo.description,
            language: repo.language,
            stargazers_count: repo.stargazers_count,
            forks_count: repo.forks_count,
            html_url: repo.html_url,
            updated_at: repo.updated_at
        }));
        // Aggregate languages
        const languages = {};
        repos.forEach((repo) => {
            if (repo.language) {
                languages[repo.language] = (languages[repo.language] || 0) + 1;
            }
        });
        return {
            success: true,
            data: {
                profile: {
                    name: user.name,
                    login: user.login,
                    bio: user.bio,
                    public_repos: user.public_repos,
                    followers: user.followers,
                    avatar_url: user.avatar_url,
                    blog: user.blog
                },
                topLanguages: Object.entries(languages)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 5)
                    .map(([lang]) => lang),
                repos: repos.sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6) // Top 6 repos
            }
        };
    }
    catch (error) {
        console.error(`Error fetching GitHub data for ${username}:`, error.message);
        return { success: false, error: error.message };
    }
}
