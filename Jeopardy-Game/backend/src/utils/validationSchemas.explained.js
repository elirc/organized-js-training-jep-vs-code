// Explained copy of: backend/src/utils/validationSchemas.js
// This file adds beginner-friendly comments above each line.

/**
 * Validation Schemas
 * Joi schemas for request validation
 */

// Line 6: Load a dependency using CommonJS require.
const Joi = require('joi');

/**
 * Game creation/update schema
 */
// Line 11: Define a variable or constant for later use.
const gameSchema = Joi.object({
// Line 12: This line performs part of the file's logic.
    title: Joi.string().min(1).max(255).required(),
// Line 13: This line performs part of the file's logic.
    description: Joi.string().max(1000).allow('', null),
// Line 14: This line performs part of the file's logic.
    isActive: Joi.boolean(),
// Line 15: This line performs part of the file's logic.
    isPublic: Joi.boolean(),
// Line 16: This line performs part of the file's logic.
    categories: Joi.array().items(
// Line 17: This line performs part of the file's logic.
        Joi.object({
// Line 18: This line performs part of the file's logic.
            name: Joi.string().min(1).max(100).required(),
// Line 19: This line performs part of the file's logic.
            questions: Joi.array().items(
// Line 20: This line performs part of the file's logic.
                Joi.object({
// Line 21: This line performs part of the file's logic.
                    clueText: Joi.string().min(1).max(1000).required(),
// Line 22: This line performs part of the file's logic.
                    answer: Joi.string().min(1).max(500).required(),
// Line 23: This line performs part of the file's logic.
                    pointValue: Joi.number().integer().positive().required(),
// Line 24: This line performs part of the file's logic.
                    isDailyDouble: Joi.boolean(),
// Line 25: This line performs part of the file's logic.
                })
// Line 26: This line performs part of the file's logic.
            ),
// Line 27: This line performs part of the file's logic.
        })
// Line 28: This line performs part of the file's logic.
    ),
// Line 29: This line performs part of the file's logic.
});

/**
 * Category creation schema
 */
// Line 34: Define a variable or constant for later use.
const categorySchema = Joi.object({
// Line 35: This line performs part of the file's logic.
    name: Joi.string().min(1).max(100).required(),
// Line 36: This line performs part of the file's logic.
    displayOrder: Joi.number().integer().min(0),
// Line 37: This line performs part of the file's logic.
});

/**
 * Question creation schema
 */
// Line 42: Define a variable or constant for later use.
const questionSchema = Joi.object({
// Line 43: This line performs part of the file's logic.
    clueText: Joi.string().min(1).max(1000).required(),
// Line 44: This line performs part of the file's logic.
    answer: Joi.string().min(1).max(500).required(),
// Line 45: This line performs part of the file's logic.
    pointValue: Joi.number().integer().positive().required(),
// Line 46: This line performs part of the file's logic.
    isDailyDouble: Joi.boolean(),
// Line 47: This line performs part of the file's logic.
});

/**
 * Session creation schema
 */
// Line 52: Define a variable or constant for later use.
const sessionSchema = Joi.object({
// Line 53: This line performs part of the file's logic.
    gameId: Joi.number().integer().positive().required(),
// Line 54: This line performs part of the file's logic.
});

/**
 * Player creation schema
 */
// Line 59: Define a variable or constant for later use.
const playerSchema = Joi.object({
// Line 60: This line performs part of the file's logic.
    name: Joi.string().min(1).max(50).required(),
// Line 61: This line performs part of the file's logic.
});

/**
 * Answer submission schema
 */
// Line 66: Define a variable or constant for later use.
const answerSchema = Joi.object({
// Line 67: This line performs part of the file's logic.
    playerId: Joi.number().integer().positive().required(),
// Line 68: This line performs part of the file's logic.
    questionId: Joi.number().integer().positive().required(),
// Line 69: This line performs part of the file's logic.
    isCorrect: Joi.boolean().required(),
// Line 70: This line performs part of the file's logic.
    response: Joi.string().max(500).allow('', null),
// Line 71: This line performs part of the file's logic.
});

/**
 * Share creation schema
 */
// Line 76: Define a variable or constant for later use.
const shareSchema = Joi.object({
// Line 77: This line performs part of the file's logic.
    userId: Joi.number().integer().positive().required(),
// Line 78: This line performs part of the file's logic.
    canEdit: Joi.boolean().default(false),
// Line 79: This line performs part of the file's logic.
});

/**
 * Share update schema
 */
// Line 84: Define a variable or constant for later use.
const shareUpdateSchema = Joi.object({
// Line 85: This line performs part of the file's logic.
    canEdit: Joi.boolean().required(),
// Line 86: This line performs part of the file's logic.
});

/**
 * User creation schema
 */
// Line 91: Define a variable or constant for later use.
const userSchema = Joi.object({
// Line 92: This line performs part of the file's logic.
    username: Joi.string().min(2).max(30).required(),
// Line 93: This line performs part of the file's logic.
    avatarUrl: Joi.string().uri().allow('', null),
// Line 94: This line performs part of the file's logic.
});

/**
 * Admin public access schema
 */
// Line 99: Define a variable or constant for later use.
const adminPublicAccessSchema = Joi.object({
// Line 100: This line performs part of the file's logic.
    canPublishPublic: Joi.boolean().required(),
// Line 101: This line performs part of the file's logic.
});

// Line 103: Export functions or values for other files to import.
module.exports = {
// Line 104: This line performs part of the file's logic.
    gameSchema,
// Line 105: This line performs part of the file's logic.
    categorySchema,
// Line 106: This line performs part of the file's logic.
    questionSchema,
// Line 107: This line performs part of the file's logic.
    sessionSchema,
// Line 108: This line performs part of the file's logic.
    playerSchema,
// Line 109: This line performs part of the file's logic.
    answerSchema,
// Line 110: This line performs part of the file's logic.
    shareSchema,
// Line 111: This line performs part of the file's logic.
    shareUpdateSchema,
// Line 112: This line performs part of the file's logic.
    userSchema,
// Line 113: This line performs part of the file's logic.
    adminPublicAccessSchema,
// Line 114: This line performs part of the file's logic.
};
