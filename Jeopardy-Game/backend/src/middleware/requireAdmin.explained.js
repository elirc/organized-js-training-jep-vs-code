// Explained copy of: backend/src/middleware/requireAdmin.js
// This file adds beginner-friendly comments above each line.

// Line 1: Define a variable or constant for later use.
const requireAdmin = (req, res, next) => {
// Line 2: Define a variable or constant for later use.
    const adminKey = req.header('x-admin-key');
// Line 3: Define a variable or constant for later use.
    const expected = process.env.ADMIN_KEY;

// Line 5: Start a conditional check to choose different logic.
    if (!expected) {
// Line 6: Return a value (often JSX or data) from this function.
        return res.status(500).json({
// Line 7: This line performs part of the file's logic.
            success: false,
// Line 8: This line performs part of the file's logic.
            error: 'ADMIN_KEY is not configured on the server',
// Line 9: This line performs part of the file's logic.
        });
// Line 10: This line performs part of the file's logic.
    }

// Line 12: Start a conditional check to choose different logic.
    if (!adminKey || adminKey !== expected) {
// Line 13: Return a value (often JSX or data) from this function.
        return res.status(401).json({
// Line 14: This line performs part of the file's logic.
            success: false,
// Line 15: This line performs part of the file's logic.
            error: 'Invalid admin key',
// Line 16: This line performs part of the file's logic.
        });
// Line 17: This line performs part of the file's logic.
    }

// Line 19: This line performs part of the file's logic.
    next();
// Line 20: This line performs part of the file's logic.
};

// Line 22: Export functions or values for other files to import.
module.exports = requireAdmin;
