// Explained copy of: backend/src/controllers/questionController.js
// This file adds beginner-friendly comments above each line.

/**
 * Question Controller
 * Handles HTTP requests for question operations
 */

// Line 6: Load a dependency using CommonJS require.
const questionService = require('../services/questionService');
// Line 7: Load a dependency using CommonJS require.
const gameService = require('../services/gameService');

/**
 * Get a question by ID
 * GET /api/questions/:id
 */
// Line 13: Define a variable or constant for later use.
const getQuestionById = async (req, res, next) => {
// Line 14: This line performs part of the file's logic.
    try {
// Line 15: Define a variable or constant for later use.
        const { id } = req.params;
// Line 16: Define a variable or constant for later use.
        const question = await questionService.getQuestionById(parseInt(id));

// Line 18: Start a conditional check to choose different logic.
        if (!question) {
// Line 19: Return a value (often JSX or data) from this function.
            return res.status(404).json({
// Line 20: This line performs part of the file's logic.
                success: false,
// Line 21: This line performs part of the file's logic.
                error: 'Question not found'
// Line 22: This line performs part of the file's logic.
            });
// Line 23: This line performs part of the file's logic.
        }

// Line 25: Send a response back to the client.
        res.json({ success: true, data: question });
// Line 26: This line performs part of the file's logic.
    } catch (error) {
// Line 27: This line performs part of the file's logic.
        next(error);
// Line 28: This line performs part of the file's logic.
    }
// Line 29: This line performs part of the file's logic.
};

/**
 * Update a question
 * PUT /api/questions/:id
 */
// Line 35: Define a variable or constant for later use.
const updateQuestion = async (req, res, next) => {
// Line 36: This line performs part of the file's logic.
    try {
// Line 37: Define a variable or constant for later use.
        const { id } = req.params;
// Line 38: Define a variable or constant for later use.
        const questionData = req.body;
// Line 39: Read data from the incoming request.
        await gameService.assertCanEditByQuestionId(parseInt(id), req.user.id);
// Line 40: Define a variable or constant for later use.
        const question = await questionService.updateQuestion(parseInt(id), questionData);
// Line 41: Send a response back to the client.
        res.json({ success: true, data: question });
// Line 42: This line performs part of the file's logic.
    } catch (error) {
// Line 43: This line performs part of the file's logic.
        next(error);
// Line 44: This line performs part of the file's logic.
    }
// Line 45: This line performs part of the file's logic.
};

/**
 * Delete a question
 * DELETE /api/questions/:id
 */
// Line 51: Define a variable or constant for later use.
const deleteQuestion = async (req, res, next) => {
// Line 52: This line performs part of the file's logic.
    try {
// Line 53: Define a variable or constant for later use.
        const { id } = req.params;
// Line 54: Read data from the incoming request.
        await gameService.assertCanEditByQuestionId(parseInt(id), req.user.id);
// Line 55: This line performs part of the file's logic.
        await questionService.deleteQuestion(parseInt(id));
// Line 56: Send a response back to the client.
        res.json({ success: true, message: 'Question deleted successfully' });
// Line 57: This line performs part of the file's logic.
    } catch (error) {
// Line 58: This line performs part of the file's logic.
        next(error);
// Line 59: This line performs part of the file's logic.
    }
// Line 60: This line performs part of the file's logic.
};

// Line 62: Export functions or values for other files to import.
module.exports = {
// Line 63: This line performs part of the file's logic.
    getQuestionById,
// Line 64: This line performs part of the file's logic.
    updateQuestion,
// Line 65: This line performs part of the file's logic.
    deleteQuestion,
// Line 66: This line performs part of the file's logic.
};
