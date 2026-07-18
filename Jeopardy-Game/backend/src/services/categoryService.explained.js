// Explained copy of: backend/src/services/categoryService.js
// This file adds beginner-friendly comments above each line.

/**
 * Category Service
 * Business logic for category operations
 */

// Line 6: Load a dependency using CommonJS require.
const prisma = require('../config/database');

/**
 * Update a category
 */
// Line 11: Define a variable or constant for later use.
const updateCategory = async (id, data) => {
// Line 12: Define a variable or constant for later use.
    const { name, displayOrder } = data;

// Line 14: Return a value (often JSX or data) from this function.
    return prisma.category.update({
// Line 15: This line performs part of the file's logic.
        where: { id },
// Line 16: This line performs part of the file's logic.
        data: {
// Line 17: This line performs part of the file's logic.
            ...(name !== undefined && { name }),
// Line 18: This line performs part of the file's logic.
            ...(displayOrder !== undefined && { displayOrder }),
// Line 19: This line performs part of the file's logic.
        },
// Line 20: This line performs part of the file's logic.
    });
// Line 21: This line performs part of the file's logic.
};

/**
 * Delete a category
 */
// Line 26: Define a variable or constant for later use.
const deleteCategory = async (id) => {
// Line 27: Return a value (often JSX or data) from this function.
    return prisma.category.delete({
// Line 28: This line performs part of the file's logic.
        where: { id },
// Line 29: This line performs part of the file's logic.
    });
// Line 30: This line performs part of the file's logic.
};

/**
 * Add a question to a category
 */
// Line 35: Define a variable or constant for later use.
const addQuestion = async (categoryId, questionData) => {
// Line 36: Define a variable or constant for later use.
    const { clueText, answer, pointValue, isDailyDouble } = questionData;

// Line 38: Return a value (often JSX or data) from this function.
    return prisma.question.create({
// Line 39: This line performs part of the file's logic.
        data: {
// Line 40: This line performs part of the file's logic.
            categoryId,
// Line 41: This line performs part of the file's logic.
            clueText,
// Line 42: This line performs part of the file's logic.
            answer,
// Line 43: This line performs part of the file's logic.
            pointValue,
// Line 44: This line performs part of the file's logic.
            isDailyDouble: isDailyDouble || false,
// Line 45: This line performs part of the file's logic.
        },
// Line 46: This line performs part of the file's logic.
    });
// Line 47: This line performs part of the file's logic.
};

/**
 * Get category by ID with questions
 */
// Line 52: Define a variable or constant for later use.
const getCategoryById = async (id) => {
// Line 53: Return a value (often JSX or data) from this function.
    return prisma.category.findUnique({
// Line 54: This line performs part of the file's logic.
        where: { id },
// Line 55: This line performs part of the file's logic.
        include: {
// Line 56: This line performs part of the file's logic.
            questions: {
// Line 57: This line performs part of the file's logic.
                orderBy: { pointValue: 'asc' },
// Line 58: This line performs part of the file's logic.
            },
// Line 59: This line performs part of the file's logic.
        },
// Line 60: This line performs part of the file's logic.
    });
// Line 61: This line performs part of the file's logic.
};

// Line 63: Export functions or values for other files to import.
module.exports = {
// Line 64: This line performs part of the file's logic.
    updateCategory,
// Line 65: This line performs part of the file's logic.
    deleteCategory,
// Line 66: This line performs part of the file's logic.
    addQuestion,
// Line 67: This line performs part of the file's logic.
    getCategoryById,
// Line 68: This line performs part of the file's logic.
};
