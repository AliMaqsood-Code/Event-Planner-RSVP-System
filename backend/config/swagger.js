const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');
require('dotenv').config();

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Auth API',
            version: '1.0.0',
            description: 'API documentation for authentication routes',
        },
        servers: [
            { url: process.env.ALLOWED_ORIGIN},
        ],
    },
    apis: [path.join(__dirname, '..', 'docs', '**', '*.js')],
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);

module.exports = swaggerSpec;