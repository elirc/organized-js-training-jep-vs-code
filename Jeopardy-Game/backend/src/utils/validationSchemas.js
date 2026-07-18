/**
 * Validation Schemas
 * Joi schemas for request validation
 */

const Joi = require('joi');

/**
 * Game creation/update schema
 */
const gameSchema = Joi.object({
    title: Joi.string().min(1).max(255).required(),
    description: Joi.string().max(1000).allow('', null),
    isActive: Joi.boolean(),
    isPublic: Joi.boolean(),
    categories: Joi.array().items(
        Joi.object({
            name: Joi.string().min(1).max(100).required(),
            questions: Joi.array().items(
                Joi.object({
                    clueText: Joi.string().min(1).max(1000).required(),
                    answer: Joi.string().min(1).max(500).required(),
                    pointValue: Joi.number().integer().positive().required(),
                    isDailyDouble: Joi.boolean(),
                })
            ),
        })
    ),
});

/**
 * Category creation schema
 */
const categorySchema = Joi.object({
    name: Joi.string().min(1).max(100).required(),
    displayOrder: Joi.number().integer().min(0),
});

/**
 * Question creation schema
 */
const questionSchema = Joi.object({
    clueText: Joi.string().min(1).max(1000).required(),
    answer: Joi.string().min(1).max(500).required(),
    pointValue: Joi.number().integer().positive().required(),
    isDailyDouble: Joi.boolean(),
});

/**
 * Session creation schema
 */
const sessionSchema = Joi.object({
    gameId: Joi.number().integer().positive().required(),
});

/**
 * Player creation schema
 */
const playerSchema = Joi.object({
    name: Joi.string().min(1).max(50).required(),
});

/**
 * Answer submission schema
 */
const answerSchema = Joi.object({
    playerId: Joi.number().integer().positive().required(),
    questionId: Joi.number().integer().positive().required(),
    isCorrect: Joi.boolean().required(),
    response: Joi.string().max(500).allow('', null),
});

/**
 * Share creation schema
 */
const shareSchema = Joi.object({
    userId: Joi.number().integer().positive().required(),
    canEdit: Joi.boolean().default(false),
});

/**
 * Share update schema
 */
const shareUpdateSchema = Joi.object({
    canEdit: Joi.boolean().required(),
});

/**
 * User creation schema
 */
const userSchema = Joi.object({
    username: Joi.string().min(2).max(30).required(),
    avatarUrl: Joi.string().uri().allow('', null),
});

/**
 * Admin public access schema
 */
const adminPublicAccessSchema = Joi.object({
    canPublishPublic: Joi.boolean().required(),
});

module.exports = {
    gameSchema,
    categorySchema,
    questionSchema,
    sessionSchema,
    playerSchema,
    answerSchema,
    shareSchema,
    shareUpdateSchema,
    userSchema,
    adminPublicAccessSchema,
};
