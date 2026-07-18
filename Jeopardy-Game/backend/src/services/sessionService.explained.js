// Explained copy of: backend/src/services/sessionService.js
// This file adds beginner-friendly comments above each line.

/**
 * Session Service
 * Business logic for game session management and gameplay
 */

// Line 6: Load a dependency using CommonJS require.
const prisma = require('../config/database');

// Line 8: Define a variable or constant for later use.
const PLAYER_COLORS = ['#E5B80B', '#3B82F6', '#EF4444', '#10B981', '#8B5CF6', '#F97316'];

/**
 * Create a new game session
 */
// Line 13: Define a variable or constant for later use.
const createSession = async (gameId) => {
    // Verify game exists
// Line 15: Define a variable or constant for later use.
    const game = await prisma.game.findUnique({
// Line 16: This line performs part of the file's logic.
        where: { id: gameId },
// Line 17: This line performs part of the file's logic.
    });

// Line 19: Start a conditional check to choose different logic.
    if (!game) {
// Line 20: This line performs part of the file's logic.
        throw new Error('Game not found');
// Line 21: This line performs part of the file's logic.
    }

// Line 23: Return a value (often JSX or data) from this function.
    return prisma.gameSession.create({
// Line 24: This line performs part of the file's logic.
        data: {
// Line 25: This line performs part of the file's logic.
            gameId,
// Line 26: This line performs part of the file's logic.
            status: 'WAITING',
// Line 27: This line performs part of the file's logic.
            rounds: {
// Line 28: This line performs part of the file's logic.
                create: [
// Line 29: This line performs part of the file's logic.
                    { roundType: 'JEOPARDY' },
// Line 30: This line performs part of the file's logic.
                    { roundType: 'DOUBLE_JEOPARDY' },
// Line 31: This line performs part of the file's logic.
                    { roundType: 'FINAL_JEOPARDY' },
// Line 32: This line performs part of the file's logic.
                ],
// Line 33: This line performs part of the file's logic.
            },
// Line 34: This line performs part of the file's logic.
        },
// Line 35: This line performs part of the file's logic.
        include: {
// Line 36: This line performs part of the file's logic.
            game: {
// Line 37: This line performs part of the file's logic.
                include: {
// Line 38: This line performs part of the file's logic.
                    categories: {
// Line 39: This line performs part of the file's logic.
                        include: { questions: true },
// Line 40: This line performs part of the file's logic.
                    },
// Line 41: This line performs part of the file's logic.
                },
// Line 42: This line performs part of the file's logic.
            },
// Line 43: This line performs part of the file's logic.
            players: true,
// Line 44: This line performs part of the file's logic.
            rounds: true,
// Line 45: This line performs part of the file's logic.
        },
// Line 46: This line performs part of the file's logic.
    });
// Line 47: This line performs part of the file's logic.
};

/**
 * Add a player to the session
 */
// Line 52: Define a variable or constant for later use.
const addPlayer = async (sessionId, playerData) => {
// Line 53: Define a variable or constant for later use.
    const { name } = playerData;

    // Get next display order
// Line 56: Define a variable or constant for later use.
    const lastPlayer = await prisma.player.findFirst({
// Line 57: This line performs part of the file's logic.
        where: { sessionId },
// Line 58: This line performs part of the file's logic.
        orderBy: { displayOrder: 'desc' },
// Line 59: This line performs part of the file's logic.
    });

// Line 61: Define a variable or constant for later use.
    const displayOrder = (lastPlayer?.displayOrder || 0) + 1;
// Line 62: Define a variable or constant for later use.
    const color = PLAYER_COLORS[(displayOrder - 1) % PLAYER_COLORS.length];

// Line 64: Return a value (often JSX or data) from this function.
    return prisma.player.create({
// Line 65: This line performs part of the file's logic.
        data: {
// Line 66: This line performs part of the file's logic.
            sessionId,
// Line 67: This line performs part of the file's logic.
            name,
// Line 68: This line performs part of the file's logic.
            score: 0,
// Line 69: This line performs part of the file's logic.
            displayOrder,
// Line 70: This line performs part of the file's logic.
            color,
// Line 71: This line performs part of the file's logic.
        },
// Line 72: This line performs part of the file's logic.
    });
// Line 73: This line performs part of the file's logic.
};

