import axios from 'axios';

const CF_API_URL = 'https://codeforces.com/api';

export async function fetchCodeforcesProfile(handle: string) {
  try {
    const userResp = await axios.get(`${CF_API_URL}/user.info?handles=${handle}`);
    if (userResp.data.status !== 'OK') {
      throw new Error('Codeforces API failed');
    }

    const user = userResp.data.result[0];

    const ratingResp = await axios.get(`${CF_API_URL}/user.rating?handle=${handle}`);
    const ratings = ratingResp.data.status === 'OK' ? ratingResp.data.result : [];

    return {
      success: true,
      data: {
        handle: user.handle,
        rating: user.rating,
        maxRating: user.maxRating,
        rank: user.rank,
        maxRank: user.maxRank,
        contestsCount: ratings.length
      }
    };
  } catch (error: any) {
    console.error(`Error fetching Codeforces data for ${handle}:`, error.message);
    return { success: false, error: error.message };
  }
}
