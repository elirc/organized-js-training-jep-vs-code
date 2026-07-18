/**
 * Game Routes
 * API endpoints for game CRUD operations
 */

const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');
const validate = require('../middleware/validate');
const { gameSchema, categorySchema, shareSchema, shareUpdateSchema } = require('../utils/validationSchemas');
const { requireUser, optionalUser } = require('../middleware/requireUser');

// GET /api/games - Get current user's games
router.get('/', requireUser, gameController.getMyGames);

// GET /api/games/shared - Shared games
router.get('/shared', requireUser, gameController.getSharedGames);

// GET /api/games/public - Public games
router.get('/public', gameController.getPublicGames);

// GET /api/games/:id - Get game by ID
router.get('/:id', optionalUser, gameController.getGameById);

// POST /api/games - Create new game
router.post('/', requireUser, validate(gameSchema), gameController.createGame);

// PUT /api/games/:id - Update game
router.put('/:id', requireUser, gameController.updateGame);

// DELETE /api/games/:id - Delete game
router.delete('/:id', requireUser, gameController.deleteGame);

// POST /api/games/:id/categories - Add category to game
router.post('/:id/categories', requireUser, validate(categorySchema), gameController.addCategory);

// GET /api/games/:id/shares - List shares for a game
router.get('/:id/shares', requireUser, gameController.getGameShares);

// POST /api/games/:id/shares - Share game
router.post('/:id/shares', requireUser, validate(shareSchema), gameController.shareGame);

// PUT /api/games/:id/shares/:shareId - Update share
router.put('/:id/shares/:shareId', requireUser, validate(shareUpdateSchema), gameController.updateShare);

module.exports = router;
