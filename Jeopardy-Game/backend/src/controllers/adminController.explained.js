// Explained copy of: backend/src/controllers/adminController.js
// This file adds beginner-friendly comments above each line.

/**
 * Admin Controller
 * Handles admin-only operations
 */

// Line 6: Load a dependency using CommonJS require.
const userService = require('../services/userService');

// Line 8: Define a variable or constant for later use.
const updatePublicAccess = async (req, res, next) => {
// Line 9: This line performs part of the file's logic.
    try {
// Line 10: Define a variable or constant for later use.
        const { id } = req.params;
// Line 11: Define a variable or constant for later use.
        const { canPublishPublic } = req.body;
// Line 12: Define a variable or constant for later use.
        const user = await userService.setPublicAccess(
// Line 13: This line performs part of the file's logic.
            parseInt(id),
// Line 14: This line performs part of the file's logic.
            Boolean(canPublishPublic)
// Line 15: This line performs part of the file's logic.
        );
// Line 16: Send a response back to the client.
        res.json({ success: true, data: user });
// Line 17: This line performs part of the file's logic.
    } catch (error) {
// Line 18: This line performs part of the file's logic.
        next(error);
// Line 19: This line performs part of the file's logic.
    }
// Line 20: This line performs part of the file's logic.
};

// Line 22: Export functions or values for other files to import.
module.exports = {
// Line 23: This line performs part of the file's logic.
    updatePublicAccess,
// Line 24: This line performs part of the file's logic.
};
