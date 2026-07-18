// Explained copy of: backend/src/middleware/errorHandler.js
// This file adds beginner-friendly comments above each line.

/**
 * Error Handler Middleware
 * Centralized error handling for the API
 */

// Line 6: Define a variable or constant for later use.
const errorHandler = (err, req, res, next) => {
// Line 7: This line performs part of the file's logic.
    console.error('Error:', err);

    // Prisma errors
// Line 10: Start a conditional check to choose different logic.
    if (err.code) {
// Line 11: This line performs part of the file's logic.
        switch (err.code) {
// Line 12: This line performs part of the file's logic.
            case 'P2002':
// Line 13: Return a value (often JSX or data) from this function.
                return res.status(409).json({
// Line 14: This line performs part of the file's logic.
                    success: false,
// Line 15: This line performs part of the file's logic.
                    error: 'A record with this value already exists',
// Line 16: This line performs part of the file's logic.
                    details: err.meta?.target,
// Line 17: This line performs part of the file's logic.
                });
// Line 18: This line performs part of the file's logic.
            case 'P2025':
// Line 19: Return a value (often JSX or data) from this function.
                return res.status(404).json({
// Line 20: This line performs part of the file's logic.
                    success: false,
// Line 21: This line performs part of the file's logic.
                    error: 'Record not found',
// Line 22: This line performs part of the file's logic.
                });
// Line 23: This line performs part of the file's logic.
            case 'P2003':
// Line 24: Return a value (often JSX or data) from this function.
                return res.status(400).json({
// Line 25: This line performs part of the file's logic.
                    success: false,
// Line 26: This line performs part of the file's logic.
                    error: 'Foreign key constraint failed',
// Line 27: This line performs part of the file's logic.
                });
// Line 28: This line performs part of the file's logic.
        }
// Line 29: This line performs part of the file's logic.
    }

    // Joi validation errors
// Line 32: Start a conditional check to choose different logic.
    if (err.isJoi) {
// Line 33: Return a value (often JSX or data) from this function.
        return res.status(400).json({
// Line 34: This line performs part of the file's logic.
            success: false,
// Line 35: This line performs part of the file's logic.
            error: 'Validation error',
// Line 36: Loop over items to build a list of elements or data.
            details: err.details.map(d => d.message),
// Line 37: This line performs part of the file's logic.
        });
// Line 38: This line performs part of the file's logic.
    }

    // Custom errors with status code
// Line 41: Start a conditional check to choose different logic.
    if (err.statusCode) {
// Line 42: Return a value (often JSX or data) from this function.
        return res.status(err.statusCode).json({
// Line 43: This line performs part of the file's logic.
            success: false,
// Line 44: This line performs part of the file's logic.
            error: err.message,
// Line 45: This line performs part of the file's logic.
        });
// Line 46: This line performs part of the file's logic.
    }

    // Default error response
// Line 49: Send a response back to the client.
    res.status(500).json({
// Line 50: This line performs part of the file's logic.
        success: false,
// Line 51: This line performs part of the file's logic.
        error: process.env.NODE_ENV === 'production'
// Line 52: This line performs part of the file's logic.
            ? 'Internal server error'
// Line 53: This line performs part of the file's logic.
            : err.message,
// Line 54: This line performs part of the file's logic.
    });
// Line 55: This line performs part of the file's logic.
};

// Line 57: Export functions or values for other files to import.
module.exports = errorHandler;
