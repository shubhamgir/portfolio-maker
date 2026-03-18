import axios from 'axios';

const GITHUB_API_URL = 'https://api.github.com';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

const headers: Record<string, string> = {
  'User-Agent': 'DevTrails-Portfolio-Generator'
};

if (GITHUB_TOKEN) {
  headers['Authorization'] = `token ${GITHUB_TOKEN}`;
}

export async function fetchGithubProfile(username: string) {
  try {
    const userResp = await axios.get(`${GITHUB_API_URL}/users/${username}`, { headers });
    const reposResp = await axios.get(`${GITHUB_API_URL}/users/${username}/repos?per_page=100&sort=pushed`, { headers });
    
    const user = userResp.data;
    const repos = reposResp.data.map((repo: any) => ({
      name: repo.name,
      description: repo.description,
      language: repo.language,
      stargazers_count: repo.stargazers_count,
      forks_count: repo.forks_count,
      html_url: repo.html_url,
      updated_at: repo.updated_at
    }));

    // Aggregate languages
    const languages: Record<string, number> = {};
    repos.forEach((repo: any) => {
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
        repos: repos.sort((a: any, b: any) => b.stargazers_count - a.stargazers_count).slice(0, 6) // Top 6 repos
      }
    };
  } catch (error: any) {
    console.error(`Error fetching GitHub data for ${username}:`, error.message);
    return { success: false, error: error.message };
  }
}
