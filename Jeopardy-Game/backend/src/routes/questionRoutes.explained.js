// Explained copy of: backend/src/routes/questionRoutes.js
// This file adds beginner-friendly comments above each line.

/**
 * Question Routes
 * API endpoints for question operations
 */

// Line 6: Load a dependency using CommonJS require.
const express = require('express');
// Line 7: Define a variable or constant for later use.
const router = express.Router();
// Line 8: Load a dependency using CommonJS require.
const questionController = require('../controllers/questionController');
// Line 9: Load a dependency using CommonJS require.
const { requireUser } = require('../middleware/requireUser');

// GET /api/questions/:id - Get question by ID
// Line 12: Define an API route on the Express router.
router.get('/:id', questionController.getQuestionById);

// PUT /api/questions/:id - Update question
// Line 15: Define an API route on the Express router.
router.put('/:id', requireUser, questionController.updateQuestion);

// DELETE /api/questions/:id - Delete question
// Line 18: Define an API route on the Express router.
router.delete('/:id', requireUser, questionController.deleteQuestion);

// Line 20: Export functions or values for other files to import.
module.exports = router;
