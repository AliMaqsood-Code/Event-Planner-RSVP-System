const {body} = require('express-validator');

const registerValidation=[
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required'),
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Invalid email format')
        .normalizeEmail(),
    body('password')
        .notEmpty().withMessage('Password is required')
        .isLength({min:8}).withMessage('Password must be at least 8 characters long')
        .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
        .matches(/[0-9]/).withMessage('Password must contain at least one number')
        .matches(/[^A-Za-z0-9]/).withMessage('Password must contain at least one special character')
        .matches(/^\S*$/).withMessage('Password cannot contain spaces'),
    body('confirmPassword')
        .notEmpty().withMessage('Confirm Password is required')
        .custom((value,{req}) =>{
            if(value !== req.body.password){
                throw new Error('Passwords do not match');
            }        return true;
        })
];

module.exports = {registerValidation};