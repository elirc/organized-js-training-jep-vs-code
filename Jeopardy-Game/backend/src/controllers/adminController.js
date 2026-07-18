/**
 * Admin Controller
 * Handles admin-only operations
 */

const userService = require('../services/userService');

const updatePublicAccess = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { canPublishPublic } = req.body;
        const user = await userService.setPublicAccess(
            parseInt(id),
            Boolean(canPublishPublic)
        );
        res.json({ success: true, data: user });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    updatePublicAccess,
};
