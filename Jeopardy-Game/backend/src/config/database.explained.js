// Explained copy of: backend/src/config/database.js
// This file adds beginner-friendly comments above each line.

/**
 * Database Configuration
 * Prisma client instance for database operations
 */

// Line 6: Load a dependency using CommonJS require.
const { PrismaClient } = require('@prisma/client');

// Create Prisma client with logging in development
// Line 9: Define a variable or constant for later use.
const prisma = new PrismaClient({
// Line 10: This line performs part of the file's logic.
    log: process.env.NODE_ENV === 'development'
// Line 11: This line performs part of the file's logic.
        ? ['query', 'info', 'warn', 'error']
// Line 12: This line performs part of the file's logic.
        : ['error'],
// Line 13: This line performs part of the file's logic.
});

// Handle graceful shutdown
// Line 16: This line performs part of the file's logic.
process.on('beforeExit', async () => {
// Line 17: This line performs part of the file's logic.
    await prisma.$disconnect();
// Line 18: This line performs part of the file's logic.
});

// Line 20: Export functions or values for other files to import.
module.exports = prisma;
