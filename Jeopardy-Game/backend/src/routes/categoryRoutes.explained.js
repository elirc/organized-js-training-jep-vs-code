// Explained copy of: backend/src/routes/categoryRoutes.js
// This file adds beginner-friendly comments above each line.

/**
 * Category Routes
 * API endpoints for category operations
 */

// Line 6: Load a dependency using CommonJS require.
const express = require('express');
// Line 7: Define a variable or constant for later use.
const router = express.Router();
// Line 8: Load a dependency using CommonJS require.
const categoryController = require('../controllers/categoryController');
// Line 9: Load a dependency using CommonJS require.
const validate = require('../middleware/validate');
// Line 10: Load a dependency using CommonJS require.
const { questionSchema } = require('../utils/validationSchemas');
// Line 11: Load a dependency using CommonJS require.
const { requireUser } = require('../middleware/requireUser');

// PUT /api/categories/:id - Update category
// Line 14: Define an API route on the Express router.
router.put('/:id', requireUser, categoryController.updateCategory);

// DELETE /api/categories/:id - Delete category
// Line 17: Define an API route on the Express router.
router.delete('/:id', requireUser, categoryController.deleteCategory);

// POST /api/categories/:id/questions - Add question to category
// Line 20: Define an API route on the Express router.
router.post('/:id/questions', requireUser, validate(questionSchema), categoryController.addQuestion);

// Line 22: Export functions or values for other files to import.
module.exports = router;
