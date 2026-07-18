// Explained copy of: backend/src/routes/playerRoutes.js
// This file adds beginner-friendly comments above each line.

/**
 * Player Routes
 * API endpoints for player operations
 */

// Line 6: Load a dependency using CommonJS require.
const express = require('express');
// Line 7: Define a variable or constant for later use.
const router = express.Router();
// Line 8: Load a dependency using CommonJS require.
const playerController = require('../controllers/playerController');

// PUT /api/players/:id - Update player
// Line 11: Define an API route on the Express router.
router.put('/:id', playerController.updatePlayer);

// DELETE /api/players/:id - Remove player
// Line 14: Define an API route on the Express router.
router.delete('/:id', playerController.removePlayer);

// GET /api/players/:id/history - Get player answer history
// Line 17: Define an API route on the Express router.
router.get('/:id/history', playerController.getPlayerHistory);

// Line 19: Export functions or values for other files to import.
module.exports = router;
