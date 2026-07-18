/**
 * Game Controller
 * Handles HTTP requests for game CRUD operations
 */

const gameService = require('../services/gameService');

/**
 * Get current user's games
 * GET /api/games
 */
const getMyGames = async (req, res, next) => {
    try {
        const games = await gameService.getUserGames(req.user.id);
        res.json({ success: true, data: games });
    } catch (error) {
        next(error);
    }
};

/**
 * Get games shared with the current user
 * GET /api/games/shared
 */
const getSharedGames = async (req, res, next) => {
    try {
        const games = await gameService.getSharedGames(req.user.id);
        res.json({ success: true, data: games });
    } catch (error) {
        next(error);
    }
};

/**
 * Get public games
 * GET /api/games/public
 */
const getPublicGames = async (req, res, next) => {
    try {
        const games = await gameService.getPublicGames();
        res.json({ success: true, data: games });
    } catch (error) {
        next(error);
    }
};

/**
 * Get a single game by ID with categories and questions
 * GET /api/games/:id
 */
const getGameById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const userId = req.user ? req.user.id : null;
        const game = await gameService.getGameById(parseInt(id), userId);

        if (!game) {
            return res.status(404).json({
                success: false,
                error: 'Game not found',
            });
        }

        res.json({ success: true, data: game });
    } catch (error) {
        next(error);
    }
};

/**
 * Create a new game
 * POST /api/games
 */
const createGame = async (req, res, next) => {
    try {
        const gameData = req.body;
        const game = await gameService.createGame(req.user.id, gameData);
        res.status(201).json({ success: true, data: game });
    } catch (error) {
        next(error);
    }
};

/**
 * Update an existing game
 * PUT /api/games/:id
 */
const updateGame = async (req, res, next) => {
    try {
        const { id } = req.params;
        const gameData = req.body;
        const game = await gameService.updateGame(parseInt(id), gameData, req.user.id);
        res.json({ success: true, data: game });
    } catch (error) {
        next(error);
    }
};

/**
 * Delete a game (soft delete)
 * DELETE /api/games/:id
 */
const deleteGame = async (req, res, next) => {
    try {
        const { id } = req.params;
        await gameService.deleteGame(parseInt(id), req.user.id);
        res.json({ success: true, message: 'Game deleted successfully' });
    } catch (error) {
        next(error);
    }
};

/**
 * Add a category to a game
 * POST /api/games/:id/categories
 */
const addCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const categoryData = req.body;
        const category = await gameService.addCategory(
            parseInt(id),
            categoryData,
            req.user.id
        );
        res.status(201).json({ success: true, data: category });
    } catch (error) {
        next(error);
    }
};

/**
 * List shares for a game
 * GET /api/games/:id/shares
 */
const getGameShares = async (req, res, next) => {
    try {
        const { id } = req.params;
        const shares = await gameService.getGameShares(parseInt(id), req.user.id);
        res.json({ success: true, data: shares });
    } catch (error) {
        next(error);
    }
};

/**
 * Share a game with a user
 * POST /api/games/:id/shares
 */
const shareGame = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { userId, canEdit } = req.body;
        const share = await gameService.shareGame(
            parseInt(id),
            req.user.id,
            parseInt(userId),
            canEdit
        );
        res.status(201).json({ success: true, data: share });
    } catch (error) {
        next(error);
    }
};

/**
 * Update share permissions
 * PUT /api/games/:id/shares/:shareId
 */
const updateShare = async (req, res, next) => {
    try {
        const { id, shareId } = req.params;
        const { canEdit } = req.body;
        const share = await gameService.updateShare(
            parseInt(id),
            req.user.id,
            parseInt(shareId),
            canEdit
        );
        res.json({ success: true, data: share });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getMyGames,
    getSharedGames,
    getPublicGames,
    getGameById,
    createGame,
    updateGame,
    deleteGame,
    addCategory,
    getGameShares,
    shareGame,
    updateShare,
};
