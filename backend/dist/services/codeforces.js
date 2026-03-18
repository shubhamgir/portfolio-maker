"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchCodeforcesProfile = fetchCodeforcesProfile;
const axios_1 = __importDefault(require("axios"));
const CF_API_URL = 'https://codeforces.com/api';
async function fetchCodeforcesProfile(handle) {
    try {
        const userResp = await axios_1.default.get(`${CF_API_URL}/user.info?handles=${handle}`);
        if (userResp.data.status !== 'OK') {
            throw new Error('Codeforces API failed');
        }
        const user = userResp.data.result[0];
        const ratingResp = await axios_1.default.get(`${CF_API_URL}/user.rating?handle=${handle}`);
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
    }
    catch (error) {
        console.error(`Error fetching Codeforces data for ${handle}:`, error.message);
        return { success: false, error: error.message };
    }
}
