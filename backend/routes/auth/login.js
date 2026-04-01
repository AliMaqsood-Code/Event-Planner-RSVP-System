const express = require('express');
const router = express.Router();
const {validationResult} = require('express-validator');
const jwt = require('jsonwebtoken');
const {loginValidation} = require('../../validations/auth/loginValidation');
const {findUserByEmail} = require('../../controllers/auth/findUserByEmail');
const {comparePassword} = require('../../utils/hashing');
const {sendSuccess,sendError} = require('../../utils/responseFormat');
const {checkBlocked, recordFailedAttempt, resetAttempts} = require('../../utils/loginAttempt');
const rateLimit = require('../../middlewares/rateLimit');

router.post('/login',rateLimit() ,loginValidation, async (req, res) =>{
        try{
            const errors = validationResult(req);
            if(!errors.isEmpty()){
                return sendError(res,null,errors.array()[0].msg,400);
            }
            
            const {email, password, rememberMe=false} = req.body;
    
            const {blocked, retryAfter} = await checkBlocked(email);
            if (blocked){
                return sendError(res,null,`Too many failed attempts. Try again in ${retryAfter} minutes.`,429);
            }

            const user = await findUserByEmail(email);
            if (!user){
                return sendError(res,null,'User not found',404);
            }

            const isMatch = await comparePassword(password,user.password);
            if(!isMatch){
                await recordFailedAttempt(email);
                return sendError(res,null,'Invalid credentials',401);
            }

            const expiresIn = rememberMe
                ? parseInt(process.env.REMEMBER_ME_EXPIRATION)
                : parseInt(process.env.NO_REMEMBER_ME_EXPIRATION);

            const token=jwt.sign({
                id: user.id,
                email: user.email,
            }, process.env.JWT_SECRET_KEY, {expiresIn}
            );

            await resetAttempts(email);
            sendSuccess(res,{token, user: {id: user.id, email:user.email, name: user.name}},'Login successful',200);
        } catch (err){
            console.error('Login error:', err);
            sendError(res,null,'Server error',500);
        }
    }
);

module.exports = router;