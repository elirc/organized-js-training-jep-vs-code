/**
 * Category Routes
 * API endpoints for category operations
 */

const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const validate = require('../middleware/validate');
const { questionSchema } = require('../utils/validationSchemas');
const { requireUser } = require('../middleware/requireUser');

// PUT /api/categories/:id - Update category
router.put('/:id', requireUser, categoryController.updateCategory);

// DELETE /api/categories/:id - Delete category
router.delete('/:id', requireUser, categoryController.deleteCategory);

// POST /api/categories/:id/questions - Add question to category
router.post('/:id/questions', requireUser, validate(questionSchema), categoryController.addQuestion);

module.exports = router;
