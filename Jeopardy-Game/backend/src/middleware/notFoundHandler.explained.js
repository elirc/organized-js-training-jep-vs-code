// Explained copy of: backend/src/middleware/notFoundHandler.js
// This file adds beginner-friendly comments above each line.

/**
 * Not Found Handler Middleware
 * Handles 404 errors for undefined routes
 */

// Line 6: Define a variable or constant for later use.
const notFoundHandler = (req, res) => {
// Line 7: Send a response back to the client.
    res.status(404).json({
// Line 8: This line performs part of the file's logic.
        success: false,
// Line 9: This line performs part of the file's logic.
        error: 'Route not found',
// Line 10: Read data from the incoming request.
        path: req.originalUrl,
// Line 11: Read data from the incoming request.
        method: req.method,
// Line 12: This line performs part of the file's logic.
    });
// Line 13: This line performs part of the file's logic.
};

// Line 15: Export functions or values for other files to import.
module.exports = notFoundHandler;
