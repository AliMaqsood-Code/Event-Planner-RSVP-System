const jwt = require('jsonwebtoken');
const {sendError} = require('../utils/responseFormat');
require('dotenv').config();

const jwtAuth = (req,res,next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer')){
            return sendError(res, null, 'Authorization header missing or malformed', 401);
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        req.user = decoded;
        next();
    } catch(err){
        console.error('JWT verification failed:', err);
        return sendError(res, null, 'Invalid or expired token', 401);
    }
};

module.exports = jwtAuth;