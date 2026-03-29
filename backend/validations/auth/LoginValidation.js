const {body} = require('express-validator');

const LoginValidation = [
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').notEmpty().withMessage('Password is required'),
    body('rememberMe').isBoolean().optional(),
]

module.exports = {LoginValidation};