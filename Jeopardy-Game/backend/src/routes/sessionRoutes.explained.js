// Explained copy of: backend/src/routes/sessionRoutes.js
// This file adds beginner-friendly comments above each line.

/**
 * Session Routes
 * API endpoints for game session management
 */

// Line 6: Load a dependency using CommonJS require.
const express = require('express');
// Line 7: Define a variable or constant for later use.
const router = express.Router();
// Line 8: Load a dependency using CommonJS require.
const sessionController = require('../controllers/sessionController');
// Line 9: Load a dependency using CommonJS require.
const validate = require('../middleware/validate');
// Line 10: Load a dependency using CommonJS require.
const { sessionSchema, playerSchema, answerSchema } = require('../utils/validationSchemas');

// POST /api/sessions - Create new session
// Line 13: Define an API route on the Express router.
router.post('/', validate(sessionSchema), sessionController.createSession);

// GET /api/sessions/:id - Get session by ID
// Line 16: Define an API route on the Express router.
router.get('/:id', sessionController.getSessionById);

// POST /api/sessions/:id/players - Add player to session
// Line 19: Define an API route on the Express router.
router.post('/:id/players', validate(playerSchema), sessionController.addPlayer);

// DELETE /api/sessions/:id/players/:playerId - Remove player
// Line 22: Define an API route on the Express router.
router.delete('/:id/players/:playerId', sessionController.removePlayer);

// PUT /api/sessions/:id/start - Start a session
// Line 25: Define an API route on the Express router.
router.put('/:id/start', sessionController.startSession);

// PUT /api/sessions/:id/select - Select a question
// Line 28: Define an API route on the Express router.
router.put('/:id/select', sessionController.selectQuestion);

// POST /api/sessions/:id/answer - Submit answer
// Line 31: Define an API route on the Express router.
router.post('/:id/answer', validate(answerSchema), sessionController.submitAnswer);

// POST /api/sessions/:id/skip - Skip a question
// Line 34: Define an API route on the Express router.
router.post('/:id/skip', sessionController.skipQuestion);

// PUT /api/sessions/:id/score - Adjust score
// Line 37: Define an API route on the Express router.
router.put('/:id/score', sessionController.adjustScore);

// PUT /api/sessions/:id/end - End session
// Line 40: Define an API route on the Express router.
router.put('/:id/end', sessionController.endSession);

// Line 42: Export functions or values for other files to import.
module.exports = router;
