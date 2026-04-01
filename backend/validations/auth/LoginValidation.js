const {body} = require('express-validator');

const loginValidation = [
    body('email')
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please provide a valid email')
        .normalizeEmail(),
    body('password')
        .notEmpty().withMessage('Password is required'),
    body('rememberMe')
        .isBoolean().optional(),
]

module.exports = {loginValidation};