// Explained copy of: backend/src/app.js
// This file adds beginner-friendly comments above each line.

/**
 * Main Express Application
 * Entry point for the Jeopardy API server
 */

// Line 6: Load a dependency using CommonJS require.
require('dotenv').config();

// Line 8: Load a dependency using CommonJS require.
const express = require('express');
// Line 9: Load a dependency using CommonJS require.
const cors = require('cors');
// Line 10: Load a dependency using CommonJS require.
const morgan = require('morgan');

// Import routes
// Line 13: Load a dependency using CommonJS require.
const gameRoutes = require('./routes/gameRoutes');
// Line 14: Load a dependency using CommonJS require.
const categoryRoutes = require('./routes/categoryRoutes');
// Line 15: Load a dependency using CommonJS require.
const questionRoutes = require('./routes/questionRoutes');
// Line 16: Load a dependency using CommonJS require.
const sessionRoutes = require('./routes/sessionRoutes');
// Line 17: Load a dependency using CommonJS require.
const playerRoutes = require('./routes/playerRoutes');
// Line 18: Load a dependency using CommonJS require.
const userRoutes = require('./routes/userRoutes');
// Line 19: Load a dependency using CommonJS require.
const friendRoutes = require('./routes/friendRoutes');
// Line 20: Load a dependency using CommonJS require.
const adminRoutes = require('./routes/adminRoutes');

// Import middleware
// Line 23: Load a dependency using CommonJS require.
const errorHandler = require('./middleware/errorHandler');
// Line 24: Load a dependency using CommonJS require.
const notFoundHandler = require('./middleware/notFoundHandler');

// Line 26: Define a variable or constant for later use.
const app = express();
// Line 27: Define a variable or constant for later use.
const PORT = process.env.PORT || 3001;

// ============================================
// MIDDLEWARE
// ============================================

// CORS configuration
// Line 34: Register middleware or routes with Express.
app.use(cors({
// Line 35: This line performs part of the file's logic.
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
// Line 36: This line performs part of the file's logic.
    credentials: true,
// Line 37: This line performs part of the file's logic.
}));

// Request logging
// Line 40: Register middleware or routes with Express.
app.use(morgan('dev'));

// Body parsing
// Line 43: Register middleware or routes with Express.
app.use(express.json());
// Line 44: Register middleware or routes with Express.
app.use(express.urlencoded({ extended: true }));

// ============================================
// ROUTES
// ============================================

// Health check endpoint
// Line 51: Define an HTTP endpoint handler.
app.get('/api/health', (req, res) => {
// Line 52: Send a response back to the client.
    res.json({
// Line 53: This line performs part of the file's logic.
        status: 'ok',
// Line 54: This line performs part of the file's logic.
        message: 'Jeopardy API is running',
// Line 55: This line performs part of the file's logic.
        timestamp: new Date().toISOString(),
// Line 56: This line performs part of the file's logic.
    });
// Line 57: This line performs part of the file's logic.
});

// API routes
// Line 60: Register middleware or routes with Express.
app.use('/api/games', gameRoutes);
// Line 61: Register middleware or routes with Express.
app.use('/api/categories', categoryRoutes);
// Line 62: Register middleware or routes with Express.
app.use('/api/questions', questionRoutes);
// Line 63: Register middleware or routes with Express.
app.use('/api/sessions', sessionRoutes);
// Line 64: Register middleware or routes with Express.
app.use('/api/players', playerRoutes);
// Line 65: Register middleware or routes with Express.
app.use('/api/users', userRoutes);
// Line 66: Register middleware or routes with Express.
app.use('/api/friends', friendRoutes);
// Line 67: Register middleware or routes with Express.
app.use('/api/admin', adminRoutes);

// ============================================
// ERROR HANDLING
// ============================================

// Handle 404 - Route not found
// Line 74: Register middleware or routes with Express.
app.use(notFoundHandler);

// Global error handler
// Line 77: Register middleware or routes with Express.
app.use(errorHandler);

// ============================================
// SERVER START
// ============================================

// Line 83: This line performs part of the file's logic.
app.listen(PORT, () => {
// Line 84: This line performs part of the file's logic.
    console.log(`Jeopardy API server running on http://localhost:${PORT}`);
// Line 85: This line performs part of the file's logic.
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
// Line 86: This line performs part of the file's logic.
});

// Line 88: Export functions or values for other files to import.
module.exports = app;
