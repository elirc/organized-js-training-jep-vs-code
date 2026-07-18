// Explained copy of: backend/src/middleware/requireUser.js
// This file adds beginner-friendly comments above each line.

// Line 1: Load a dependency using CommonJS require.
const prisma = require('../config/database');

// Line 3: Define a variable or constant for later use.
const parseUserId = (req) => {
// Line 4: Define a variable or constant for later use.
    const raw = req.header('x-user-id');
// Line 5: Define a variable or constant for later use.
    const id = raw ? parseInt(raw, 10) : NaN;
// Line 6: Return a value (often JSX or data) from this function.
    return Number.isNaN(id) ? null : id;
// Line 7: This line performs part of the file's logic.
};

// Line 9: Define a variable or constant for later use.
const requireUser = async (req, res, next) => {
// Line 10: Define a variable or constant for later use.
    const userId = parseUserId(req);
// Line 11: Start a conditional check to choose different logic.
    if (!userId) {
// Line 12: Return a value (often JSX or data) from this function.
        return res.status(401).json({
// Line 13: This line performs part of the file's logic.
            success: false,
// Line 14: This line performs part of the file's logic.
            error: 'Missing or invalid X-User-Id header',
// Line 15: This line performs part of the file's logic.
        });
// Line 16: This line performs part of the file's logic.
    }

// Line 18: Define a variable or constant for later use.
    const user = await prisma.user.findUnique({ where: { id: userId } });
// Line 19: Start a conditional check to choose different logic.
    if (!user) {
// Line 20: Return a value (often JSX or data) from this function.
        return res.status(401).json({
// Line 21: This line performs part of the file's logic.
            success: false,
// Line 22: This line performs part of the file's logic.
            error: 'User not found',
// Line 23: This line performs part of the file's logic.
        });
// Line 24: This line performs part of the file's logic.
    }

// Line 26: Read data from the incoming request.
    req.user = user;
// Line 27: This line performs part of the file's logic.
    next();
// Line 28: This line performs part of the file's logic.
};

// Line 30: Define a variable or constant for later use.
const optionalUser = async (req, res, next) => {
// Line 31: Define a variable or constant for later use.
    const userId = parseUserId(req);
// Line 32: Start a conditional check to choose different logic.
    if (!userId) {
// Line 33: Return a value (often JSX or data) from this function.
        return next();
// Line 34: This line performs part of the file's logic.
    }

// Line 36: Define a variable or constant for later use.
    const user = await prisma.user.findUnique({ where: { id: userId } });
// Line 37: Start a conditional check to choose different logic.
    if (user) {
// Line 38: Read data from the incoming request.
        req.user = user;
// Line 39: This line performs part of the file's logic.
    }
// Line 40: This line performs part of the file's logic.
    next();
// Line 41: This line performs part of the file's logic.
};

// Line 43: Export functions or values for other files to import.
module.exports = {
// Line 44: This line performs part of the file's logic.
    requireUser,
// Line 45: This line performs part of the file's logic.
    optionalUser,
// Line 46: This line performs part of the file's logic.
};
