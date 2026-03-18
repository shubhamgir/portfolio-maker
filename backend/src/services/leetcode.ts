import axios from 'axios';

const LEETCODE_API_ENDPOINT = 'https://leetcode.com/graphql';

export async function fetchLeetcodeProfile(username: string) {
  try {
    const query = `
      query getUserProfile($username: String!) {
        matchedUser(username: $username) {
          profile {
            ranking
            reputation
          }
          submitStats {
            acSubmissionNum {
              difficulty
              count
            }
          }
        }
      }
    `;

    const variables = { username };

    const response = await axios.post(
      LEETCODE_API_ENDPOINT,
      {
        query,
        variables,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'DevTrails-Portfolio-Generator',
        },
      }
    );

    const data = response.data?.data?.matchedUser;

    if (!data) {
      throw new Error('LeetCode user not found or private profile');
    }

    const { profile, submitStats } = data;
    const acStats = submitStats.acSubmissionNum;

    return {
      success: true,
      data: {
        username,
        ranking: profile.ranking,
        reputation: profile.reputation,
        problemsSolved: acStats, // Array like [{difficulty: "All", count: 100}, ...]
        totalSolved: acStats.find((s: any) => s.difficulty === 'All')?.count || 0,
        easySolved: acStats.find((s: any) => s.difficulty === 'Easy')?.count || 0,
        mediumSolved: acStats.find((s: any) => s.difficulty === 'Medium')?.count || 0,
        hardSolved: acStats.find((s: any) => s.difficulty === 'Hard')?.count || 0,
      },
    };
  } catch (error: any) {
    console.error(`Error fetching LeetCode data for ${username}:`, error.message);
    return { success: false, error: error.message };
  }
}
