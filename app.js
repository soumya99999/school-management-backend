const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const schoolRoutes = require('./routes/schoolRoutes');
const { testConnection } = require('./config/database');

// Initialize Express app
const app = express();

// Middleware
app.use(cors({
    origin: 'https://school-management-backend-production-ba3f.up.railway.app/'
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/', schoolRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'School Management API is running',
        timestamp: new Date().toISOString()
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to School Management API',
        endpoints: {
            addSchool: 'POST /addSchool',
            listSchools: 'GET /listSchools'
        }
    });
});

// 404 handler (Express 5 compatible)
app.all('/*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: err.message
    });
});

// Start server
const PORT = process.env.PORT || 8081;

async function startServer() {
    try {
        // Test database connection
        await testConnection();
        
        // Start the server
        app.listen(PORT, () => {
            console.log(`✅ Server running on port ${PORT}`);
            console.log(`💓 Health check: http://localhost:${PORT}/health`);
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error('🚨 Unhandled Promise Rejection:', err);
    process.exit(1);
});

startServer();

module.exports = app;
