// Explained copy of: backend/src/controllers/sessionController.js
// This file adds beginner-friendly comments above each line.

/**
 * Session Controller
 * Handles HTTP requests for game session operations
 */

// Line 6: Load a dependency using CommonJS require.
const sessionService = require('../services/sessionService');

/**
 * Create a new game session
 * POST /api/sessions
 */
// Line 12: Define a variable or constant for later use.
const createSession = async (req, res, next) => {
// Line 13: This line performs part of the file's logic.
    try {
// Line 14: Define a variable or constant for later use.
        const { gameId } = req.body;
// Line 15: Define a variable or constant for later use.
        const session = await sessionService.createSession(parseInt(gameId));
// Line 16: Send a response back to the client.
        res.status(201).json({ success: true, data: session });
// Line 17: This line performs part of the file's logic.
    } catch (error) {
// Line 18: This line performs part of the file's logic.
        next(error);
// Line 19: This line performs part of the file's logic.
    }
// Line 20: This line performs part of the file's logic.
};

/**
 * Get session by ID with full state
 * GET /api/sessions/:id
 */
// Line 26: Define a variable or constant for later use.
const getSessionById = async (req, res, next) => {
// Line 27: This line performs part of the file's logic.
    try {
// Line 28: Define a variable or constant for later use.
        const { id } = req.params;
// Line 29: Define a variable or constant for later use.
        const session = await sessionService.getSessionById(parseInt(id));

// Line 31: Start a conditional check to choose different logic.
        if (!session) {
// Line 32: Return a value (often JSX or data) from this function.
            return res.status(404).json({
// Line 33: This line performs part of the file's logic.
                success: false,
// Line 34: This line performs part of the file's logic.
                error: 'Session not found'
// Line 35: This line performs part of the file's logic.
            });
// Line 36: This line performs part of the file's logic.
        }

// Line 38: Send a response back to the client.
        res.json({ success: true, data: session });
// Line 39: This line performs part of the file's logic.
    } catch (error) {
// Line 40: This line performs part of the file's logic.
        next(error);
// Line 41: This line performs part of the file's logic.
    }
// Line 42: This line performs part of the file's logic.
};

/**
 * Add a player to the session
 * POST /api/sessions/:id/players
 */
// Line 48: Define a variable or constant for later use.
const addPlayer = async (req, res, next) => {
// Line 49: This line performs part of the file's logic.
    try {
// Line 50: Define a variable or constant for later use.
        const { id } = req.params;
// Line 51: Define a variable or constant for later use.
        const playerData = req.body;
// Line 52: Define a variable or constant for later use.
        const player = await sessionService.addPlayer(parseInt(id), playerData);
// Line 53: Send a response back to the client.
        res.status(201).json({ success: true, data: player });
// Line 54: This line performs part of the file's logic.
    } catch (error) {
// Line 55: This line performs part of the file's logic.
        next(error);
// Line 56: This line performs part of the file's logic.
    }
// Line 57: This line performs part of the file's logic.
};

/**
 * Remove a player from the session
 * DELETE /api/sessions/:id/players/:playerId
 */
// Line 63: Define a variable or constant for later use.
const removePlayer = async (req, res, next) => {
// Line 64: This line performs part of the file's logic.
    try {
// Line 65: Define a variable or constant for later use.
        const { playerId } = req.params;
// Line 66: This line performs part of the file's logic.
        await sessionService.removePlayer(parseInt(playerId));
// Line 67: Send a response back to the client.
        res.json({ success: true, message: 'Player removed successfully' });
// Line 68: This line performs part of the file's logic.
    } catch (error) {
// Line 69: This line performs part of the file's logic.
        next(error);
// Line 70: This line performs part of the file's logic.
    }
// Line 71: This line performs part of the file's logic.
};

/**
 * Start a session
 * PUT /api/sessions/:id/start
 */
// Line 77: Define a variable or constant for later use.
const startSession = async (req, res, next) => {
// Line 78: This line performs part of the file's logic.
    try {
// Line 79: Define a variable or constant for later use.
        const { id } = req.params;
// Line 80: Define a variable or constant for later use.
        const session = await sessionService.startSession(parseInt(id));
// Line 81: Send a response back to the client.
        res.json({ success: true, data: session });
// Line 82: This line performs part of the file's logic.
    } catch (error) {
// Line 83: This line performs part of the file's logic.
        next(error);
// Line 84: This line performs part of the file's logic.
    }
// Line 85: This line performs part of the file's logic.
};

/**
 * Select a question (mark it as active)
 * PUT /api/sessions/:id/select
 */
// Line 91: Define a variable or constant for later use.
const selectQuestion = async (req, res, next) => {
// Line 92: This line performs part of the file's logic.
    try {
// Line 93: Define a variable or constant for later use.
        const { id } = req.params;
// Line 94: Define a variable or constant for later use.
        const { questionId } = req.body;
// Line 95: Define a variable or constant for later use.
        const result = await sessionService.selectQuestion(parseInt(id), parseInt(questionId));
// Line 96: Send a response back to the client.
        res.json({ success: true, data: result });
// Line 97: This line performs part of the file's logic.
    } catch (error) {
// Line 98: This line performs part of the file's logic.
        next(error);
// Line 99: This line performs part of the file's logic.
    }
// Line 100: This line performs part of the file's logic.
};

