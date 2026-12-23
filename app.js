const express = require('express');

const app = express();
const PORT = 3000;

const profileRoutes = require('./routes/profileRoutes');

app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Main route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Personal Portfolio Management System!'
    });
});

// Profile routes
app.use('/api/profiles', profileRoutes);

// 404 middleware
app.use((req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);
    error.status = 404;
    next(error);
});

// Error handler
app.use((err, req, res, next) => {
    const statusCode = err.status || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});