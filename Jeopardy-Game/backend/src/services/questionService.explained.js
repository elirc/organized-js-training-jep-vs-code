// Explained copy of: backend/src/services/questionService.js
// This file adds beginner-friendly comments above each line.

/**
 * Question Service
 * Business logic for question operations
 */

// Line 6: Load a dependency using CommonJS require.
const prisma = require('../config/database');

/**
 * Get a question by ID
 */
// Line 11: Define a variable or constant for later use.
const getQuestionById = async (id) => {
// Line 12: Return a value (often JSX or data) from this function.
    return prisma.question.findUnique({
// Line 13: This line performs part of the file's logic.
        where: { id },
// Line 14: This line performs part of the file's logic.
        include: {
// Line 15: This line performs part of the file's logic.
            category: true,
// Line 16: This line performs part of the file's logic.
        },
// Line 17: This line performs part of the file's logic.
    });
// Line 18: This line performs part of the file's logic.
};

/**
 * Update a question
 */
// Line 23: Define a variable or constant for later use.
const updateQuestion = async (id, data) => {
// Line 24: Define a variable or constant for later use.
    const { clueText, answer, pointValue, isDailyDouble } = data;

// Line 26: Return a value (often JSX or data) from this function.
    return prisma.question.update({
// Line 27: This line performs part of the file's logic.
        where: { id },
// Line 28: This line performs part of the file's logic.
        data: {
// Line 29: This line performs part of the file's logic.
            ...(clueText !== undefined && { clueText }),
// Line 30: This line performs part of the file's logic.
            ...(answer !== undefined && { answer }),
// Line 31: This line performs part of the file's logic.
            ...(pointValue !== undefined && { pointValue }),
// Line 32: This line performs part of the file's logic.
            ...(isDailyDouble !== undefined && { isDailyDouble }),
// Line 33: This line performs part of the file's logic.
        },
// Line 34: This line performs part of the file's logic.
    });
// Line 35: This line performs part of the file's logic.
};

/**
 * Delete a question
 */
// Line 40: Define a variable or constant for later use.
const deleteQuestion = async (id) => {
// Line 41: Return a value (often JSX or data) from this function.
    return prisma.question.delete({
// Line 42: This line performs part of the file's logic.
        where: { id },
// Line 43: This line performs part of the file's logic.
    });
// Line 44: This line performs part of the file's logic.
};

/**
 * Get all questions for a category
 */
// Line 49: Define a variable or constant for later use.
const getQuestionsByCategory = async (categoryId) => {
// Line 50: Return a value (often JSX or data) from this function.
    return prisma.question.findMany({
// Line 51: This line performs part of the file's logic.
        where: { categoryId },
// Line 52: This line performs part of the file's logic.
        orderBy: { pointValue: 'asc' },
// Line 53: This line performs part of the file's logic.
    });
// Line 54: This line performs part of the file's logic.
};

// Line 56: Export functions or values for other files to import.
module.exports = {
// Line 57: This line performs part of the file's logic.
    getQuestionById,
// Line 58: This line performs part of the file's logic.
    updateQuestion,
// Line 59: This line performs part of the file's logic.
    deleteQuestion,
// Line 60: This line performs part of the file's logic.
    getQuestionsByCategory,
// Line 61: This line performs part of the file's logic.
};
