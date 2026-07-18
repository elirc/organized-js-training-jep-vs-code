// Explained copy of: backend/src/routes/userRoutes.js
// This file adds beginner-friendly comments above each line.

/**
 * User Routes
 * API endpoints for user operations
 */

// Line 6: Load a dependency using CommonJS require.
const express = require('express');
// Line 7: Define a variable or constant for later use.
const router = express.Router();
// Line 8: Load a dependency using CommonJS require.
const userController = require('../controllers/userController');
// Line 9: Load a dependency using CommonJS require.
const { optionalUser } = require('../middleware/requireUser');
// Line 10: Load a dependency using CommonJS require.
const validate = require('../middleware/validate');
// Line 11: Load a dependency using CommonJS require.
const { userSchema } = require('../utils/validationSchemas');

// POST /api/users - Create user profile
// Line 14: Define an API route on the Express router.
router.post('/', validate(userSchema), userController.createUser);

// GET /api/users/search - Search users
// Line 17: Define an API route on the Express router.
router.get('/search', optionalUser, userController.searchUsers);

// GET /api/users/:id - Get user by ID
// Line 20: Define an API route on the Express router.
router.get('/:id', userController.getUserById);

// Line 22: Export functions or values for other files to import.
module.exports = router;
