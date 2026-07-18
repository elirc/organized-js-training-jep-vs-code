// Explained copy of: backend/src/routes/gameRoutes.js
// This file adds beginner-friendly comments above each line.

/**
 * Game Routes
 * API endpoints for game CRUD operations
 */

// Line 6: Load a dependency using CommonJS require.
const express = require('express');
// Line 7: Define a variable or constant for later use.
const router = express.Router();
// Line 8: Load a dependency using CommonJS require.
const gameController = require('../controllers/gameController');
// Line 9: Load a dependency using CommonJS require.
const validate = require('../middleware/validate');
// Line 10: Load a dependency using CommonJS require.
const { gameSchema, categorySchema, shareSchema, shareUpdateSchema } = require('../utils/validationSchemas');
// Line 11: Load a dependency using CommonJS require.
const { requireUser, optionalUser } = require('../middleware/requireUser');

// GET /api/games - Get current user's games
// Line 14: Define an API route on the Express router.
router.get('/', requireUser, gameController.getMyGames);

// GET /api/games/shared - Shared games
// Line 17: Define an API route on the Express router.
router.get('/shared', requireUser, gameController.getSharedGames);

// GET /api/games/public - Public games
// Line 20: Define an API route on the Express router.
router.get('/public', gameController.getPublicGames);

// GET /api/games/:id - Get game by ID
// Line 23: Define an API route on the Express router.
router.get('/:id', optionalUser, gameController.getGameById);

// POST /api/games - Create new game
// Line 26: Define an API route on the Express router.
router.post('/', requireUser, validate(gameSchema), gameController.createGame);

// PUT /api/games/:id - Update game
// Line 29: Define an API route on the Express router.
router.put('/:id', requireUser, gameController.updateGame);

// DELETE /api/games/:id - Delete game
// Line 32: Define an API route on the Express router.
router.delete('/:id', requireUser, gameController.deleteGame);

// POST /api/games/:id/categories - Add category to game
// Line 35: Define an API route on the Express router.
router.post('/:id/categories', requireUser, validate(categorySchema), gameController.addCategory);

// GET /api/games/:id/shares - List shares for a game
// Line 38: Define an API route on the Express router.
router.get('/:id/shares', requireUser, gameController.getGameShares);

// POST /api/games/:id/shares - Share game
// Line 41: Define an API route on the Express router.
router.post('/:id/shares', requireUser, validate(shareSchema), gameController.shareGame);

// PUT /api/games/:id/shares/:shareId - Update share
// Line 44: Define an API route on the Express router.
router.put('/:id/shares/:shareId', requireUser, validate(shareUpdateSchema), gameController.updateShare);

// Line 46: Export functions or values for other files to import.
module.exports = router;