/**
 * Select a question (for tracking purposes)
 */
// Line 78: Define a variable or constant for later use.
const selectQuestion = async (sessionId, questionId) => {
    // Verify session exists and is in progress
// Line 80: Define a variable or constant for later use.
    const session = await prisma.gameSession.findUnique({
// Line 81: This line performs part of the file's logic.
        where: { id: sessionId },
// Line 82: This line performs part of the file's logic.
    });

// Line 84: Start a conditional check to choose different logic.
    if (!session) {
// Line 85: This line performs part of the file's logic.
        throw new Error('Session not found');
// Line 86: This line performs part of the file's logic.
    }

    // Update session status if needed
// Line 89: Start a conditional check to choose different logic.
    if (session.status === 'WAITING') {
// Line 90: This line performs part of the file's logic.
        await prisma.gameSession.update({
// Line 91: This line performs part of the file's logic.
            where: { id: sessionId },
// Line 92: This line performs part of the file's logic.
            data: { status: 'IN_PROGRESS' },
// Line 93: This line performs part of the file's logic.
        });
// Line 94: This line performs part of the file's logic.
    }

    // Get the question
// Line 97: Define a variable or constant for later use.
    const question = await prisma.question.findUnique({
// Line 98: This line performs part of the file's logic.
        where: { id: questionId },
// Line 99: This line performs part of the file's logic.
        include: { category: true },
// Line 100: This line performs part of the file's logic.
    });

// Line 102: Return a value (often JSX or data) from this function.
    return {
// Line 103: This line performs part of the file's logic.
        question,
// Line 104: This line performs part of the file's logic.
        sessionId,
// Line 105: This line performs part of the file's logic.
    };
// Line 106: This line performs part of the file's logic.
};

/**
 * Submit an answer and update player score
 */
// Line 111: Define a variable or constant for later use.
const submitAnswer = async (sessionId, playerId, questionId, isCorrect, response) => {
    // Get the question to determine points
// Line 113: Define a variable or constant for later use.
    const question = await prisma.question.findUnique({
// Line 114: This line performs part of the file's logic.
        where: { id: questionId },
// Line 115: This line performs part of the file's logic.
    });

// Line 117: Start a conditional check to choose different logic.
    if (!question) {
// Line 118: This line performs part of the file's logic.
        throw new Error('Question not found');
// Line 119: This line performs part of the file's logic.
    }

// Line 121: Define a variable or constant for later use.
    const pointsAwarded = isCorrect ? question.pointValue : -question.pointValue;

    // Create answer attempt and update player score in a transaction
// Line 124: Define a variable or constant for later use.
    const [answerAttempt, player] = await prisma.$transaction([
// Line 125: This line performs part of the file's logic.
        prisma.answerAttempt.create({
// Line 126: This line performs part of the file's logic.
            data: {
// Line 127: This line performs part of the file's logic.
                playerId,
// Line 128: This line performs part of the file's logic.
                questionId,
// Line 129: This line performs part of the file's logic.
                response,
// Line 130: This line performs part of the file's logic.
                isCorrect,
// Line 131: This line performs part of the file's logic.
                pointsAwarded,
// Line 132: This line performs part of the file's logic.
            },
// Line 133: This line performs part of the file's logic.
        }),
// Line 134: This line performs part of the file's logic.
        prisma.player.update({
// Line 135: This line performs part of the file's logic.
            where: { id: playerId },
// Line 136: This line performs part of the file's logic.
            data: {
// Line 137: This line performs part of the file's logic.
                score: {
// Line 138: This line performs part of the file's logic.
                    increment: pointsAwarded,
// Line 139: This line performs part of the file's logic.
                },
// Line 140: This line performs part of the file's logic.
            },
// Line 141: This line performs part of the file's logic.
        }),
// Line 142: This line performs part of the file's logic.
        prisma.sessionQuestion.upsert({
// Line 143: This line performs part of the file's logic.
            where: {
// Line 144: This line performs part of the file's logic.
                sessionId_questionId: {
// Line 145: This line performs part of the file's logic.
                    sessionId,
// Line 146: This line performs part of the file's logic.
                    questionId,
// Line 147: This line performs part of the file's logic.
                },
// Line 148: This line performs part of the file's logic.
            },
// Line 149: This line performs part of the file's logic.
            update: { status: 'ANSWERED' },
// Line 150: This line performs part of the file's logic.
            create: {
// Line 151: This line performs part of the file's logic.
                sessionId,
// Line 152: This line performs part of the file's logic.
                questionId,
// Line 153: This line performs part of the file's logic.
                status: 'ANSWERED',
// Line 154: This line performs part of the file's logic.
            },
// Line 155: This line performs part of the file's logic.
        }),
// Line 156: This line performs part of the file's logic.
    ]);

// Line 158: Return a value (often JSX or data) from this function.
    return {
// Line 159: This line performs part of the file's logic.
        answerAttempt,
// Line 160: This line performs part of the file's logic.
        player,
// Line 161: This line performs part of the file's logic.
        pointsAwarded,
// Line 162: This line performs part of the file's logic.
    };
// Line 163: This line performs part of the file's logic.
};

