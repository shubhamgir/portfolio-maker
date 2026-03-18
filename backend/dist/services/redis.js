"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectRedis = connectRedis;
exports.getCache = getCache;
exports.setCache = setCache;
const redis_1 = require("redis");
const redisClient = (0, redis_1.createClient)({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});
redisClient.on('error', (err) => console.log('Redis Client Error', err));
let isConnected = false;
async function connectRedis() {
    if (!isConnected) {
        await redisClient.connect();
        isConnected = true;
        console.log('Connected to Redis');
    }
}
async function getCache(key) {
    if (!isConnected)
        await connectRedis();
    const value = await redisClient.get(key);
    return value ? JSON.parse(value) : null;
}
async function setCache(key, value, expirationInSeconds = 3600) {
    if (!isConnected)
        await connectRedis();
    await redisClient.setEx(key, expirationInSeconds, JSON.stringify(value));
}
exports.default = redisClient;
