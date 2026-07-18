/**
 * User Routes
 * API endpoints for user operations
 */

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { optionalUser } = require('../middleware/requireUser');
const validate = require('../middleware/validate');
const { userSchema } = require('../utils/validationSchemas');

// POST /api/users - Create user profile
router.post('/', validate(userSchema), userController.createUser);

// GET /api/users/search - Search users
router.get('/search', optionalUser, userController.searchUsers);

// GET /api/users/:id - Get user by ID
router.get('/:id', userController.getUserById);

module.exports = router;
