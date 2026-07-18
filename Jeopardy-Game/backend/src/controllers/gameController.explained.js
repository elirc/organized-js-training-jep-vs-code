// Explained copy of: backend/src/controllers/gameController.js
// This file adds beginner-friendly comments above each line.

/**
 * Game Controller
 * Handles HTTP requests for game CRUD operations
 */

// Line 6: Load a dependency using CommonJS require.
const gameService = require('../services/gameService');

/**
 * Get current user's games
 * GET /api/games
 */
// Line 12: Define a variable or constant for later use.
const getMyGames = async (req, res, next) => {
// Line 13: This line performs part of the file's logic.
    try {
// Line 14: Define a variable or constant for later use.
        const games = await gameService.getUserGames(req.user.id);
// Line 15: Send a response back to the client.
        res.json({ success: true, data: games });
// Line 16: This line performs part of the file's logic.
    } catch (error) {
// Line 17: This line performs part of the file's logic.
        next(error);
// Line 18: This line performs part of the file's logic.
    }
// Line 19: This line performs part of the file's logic.
};

/**
 * Get games shared with the current user
 * GET /api/games/shared
 */
// Line 25: Define a variable or constant for later use.
const getSharedGames = async (req, res, next) => {
// Line 26: This line performs part of the file's logic.
    try {
// Line 27: Define a variable or constant for later use.
        const games = await gameService.getSharedGames(req.user.id);
// Line 28: Send a response back to the client.
        res.json({ success: true, data: games });
// Line 29: This line performs part of the file's logic.
    } catch (error) {
// Line 30: This line performs part of the file's logic.
        next(error);
// Line 31: This line performs part of the file's logic.
    }
// Line 32: This line performs part of the file's logic.
};

/**
 * Get public games
 * GET /api/games/public
 */
// Line 38: Define a variable or constant for later use.
const getPublicGames = async (req, res, next) => {
// Line 39: This line performs part of the file's logic.
    try {
// Line 40: Define a variable or constant for later use.
        const games = await gameService.getPublicGames();
// Line 41: Send a response back to the client.
        res.json({ success: true, data: games });
// Line 42: This line performs part of the file's logic.
    } catch (error) {
// Line 43: This line performs part of the file's logic.
        next(error);
// Line 44: This line performs part of the file's logic.
    }
// Line 45: This line performs part of the file's logic.
};

/**
 * Get a single game by ID with categories and questions
 * GET /api/games/:id
 */
// Line 51: Define a variable or constant for later use.
const getGameById = async (req, res, next) => {
// Line 52: This line performs part of the file's logic.
    try {
// Line 53: Define a variable or constant for later use.
        const { id } = req.params;
// Line 54: Define a variable or constant for later use.
        const userId = req.user ? req.user.id : null;
// Line 55: Define a variable or constant for later use.
        const game = await gameService.getGameById(parseInt(id), userId);

// Line 57: Start a conditional check to choose different logic.
        if (!game) {
// Line 58: Return a value (often JSX or data) from this function.
            return res.status(404).json({
// Line 59: This line performs part of the file's logic.
                success: false,
// Line 60: This line performs part of the file's logic.
                error: 'Game not found',
// Line 61: This line performs part of the file's logic.
            });
// Line 62: This line performs part of the file's logic.
        }

// Line 64: Send a response back to the client.
        res.json({ success: true, data: game });
// Line 65: This line performs part of the file's logic.
    } catch (error) {
// Line 66: This line performs part of the file's logic.
        next(error);
// Line 67: This line performs part of the file's logic.
    }
// Line 68: This line performs part of the file's logic.
};

/**
 * Create a new game
 * POST /api/games
 */
// Line 74: Define a variable or constant for later use.
const createGame = async (req, res, next) => {
// Line 75: This line performs part of the file's logic.
    try {
// Line 76: Define a variable or constant for later use.
        const gameData = req.body;
// Line 77: Define a variable or constant for later use.
        const game = await gameService.createGame(req.user.id, gameData);
// Line 78: Send a response back to the client.
        res.status(201).json({ success: true, data: game });
// Line 79: This line performs part of the file's logic.
    } catch (error) {
// Line 80: This line performs part of the file's logic.
        next(error);
// Line 81: This line performs part of the file's logic.
    }
// Line 82: This line performs part of the file's logic.
};

/**
 * Update an existing game
 * PUT /api/games/:id
 */
// Line 88: Define a variable or constant for later use.
const updateGame = async (req, res, next) => {
// Line 89: This line performs part of the file's logic.
    try {
// Line 90: Define a variable or constant for later use.
        const { id } = req.params;
// Line 91: Define a variable or constant for later use.
        const gameData = req.body;
// Line 92: Define a variable or constant for later use.
        const game = await gameService.updateGame(parseInt(id), gameData, req.user.id);
// Line 93: Send a response back to the client.
        res.json({ success: true, data: game });
// Line 94: This line performs part of the file's logic.
    } catch (error) {
// Line 95: This line performs part of the file's logic.
        next(error);
// Line 96: This line performs part of the file's logic.
    }
// Line 97: This line performs part of the file's logic.
};

/**
 * Delete a game (soft delete)
 * DELETE /api/games/:id
 */
