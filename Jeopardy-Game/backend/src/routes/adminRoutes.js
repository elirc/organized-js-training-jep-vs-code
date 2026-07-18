/**
 * Admin Routes
 * API endpoints for admin operations
 */

const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const requireAdmin = require('../middleware/requireAdmin');
const validate = require('../middleware/validate');
const { adminPublicAccessSchema } = require('../utils/validationSchemas');

router.use(requireAdmin);

// PUT /api/admin/users/:id/public-access
router.put(
    '/users/:id/public-access',
    validate(adminPublicAccessSchema),
    adminController.updatePublicAccess
);

module.exports = router;
