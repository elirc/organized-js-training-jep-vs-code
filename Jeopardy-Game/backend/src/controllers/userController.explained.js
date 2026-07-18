// Explained copy of: backend/src/controllers/userController.js
// This file adds beginner-friendly comments above each line.

/**
 * User Controller
 * Handles HTTP requests for user operations
 */

// Line 6: Load a dependency using CommonJS require.
const userService = require('../services/userService');

// Line 8: Define a variable or constant for later use.
const createUser = async (req, res, next) => {
// Line 9: This line performs part of the file's logic.
    try {
// Line 10: Define a variable or constant for later use.
        const user = await userService.createUser(req.body);
// Line 11: Send a response back to the client.
        res.status(201).json({ success: true, data: user });
// Line 12: This line performs part of the file's logic.
    } catch (error) {
// Line 13: This line performs part of the file's logic.
        next(error);
// Line 14: This line performs part of the file's logic.
    }
// Line 15: This line performs part of the file's logic.
};

// Line 17: Define a variable or constant for later use.
const getUserById = async (req, res, next) => {
// Line 18: This line performs part of the file's logic.
    try {
// Line 19: Define a variable or constant for later use.
        const { id } = req.params;
// Line 20: Define a variable or constant for later use.
        const user = await userService.getUserById(parseInt(id));
// Line 21: Start a conditional check to choose different logic.
        if (!user) {
// Line 22: Return a value (often JSX or data) from this function.
            return res.status(404).json({ success: false, error: 'User not found' });
// Line 23: This line performs part of the file's logic.
        }
// Line 24: Send a response back to the client.
        res.json({ success: true, data: user });
// Line 25: This line performs part of the file's logic.
    } catch (error) {
// Line 26: This line performs part of the file's logic.
        next(error);
// Line 27: This line performs part of the file's logic.
    }
// Line 28: This line performs part of the file's logic.
};

// Line 30: Define a variable or constant for later use.
const searchUsers = async (req, res, next) => {
// Line 31: This line performs part of the file's logic.
    try {
// Line 32: Define a variable or constant for later use.
        const query = (req.query.q || '').trim();
// Line 33: Start a conditional check to choose different logic.
        if (!query) {
// Line 34: Return a value (often JSX or data) from this function.
            return res.json({ success: true, data: [] });
// Line 35: This line performs part of the file's logic.
        }
// Line 36: Define a variable or constant for later use.
        const users = await userService.searchUsers(query, req.user?.id);
// Line 37: Send a response back to the client.
        res.json({ success: true, data: users });
// Line 38: This line performs part of the file's logic.
    } catch (error) {
// Line 39: This line performs part of the file's logic.
        next(error);
// Line 40: This line performs part of the file's logic.
    }
// Line 41: This line performs part of the file's logic.
};

// Line 43: Export functions or values for other files to import.
module.exports = {
// Line 44: This line performs part of the file's logic.
    createUser,
// Line 45: This line performs part of the file's logic.
    getUserById,
// Line 46: This line performs part of the file's logic.
    searchUsers,
// Line 47: This line performs part of the file's logic.
};