// Line 103: Define a variable or constant for later use.
const deleteGame = async (req, res, next) => {
// Line 104: This line performs part of the file's logic.
    try {
// Line 105: Define a variable or constant for later use.
        const { id } = req.params;
// Line 106: Read data from the incoming request.
        await gameService.deleteGame(parseInt(id), req.user.id);
// Line 107: Send a response back to the client.
        res.json({ success: true, message: 'Game deleted successfully' });
// Line 108: This line performs part of the file's logic.
    } catch (error) {
// Line 109: This line performs part of the file's logic.
        next(error);
// Line 110: This line performs part of the file's logic.
    }
// Line 111: This line performs part of the file's logic.
};

/**
 * Add a category to a game
 * POST /api/games/:id/categories
 */
// Line 117: Define a variable or constant for later use.
const addCategory = async (req, res, next) => {
// Line 118: This line performs part of the file's logic.
    try {
// Line 119: Define a variable or constant for later use.
        const { id } = req.params;
// Line 120: Define a variable or constant for later use.
        const categoryData = req.body;
// Line 121: Define a variable or constant for later use.
        const category = await gameService.addCategory(
// Line 122: This line performs part of the file's logic.
            parseInt(id),
// Line 123: This line performs part of the file's logic.
            categoryData,
// Line 124: Read data from the incoming request.
            req.user.id
// Line 125: This line performs part of the file's logic.
        );
// Line 126: Send a response back to the client.
        res.status(201).json({ success: true, data: category });
// Line 127: This line performs part of the file's logic.
    } catch (error) {
// Line 128: This line performs part of the file's logic.
        next(error);
// Line 129: This line performs part of the file's logic.
    }
// Line 130: This line performs part of the file's logic.
};

/**
 * List shares for a game
 * GET /api/games/:id/shares
 */
// Line 136: Define a variable or constant for later use.
const getGameShares = async (req, res, next) => {
// Line 137: This line performs part of the file's logic.
    try {
// Line 138: Define a variable or constant for later use.
        const { id } = req.params;
// Line 139: Define a variable or constant for later use.
        const shares = await gameService.getGameShares(parseInt(id), req.user.id);
// Line 140: Send a response back to the client.
        res.json({ success: true, data: shares });
// Line 141: This line performs part of the file's logic.
    } catch (error) {
// Line 142: This line performs part of the file's logic.
        next(error);
// Line 143: This line performs part of the file's logic.
    }
// Line 144: This line performs part of the file's logic.
};

/**
 * Share a game with a user
 * POST /api/games/:id/shares
 */
// Line 150: Define a variable or constant for later use.
const shareGame = async (req, res, next) => {
// Line 151: This line performs part of the file's logic.
    try {
// Line 152: Define a variable or constant for later use.
        const { id } = req.params;
// Line 153: Define a variable or constant for later use.
        const { userId, canEdit } = req.body;
// Line 154: Define a variable or constant for later use.
        const share = await gameService.shareGame(
// Line 155: This line performs part of the file's logic.
            parseInt(id),
// Line 156: Read data from the incoming request.
            req.user.id,
// Line 157: This line performs part of the file's logic.
            parseInt(userId),
// Line 158: This line performs part of the file's logic.
            canEdit
// Line 159: This line performs part of the file's logic.
        );
// Line 160: Send a response back to the client.
        res.status(201).json({ success: true, data: share });
// Line 161: This line performs part of the file's logic.
    } catch (error) {
// Line 162: This line performs part of the file's logic.
        next(error);
// Line 163: This line performs part of the file's logic.
    }
// Line 164: This line performs part of the file's logic.
};

/**
 * Update share permissions
 * PUT /api/games/:id/shares/:shareId
 */
// Line 170: Define a variable or constant for later use.
const updateShare = async (req, res, next) => {
// Line 171: This line performs part of the file's logic.
    try {
// Line 172: Define a variable or constant for later use.
        const { id, shareId } = req.params;
// Line 173: Define a variable or constant for later use.
        const { canEdit } = req.body;
// Line 174: Define a variable or constant for later use.
        const share = await gameService.updateShare(
// Line 175: This line performs part of the file's logic.
            parseInt(id),
// Line 176: Read data from the incoming request.
            req.user.id,
// Line 177: This line performs part of the file's logic.
            parseInt(shareId),
// Line 178: This line performs part of the file's logic.
            canEdit
// Line 179: This line performs part of the file's logic.
        );
// Line 180: Send a response back to the client.
        res.json({ success: true, data: share });
// Line 181: This line performs part of the file's logic.
    } catch (error) {
// Line 182: This line performs part of the file's logic.
        next(error);
// Line 183: This line performs part of the file's logic.
    }
// Line 184: This line performs part of the file's logic.
};

// Line 186: Export functions or values for other files to import.
module.exports = {
// Line 187: This line performs part of the file's logic.
    getMyGames,
// Line 188: This line performs part of the file's logic.
    getSharedGames,
// Line 189: This line performs part of the file's logic.
    getPublicGames,
// Line 190: This line performs part of the file's logic.
    getGameById,
// Line 191: This line performs part of the file's logic.
    createGame,
// Line 192: This line performs part of the file's logic.
    updateGame,
// Line 193: This line performs part of the file's logic.
    deleteGame,
// Line 194: This line performs part of the file's logic.
    addCategory,
// Line 195: This line performs part of the file's logic.
    getGameShares,
// Line 196: This line performs part of the file's logic.
    shareGame,
// Line 197: This line performs part of the file's logic.
    updateShare,
// Line 198: This line performs part of the file's logic.
};
