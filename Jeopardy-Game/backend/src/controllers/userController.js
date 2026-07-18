/**
 * User Controller
 * Handles HTTP requests for user operations
 */

const userService = require('../services/userService');

const createUser = async (req, res, next) => {
    try {
        const user = await userService.createUser(req.body);
        res.status(201).json({ success: true, data: user });
    } catch (error) {
        next(error);
    }
};

const getUserById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await userService.getUserById(parseInt(id));
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }
        res.json({ success: true, data: user });
    } catch (error) {
        next(error);
    }
};

const searchUsers = async (req, res, next) => {
    try {
        const query = (req.query.q || '').trim();
        if (!query) {
            return res.json({ success: true, data: [] });
        }
        const users = await userService.searchUsers(query, req.user?.id);
        res.json({ success: true, data: users });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createUser,
    getUserById,
    searchUsers,
};