/**
 * Start a game session
 */
// Line 168: Define a variable or constant for later use.
const startSession = async (id) => {
// Line 169: Return a value (often JSX or data) from this function.
    return prisma.gameSession.update({
// Line 170: This line performs part of the file's logic.
        where: { id },
// Line 171: This line performs part of the file's logic.
        data: { status: 'IN_PROGRESS' },
// Line 172: This line performs part of the file's logic.
    });
// Line 173: This line performs part of the file's logic.
};

/**
 * Skip a question
 */
// Line 178: Define a variable or constant for later use.
const skipQuestion = async (sessionId, questionId) => {
// Line 179: Return a value (often JSX or data) from this function.
    return prisma.sessionQuestion.upsert({
// Line 180: This line performs part of the file's logic.
        where: {
// Line 181: This line performs part of the file's logic.
            sessionId_questionId: {
// Line 182: This line performs part of the file's logic.
                sessionId,
// Line 183: This line performs part of the file's logic.
                questionId,
// Line 184: This line performs part of the file's logic.
            },
// Line 185: This line performs part of the file's logic.
        },
// Line 186: This line performs part of the file's logic.
        update: { status: 'SKIPPED' },
// Line 187: This line performs part of the file's logic.
        create: {
// Line 188: This line performs part of the file's logic.
            sessionId,
// Line 189: This line performs part of the file's logic.
            questionId,
// Line 190: This line performs part of the file's logic.
            status: 'SKIPPED',
// Line 191: This line performs part of the file's logic.
        },
// Line 192: This line performs part of the file's logic.
    });
// Line 193: This line performs part of the file's logic.
};

/**
 * Remove a player from the session (soft delete)
 */
// Line 198: Define a variable or constant for later use.
const removePlayer = async (playerId) => {
// Line 199: Return a value (often JSX or data) from this function.
    return prisma.player.update({
// Line 200: This line performs part of the file's logic.
        where: { id: playerId },
// Line 201: This line performs part of the file's logic.
        data: { isActive: false },
// Line 202: This line performs part of the file's logic.
    });
// Line 203: This line performs part of the file's logic.
};

/**
 * Manually adjust a player's score
 */
// Line 208: Define a variable or constant for later use.
const adjustScore = async (sessionId, playerId, adjustment) => {
// Line 209: Return a value (often JSX or data) from this function.
    return prisma.player.update({
// Line 210: This line performs part of the file's logic.
        where: { id: playerId },
// Line 211: This line performs part of the file's logic.
        data: {
// Line 212: This line performs part of the file's logic.
            score: {
// Line 213: This line performs part of the file's logic.
                increment: adjustment,
// Line 214: This line performs part of the file's logic.
            },
// Line 215: This line performs part of the file's logic.
        },
// Line 216: This line performs part of the file's logic.
    });
// Line 217: This line performs part of the file's logic.
};

/**
 * End the game session
 */
