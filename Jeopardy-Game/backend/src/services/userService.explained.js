// Explained copy of: backend/src/services/userService.js
// This file adds beginner-friendly comments above each line.

// Line 1: Load a dependency using CommonJS require.
const prisma = require('../config/database');

// Line 3: Define a variable or constant for later use.
const createUser = async (data) => {
// Line 4: Define a variable or constant for later use.
    const { username, avatarUrl } = data;

// Line 6: Return a value (often JSX or data) from this function.
    return prisma.user.create({
// Line 7: This line performs part of the file's logic.
        data: {
// Line 8: This line performs part of the file's logic.
            username,
// Line 9: This line performs part of the file's logic.
            avatarUrl,
// Line 10: This line performs part of the file's logic.
        },
// Line 11: This line performs part of the file's logic.
    });
// Line 12: This line performs part of the file's logic.
};

// Line 14: Define a variable or constant for later use.
const getUserById = async (id) => {
// Line 15: Return a value (often JSX or data) from this function.
    return prisma.user.findUnique({
// Line 16: This line performs part of the file's logic.
        where: { id },
// Line 17: This line performs part of the file's logic.
    });
// Line 18: This line performs part of the file's logic.
};

// Line 20: Define a variable or constant for later use.
const searchUsers = async (query, excludeUserId) => {
// Line 21: Return a value (often JSX or data) from this function.
    return prisma.user.findMany({
// Line 22: This line performs part of the file's logic.
        where: {
// Line 23: This line performs part of the file's logic.
            username: {
// Line 24: This line performs part of the file's logic.
                contains: query,
// Line 25: This line performs part of the file's logic.
                mode: 'insensitive',
// Line 26: This line performs part of the file's logic.
            },
// Line 27: This line performs part of the file's logic.
            ...(excludeUserId ? { id: { not: excludeUserId } } : {}),
// Line 28: This line performs part of the file's logic.
        },
// Line 29: This line performs part of the file's logic.
        orderBy: { username: 'asc' },
// Line 30: This line performs part of the file's logic.
        take: 20,
// Line 31: This line performs part of the file's logic.
    });
// Line 32: This line performs part of the file's logic.
};

// Line 34: Define a variable or constant for later use.
const setPublicAccess = async (userId, canPublishPublic) => {
// Line 35: Return a value (often JSX or data) from this function.
    return prisma.user.update({
// Line 36: This line performs part of the file's logic.
        where: { id: userId },
// Line 37: This line performs part of the file's logic.
        data: { canPublishPublic },
// Line 38: This line performs part of the file's logic.
    });
// Line 39: This line performs part of the file's logic.
};

// Line 41: Export functions or values for other files to import.
module.exports = {
// Line 42: This line performs part of the file's logic.
    createUser,
// Line 43: This line performs part of the file's logic.
    getUserById,
// Line 44: This line performs part of the file's logic.
    searchUsers,
// Line 45: This line performs part of the file's logic.
    setPublicAccess,
// Line 46: This line performs part of the file's logic.
};
