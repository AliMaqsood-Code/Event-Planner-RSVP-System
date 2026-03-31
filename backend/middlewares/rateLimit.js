const redis = require('../config/redis');
const {sendError} = require('../utils/responseFormat');
require('dotenv').config();

const rateLimit = ({maxRequests} = {}) =>{
    const maxReq =  maxRequests|| parseInt(process.env.MAX_REQUESTS);
    const reqWindow = parseInt(process.env.REQUEST_WINDOW);
    const blockWindow = parseInt(process.env.BLOCK_WINDOW);

    return async(req,res,next)=>{
        try{
            const ip=req.ip.replace('::ffff:', '');
            const key=`blocked:${ip}`;
            const countKey=`count:${ip}`;

            const isBlocked = await redis.get(key);
            if (isBlocked){
                const ttl= await redis.ttl(key);
                const minuteLeft=Math.max(1,Math.ceil(ttl/60));
                return sendError(res,null,`Too many requests. Try again after ${minuteLeft} minute(s).`,429);
            }

            const requests = await redis.incr(countKey);
            if (requests === 1){
                await redis.expire(countKey, reqWindow);
            }

            if (requests > maxReq){
                await redis.set(key, true, 'EX', blockWindow);
                return sendError(res,null,`Too many requests. You are blocked for ${Math.ceil(blockWindow/60)} minute(s).`,429);
            }
            
            next();
        } catch(err){
            console.error('Rate Limiting Error:', err);
            return sendError(res,null,'Internal Server Error',500);
        }
    };
};

module.exports=rateLimit;