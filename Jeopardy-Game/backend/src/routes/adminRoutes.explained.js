// Explained copy of: backend/src/routes/adminRoutes.js
// This file adds beginner-friendly comments above each line.

/**
 * Admin Routes
 * API endpoints for admin operations
 */

// Line 6: Load a dependency using CommonJS require.
const express = require('express');
// Line 7: Define a variable or constant for later use.
const router = express.Router();
// Line 8: Load a dependency using CommonJS require.
const adminController = require('../controllers/adminController');
// Line 9: Load a dependency using CommonJS require.
const requireAdmin = require('../middleware/requireAdmin');
// Line 10: Load a dependency using CommonJS require.
const validate = require('../middleware/validate');
// Line 11: Load a dependency using CommonJS require.
const { adminPublicAccessSchema } = require('../utils/validationSchemas');

// Line 13: Define an API route on the Express router.
router.use(requireAdmin);

// PUT /api/admin/users/:id/public-access
// Line 16: Define an API route on the Express router.
router.put(
// Line 17: This line performs part of the file's logic.
    '/users/:id/public-access',
// Line 18: This line performs part of the file's logic.
    validate(adminPublicAccessSchema),
// Line 19: This line performs part of the file's logic.
    adminController.updatePublicAccess
// Line 20: This line performs part of the file's logic.
);

// Line 22: Export functions or values for other files to import.
module.exports = router;