/**
 * Record a player's answer attempt
 * POST /api/sessions/:id/answer
 */
// Line 106: Define a variable or constant for later use.
const submitAnswer = async (req, res, next) => {
// Line 107: This line performs part of the file's logic.
    try {
// Line 108: Define a variable or constant for later use.
        const { id } = req.params;
// Line 109: Define a variable or constant for later use.
        const { playerId, questionId, isCorrect, response } = req.body;
// Line 110: Define a variable or constant for later use.
        const result = await sessionService.submitAnswer(
// Line 111: This line performs part of the file's logic.
            parseInt(id),
// Line 112: This line performs part of the file's logic.
            parseInt(playerId),
// Line 113: This line performs part of the file's logic.
            parseInt(questionId),
// Line 114: This line performs part of the file's logic.
            isCorrect,
// Line 115: This line performs part of the file's logic.
            response
// Line 116: This line performs part of the file's logic.
        );
// Line 117: Send a response back to the client.
        res.json({ success: true, data: result });
// Line 118: This line performs part of the file's logic.
    } catch (error) {
// Line 119: This line performs part of the file's logic.
        next(error);
// Line 120: This line performs part of the file's logic.
    }
// Line 121: This line performs part of the file's logic.
};

/**
 * Skip a question
 * POST /api/sessions/:id/skip
 */
// Line 127: Define a variable or constant for later use.
const skipQuestion = async (req, res, next) => {
// Line 128: This line performs part of the file's logic.
    try {
// Line 129: Define a variable or constant for later use.
        const { id } = req.params;
// Line 130: Define a variable or constant for later use.
        const { questionId } = req.body;
// Line 131: Define a variable or constant for later use.
        const result = await sessionService.skipQuestion(
// Line 132: This line performs part of the file's logic.
            parseInt(id),
// Line 133: This line performs part of the file's logic.
            parseInt(questionId)
// Line 134: This line performs part of the file's logic.
        );
// Line 135: Send a response back to the client.
        res.json({ success: true, data: result });
// Line 136: This line performs part of the file's logic.
    } catch (error) {
// Line 137: This line performs part of the file's logic.
        next(error);
// Line 138: This line performs part of the file's logic.
    }
// Line 139: This line performs part of the file's logic.
};

/**
 * Manually adjust a player's score
 * PUT /api/sessions/:id/score
 */
// Line 145: Define a variable or constant for later use.
const adjustScore = async (req, res, next) => {
// Line 146: This line performs part of the file's logic.
    try {
// Line 147: Define a variable or constant for later use.
        const { id } = req.params;
// Line 148: Define a variable or constant for later use.
        const { playerId, adjustment } = req.body;
// Line 149: Define a variable or constant for later use.
        const result = await sessionService.adjustScore(
// Line 150: This line performs part of the file's logic.
            parseInt(id),
// Line 151: This line performs part of the file's logic.
            parseInt(playerId),
// Line 152: This line performs part of the file's logic.
            parseInt(adjustment)
// Line 153: This line performs part of the file's logic.
        );
// Line 154: Send a response back to the client.
        res.json({ success: true, data: result });
// Line 155: This line performs part of the file's logic.
    } catch (error) {
// Line 156: This line performs part of the file's logic.
        next(error);
// Line 157: This line performs part of the file's logic.
    }
// Line 158: This line performs part of the file's logic.
};

/**
 * End the game session
 * PUT /api/sessions/:id/end
 */
// Line 164: Define a variable or constant for later use.
const endSession = async (req, res, next) => {
// Line 165: This line performs part of the file's logic.
    try {
// Line 166: Define a variable or constant for later use.
        const { id } = req.params;
// Line 167: Define a variable or constant for later use.
        const session = await sessionService.endSession(parseInt(id));
// Line 168: Send a response back to the client.
        res.json({ success: true, data: session });
// Line 169: This line performs part of the file's logic.
    } catch (error) {
// Line 170: This line performs part of the file's logic.
        next(error);
// Line 171: This line performs part of the file's logic.
    }
// Line 172: This line performs part of the file's logic.
};

// Line 174: Export functions or values for other files to import.
module.exports = {
// Line 175: This line performs part of the file's logic.
    createSession,
// Line 176: This line performs part of the file's logic.
    getSessionById,
// Line 177: This line performs part of the file's logic.
    addPlayer,
// Line 178: This line performs part of the file's logic.
    removePlayer,
// Line 179: This line performs part of the file's logic.
    startSession,
// Line 180: This line performs part of the file's logic.
    selectQuestion,
// Line 181: This line performs part of the file's logic.
    submitAnswer,
// Line 182: This line performs part of the file's logic.
    skipQuestion,
// Line 183: This line performs part of the file's logic.
    adjustScore,
// Line 184: This line performs part of the file's logic.
    endSession,
// Line 185: This line performs part of the file's logic.
};
