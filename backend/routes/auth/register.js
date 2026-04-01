const express = require('express');
const router = express.Router();
require('dotenv').config();
const {validationResult} = require('express-validator');
const jwt = require('jsonwebtoken');
const {registerValidation} = require('../../validations/auth/registerValidation');
const {findUserByEmail} = require('../../controllers/auth/findUserByEmail');
const {hashPassword} = require('../../utils/hashing');
const {registerUser} = require('../../controllers/auth/registerUser');
const {sendSuccess,sendError}=require('../../utils/responseFormat');
const rateLimit = require('../../middlewares/rateLimit');

router.post('/register',rateLimit() ,registerValidation,async(req,res) =>{
        try{
            const errors = validationResult(req);
            if(!errors.isEmpty()){
                return sendError(res,null,errors.array()[0].msg,400);
            }

            const {name,email,password}=req.body;

            const userExists = await findUserByEmail(email);
            if (userExists){
                return sendError(res,null,'Email already in use',409);
            }

            const hashedPassword = await hashPassword(password);
            const User = await registerUser(name,email,hashedPassword);

            const token=jwt.sign({
                id: User.id,
                email: User.email,
            }, process.env.JWT_SECRET_KEY, {expiresIn: parseInt(process.env.NO_REMEMBER_ME_EXPIRATION)}
            );

            return sendSuccess(res,{token, user: {id: User.id, email: User.email, name: User.name}},'User registered successfully',201);
        } catch(err){
            console.error('Error in registration route:', err);
            return sendError(res,null,err.message || 'Server error',500);
        }
    }
);

module.exports = router;