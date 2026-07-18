// Explained copy of: backend/src/services/playerService.js
// This file adds beginner-friendly comments above each line.

/**
 * Player Service
 * Business logic for player operations
 */

// Line 6: Load a dependency using CommonJS require.
const prisma = require('../config/database');

/**
 * Update a player
 */
// Line 11: Define a variable or constant for later use.
const updatePlayer = async (id, data) => {
// Line 12: Define a variable or constant for later use.
    const { name, displayOrder, isActive } = data;

// Line 14: Return a value (often JSX or data) from this function.
    return prisma.player.update({
// Line 15: This line performs part of the file's logic.
        where: { id },
// Line 16: This line performs part of the file's logic.
        data: {
// Line 17: This line performs part of the file's logic.
            ...(name !== undefined && { name }),
// Line 18: This line performs part of the file's logic.
            ...(displayOrder !== undefined && { displayOrder }),
// Line 19: This line performs part of the file's logic.
            ...(isActive !== undefined && { isActive }),
// Line 20: This line performs part of the file's logic.
        },
// Line 21: This line performs part of the file's logic.
    });
// Line 22: This line performs part of the file's logic.
};

/**
 * Remove a player from session (soft delete)
 */
// Line 27: Define a variable or constant for later use.
const removePlayer = async (id) => {
// Line 28: Return a value (often JSX or data) from this function.
    return prisma.player.update({
// Line 29: This line performs part of the file's logic.
        where: { id },
// Line 30: This line performs part of the file's logic.
        data: { isActive: false },
// Line 31: This line performs part of the file's logic.
    });
// Line 32: This line performs part of the file's logic.
};

/**
 * Get player's answer history
 */
// Line 37: Define a variable or constant for later use.
const getPlayerHistory = async (id) => {
// Line 38: Define a variable or constant for later use.
    const player = await prisma.player.findUnique({
// Line 39: This line performs part of the file's logic.
        where: { id },
// Line 40: This line performs part of the file's logic.
        include: {
// Line 41: This line performs part of the file's logic.
            answerAttempts: {
// Line 42: This line performs part of the file's logic.
                include: {
// Line 43: This line performs part of the file's logic.
                    question: {
// Line 44: This line performs part of the file's logic.
                        include: { category: true },
// Line 45: This line performs part of the file's logic.
                    },
// Line 46: This line performs part of the file's logic.
                },
// Line 47: This line performs part of the file's logic.
                orderBy: { attemptedAt: 'desc' },
// Line 48: This line performs part of the file's logic.
            },
// Line 49: This line performs part of the file's logic.
        },
// Line 50: This line performs part of the file's logic.
    });

// Line 52: Start a conditional check to choose different logic.
    if (!player) {
// Line 53: This line performs part of the file's logic.
        throw new Error('Player not found');
// Line 54: This line performs part of the file's logic.
    }

    // Calculate stats
// Line 57: Define a variable or constant for later use.
    const stats = {
// Line 58: This line performs part of the file's logic.
        totalAttempts: player.answerAttempts.length,
// Line 59: This line performs part of the file's logic.
        correctAnswers: player.answerAttempts.filter(a => a.isCorrect).length,
// Line 60: This line performs part of the file's logic.
        incorrectAnswers: player.answerAttempts.filter(a => !a.isCorrect).length,
// Line 61: This line performs part of the file's logic.
        totalPointsEarned: player.answerAttempts
// Line 62: This line performs part of the file's logic.
            .filter(a => a.isCorrect)
// Line 63: This line performs part of the file's logic.
            .reduce((sum, a) => sum + a.pointsAwarded, 0),
// Line 64: This line performs part of the file's logic.
        totalPointsLost: Math.abs(
// Line 65: This line performs part of the file's logic.
            player.answerAttempts
// Line 66: This line performs part of the file's logic.
                .filter(a => !a.isCorrect)
// Line 67: This line performs part of the file's logic.
                .reduce((sum, a) => sum + a.pointsAwarded, 0)
// Line 68: This line performs part of the file's logic.
        ),
// Line 69: This line performs part of the file's logic.
    };

// Line 71: Return a value (often JSX or data) from this function.
    return {
// Line 72: This line performs part of the file's logic.
        player,
// Line 73: This line performs part of the file's logic.
        history: player.answerAttempts,
// Line 74: This line performs part of the file's logic.
        stats,
// Line 75: This line performs part of the file's logic.
    };
// Line 76: This line performs part of the file's logic.
};

/**
 * Get player by ID
 */
// Line 81: Define a variable or constant for later use.
const getPlayerById = async (id) => {
// Line 82: Return a value (often JSX or data) from this function.
    return prisma.player.findUnique({
// Line 83: This line performs part of the file's logic.
        where: { id },
// Line 84: This line performs part of the file's logic.
        include: {
// Line 85: This line performs part of the file's logic.
            session: true,
// Line 86: This line performs part of the file's logic.
        },
// Line 87: This line performs part of the file's logic.
    });
// Line 88: This line performs part of the file's logic.
};

// Line 90: Export functions or values for other files to import.
module.exports = {
// Line 91: This line performs part of the file's logic.
    updatePlayer,
// Line 92: This line performs part of the file's logic.
    removePlayer,
// Line 93: This line performs part of the file's logic.
    getPlayerHistory,
// Line 94: This line performs part of the file's logic.
    getPlayerById,
// Line 95: This line performs part of the file's logic.
};
