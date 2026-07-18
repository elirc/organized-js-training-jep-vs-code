// Explained copy of: backend/src/controllers/playerController.js
// This file adds beginner-friendly comments above each line.

/**
 * Player Controller
 * Handles HTTP requests for player operations
 */

// Line 6: Load a dependency using CommonJS require.
const playerService = require('../services/playerService');

/**
 * Update a player (name, etc.)
 * PUT /api/players/:id
 */
// Line 12: Define a variable or constant for later use.
const updatePlayer = async (req, res, next) => {
// Line 13: This line performs part of the file's logic.
    try {
// Line 14: Define a variable or constant for later use.
        const { id } = req.params;
// Line 15: Define a variable or constant for later use.
        const playerData = req.body;
// Line 16: Define a variable or constant for later use.
        const player = await playerService.updatePlayer(parseInt(id), playerData);
// Line 17: Send a response back to the client.
        res.json({ success: true, data: player });
// Line 18: This line performs part of the file's logic.
    } catch (error) {
// Line 19: This line performs part of the file's logic.
        next(error);
// Line 20: This line performs part of the file's logic.
    }
// Line 21: This line performs part of the file's logic.
};

/**
 * Remove a player from session
 * DELETE /api/players/:id
 */
// Line 27: Define a variable or constant for later use.
const removePlayer = async (req, res, next) => {
// Line 28: This line performs part of the file's logic.
    try {
// Line 29: Define a variable or constant for later use.
        const { id } = req.params;
// Line 30: This line performs part of the file's logic.
        await playerService.removePlayer(parseInt(id));
// Line 31: Send a response back to the client.
        res.json({ success: true, message: 'Player removed successfully' });
// Line 32: This line performs part of the file's logic.
    } catch (error) {
// Line 33: This line performs part of the file's logic.
        next(error);
// Line 34: This line performs part of the file's logic.
    }
// Line 35: This line performs part of the file's logic.
};

/**
 * Get player's answer history
 * GET /api/players/:id/history
 */
// Line 41: Define a variable or constant for later use.
const getPlayerHistory = async (req, res, next) => {
// Line 42: This line performs part of the file's logic.
    try {
// Line 43: Define a variable or constant for later use.
        const { id } = req.params;
// Line 44: Define a variable or constant for later use.
        const history = await playerService.getPlayerHistory(parseInt(id));
// Line 45: Send a response back to the client.
        res.json({ success: true, data: history });
// Line 46: This line performs part of the file's logic.
    } catch (error) {
// Line 47: This line performs part of the file's logic.
        next(error);
// Line 48: This line performs part of the file's logic.
    }
// Line 49: This line performs part of the file's logic.
};

// Line 51: Export functions or values for other files to import.
module.exports = {
// Line 52: This line performs part of the file's logic.
    updatePlayer,
// Line 53: This line performs part of the file's logic.
    removePlayer,
// Line 54: This line performs part of the file's logic.
    getPlayerHistory,
// Line 55: This line performs part of the file's logic.
};
