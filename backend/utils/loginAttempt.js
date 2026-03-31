const redis = require('../config/redis');
require('dotenv').config();

const MAX_ATTEMPTS = parseInt(process.env.MAX_ATTEMPTS);
const BLOCK_TIME = parseInt(process.env.BLOCK_TIME);
const getKey=(identifier) => `login_attempts:${identifier}`;

const checkBlocked = async(identifier)=>{
    const attempts=await redis.get(getKey(identifier));
    if (parseInt(attempts) >= MAX_ATTEMPTS){

        let ttl = await redis.ttl(getKey(identifier));
        const retryAfterMinutes = Math.max(1, Math.ceil(ttl / 60));
        
        return{
            blocked: true,
            retryAfter: retryAfterMinutes,
        };
    }
    return{
        blocked: false,
        retryAfter: 0,
    };
};

const recordFailedAttempt = async(identifier)=>{
    const key=getKey(identifier);
    const attempts=await redis.incr(key);
    if (parseInt(attempts) ===1){
        await redis.expire(key, BLOCK_TIME);
    }
    return attempts;
}

const resetAttempts = async(identifier)=>{
    await redis.del(getKey(identifier));
};

module.exports = {checkBlocked, recordFailedAttempt, resetAttempts};