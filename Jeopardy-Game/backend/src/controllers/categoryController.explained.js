// Explained copy of: backend/src/controllers/categoryController.js
// This file adds beginner-friendly comments above each line.

/**
 * Category Controller
 * Handles HTTP requests for category operations
 */

// Line 6: Load a dependency using CommonJS require.
const categoryService = require('../services/categoryService');
// Line 7: Load a dependency using CommonJS require.
const gameService = require('../services/gameService');

/**
 * Update a category
 * PUT /api/categories/:id
 */
// Line 13: Define a variable or constant for later use.
const updateCategory = async (req, res, next) => {
// Line 14: This line performs part of the file's logic.
    try {
// Line 15: Define a variable or constant for later use.
        const { id } = req.params;
// Line 16: Define a variable or constant for later use.
        const categoryData = req.body;
// Line 17: Read data from the incoming request.
        await gameService.assertCanEditByCategoryId(parseInt(id), req.user.id);
// Line 18: Define a variable or constant for later use.
        const category = await categoryService.updateCategory(parseInt(id), categoryData);
// Line 19: Send a response back to the client.
        res.json({ success: true, data: category });
// Line 20: This line performs part of the file's logic.
    } catch (error) {
// Line 21: This line performs part of the file's logic.
        next(error);
// Line 22: This line performs part of the file's logic.
    }
// Line 23: This line performs part of the file's logic.
};

/**
 * Delete a category
 * DELETE /api/categories/:id
 */
// Line 29: Define a variable or constant for later use.
const deleteCategory = async (req, res, next) => {
// Line 30: This line performs part of the file's logic.
    try {
// Line 31: Define a variable or constant for later use.
        const { id } = req.params;
// Line 32: Read data from the incoming request.
        await gameService.assertCanEditByCategoryId(parseInt(id), req.user.id);
// Line 33: This line performs part of the file's logic.
        await categoryService.deleteCategory(parseInt(id));
// Line 34: Send a response back to the client.
        res.json({ success: true, message: 'Category deleted successfully' });
// Line 35: This line performs part of the file's logic.
    } catch (error) {
// Line 36: This line performs part of the file's logic.
        next(error);
// Line 37: This line performs part of the file's logic.
    }
// Line 38: This line performs part of the file's logic.
};

/**
 * Add a question to a category
 * POST /api/categories/:id/questions
 */
// Line 44: Define a variable or constant for later use.
const addQuestion = async (req, res, next) => {
// Line 45: This line performs part of the file's logic.
    try {
// Line 46: Define a variable or constant for later use.
        const { id } = req.params;
// Line 47: Define a variable or constant for later use.
        const questionData = req.body;
// Line 48: Read data from the incoming request.
        await gameService.assertCanEditByCategoryId(parseInt(id), req.user.id);
// Line 49: Define a variable or constant for later use.
        const question = await categoryService.addQuestion(parseInt(id), questionData);
// Line 50: Send a response back to the client.
        res.status(201).json({ success: true, data: question });
// Line 51: This line performs part of the file's logic.
    } catch (error) {
// Line 52: This line performs part of the file's logic.
        next(error);
// Line 53: This line performs part of the file's logic.
    }
// Line 54: This line performs part of the file's logic.
};

// Line 56: Export functions or values for other files to import.
module.exports = {
// Line 57: This line performs part of the file's logic.
    updateCategory,
// Line 58: This line performs part of the file's logic.
    deleteCategory,
// Line 59: This line performs part of the file's logic.
    addQuestion,
// Line 60: This line performs part of the file's logic.
};