// Line 222: Define a variable or constant for later use.
const endSession = async (id) => {
// Line 223: Return a value (often JSX or data) from this function.
    return prisma.gameSession.update({
// Line 224: This line performs part of the file's logic.
        where: { id },
// Line 225: This line performs part of the file's logic.
        data: {
// Line 226: This line performs part of the file's logic.
            status: 'COMPLETED',
// Line 227: This line performs part of the file's logic.
            endedAt: new Date(),
// Line 228: This line performs part of the file's logic.
        },
// Line 229: This line performs part of the file's logic.
        include: {
// Line 230: This line performs part of the file's logic.
            players: {
// Line 231: This line performs part of the file's logic.
                orderBy: { score: 'desc' },
// Line 232: This line performs part of the file's logic.
            },
// Line 233: This line performs part of the file's logic.
        },
// Line 234: This line performs part of the file's logic.
    });
// Line 235: This line performs part of the file's logic.
};

/**
 * Get session by ID with full state
 */
// Line 240: Define a variable or constant for later use.
const getSessionById = async (id) => {
// Line 241: Define a variable or constant for later use.
    const session = await prisma.gameSession.findUnique({
// Line 242: This line performs part of the file's logic.
        where: { id },
// Line 243: This line performs part of the file's logic.
        include: {
// Line 244: This line performs part of the file's logic.
            game: {
// Line 245: This line performs part of the file's logic.
                include: {
// Line 246: This line performs part of the file's logic.
                    categories: {
// Line 247: This line performs part of the file's logic.
                        orderBy: { displayOrder: 'asc' },
// Line 248: This line performs part of the file's logic.
                        include: {
// Line 249: This line performs part of the file's logic.
                            questions: {
// Line 250: This line performs part of the file's logic.
                                orderBy: { pointValue: 'asc' },
// Line 251: This line performs part of the file's logic.
                            },
// Line 252: This line performs part of the file's logic.
                        },
// Line 253: This line performs part of the file's logic.
                    },
// Line 254: This line performs part of the file's logic.
                },
// Line 255: This line performs part of the file's logic.
            },
// Line 256: This line performs part of the file's logic.
            players: {
// Line 257: This line performs part of the file's logic.
                orderBy: { displayOrder: 'asc' },
// Line 258: This line performs part of the file's logic.
                include: {
// Line 259: This line performs part of the file's logic.
                    answerAttempts: true,
// Line 260: This line performs part of the file's logic.
                },
// Line 261: This line performs part of the file's logic.
            },
// Line 262: This line performs part of the file's logic.
            rounds: true,
// Line 263: This line performs part of the file's logic.
            sessionQuestions: true,
// Line 264: This line performs part of the file's logic.
        },
// Line 265: This line performs part of the file's logic.
    });

// Line 267: Start a conditional check to choose different logic.
    if (!session) {
// Line 268: Return a value (often JSX or data) from this function.
        return null;
// Line 269: This line performs part of the file's logic.
    }

// Line 271: Define a variable or constant for later use.
    const answeredQuestionIds = session.sessionQuestions.map((q) => q.questionId);
// Line 272: Return a value (often JSX or data) from this function.
    return {
// Line 273: This line performs part of the file's logic.
        ...session,
// Line 274: This line performs part of the file's logic.
        answeredQuestionIds,
// Line 275: This line performs part of the file's logic.
    };
// Line 276: This line performs part of the file's logic.
};

// Line 278: Export functions or values for other files to import.
module.exports = {
// Line 279: This line performs part of the file's logic.
    createSession,
// Line 280: This line performs part of the file's logic.
    addPlayer,
// Line 281: This line performs part of the file's logic.
    selectQuestion,
// Line 282: This line performs part of the file's logic.
    submitAnswer,
// Line 283: This line performs part of the file's logic.
    startSession,
// Line 284: This line performs part of the file's logic.
    skipQuestion,
// Line 285: This line performs part of the file's logic.
    removePlayer,
// Line 286: This line performs part of the file's logic.
    adjustScore,
// Line 287: This line performs part of the file's logic.
    endSession,
// Line 288: This line performs part of the file's logic.
    getSessionById,
// Line 289: This line performs part of the file's logic.
};
