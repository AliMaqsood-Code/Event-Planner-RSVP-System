const express = require('express');
const cors = require('cors');
const { sendSuccess } = require('./utils/responseFormat');

const app = express();
app.use(cors());
app.use(express.json());

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
if(process.env.SWAGGER_ENABLE === 'true'){
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

// Routes
const authLoginRoutes = require('./routes/auth/login');

// API Routes
app.use('/api/v1/auth', authLoginRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
    sendSuccess(res, { status: 'Server is running' }, 'Server is healthy', 200);
});

module.exports = app;