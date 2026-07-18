// Explained copy of: backend/prisma/seed.js
// This file adds beginner-friendly comments above each line.

/**
 * Seed script for Jeopardy database
 * Run with: npm run db:seed
 */

// Line 6: Load a dependency using CommonJS require.
const { PrismaClient } = require('@prisma/client');

// Line 8: Define a variable or constant for later use.
const prisma = new PrismaClient();

// Line 10: This line performs part of the file's logic.
async function main() {
// Line 11: This line performs part of the file's logic.
    console.log('Seeding database...');

// Line 13: Define a variable or constant for later use.
    const user = await prisma.user.create({
// Line 14: This line performs part of the file's logic.
        data: {
// Line 15: This line performs part of the file's logic.
            username: 'sample_user',
// Line 16: This line performs part of the file's logic.
            canPublishPublic: true,
// Line 17: This line performs part of the file's logic.
        },
// Line 18: This line performs part of the file's logic.
    });

// Line 20: Define a variable or constant for later use.
    const game = await prisma.game.create({
// Line 21: This line performs part of the file's logic.
        data: {
// Line 22: This line performs part of the file's logic.
            ownerId: user.id,
// Line 23: This line performs part of the file's logic.
            title: 'Sample Jeopardy Game',
// Line 24: This line performs part of the file's logic.
            description: 'A sample game with various trivia categories',
// Line 25: This line performs part of the file's logic.
            isActive: true,
// Line 26: This line performs part of the file's logic.
            isPublic: true,
// Line 27: This line performs part of the file's logic.
            categories: {
// Line 28: This line performs part of the file's logic.
                create: [
// Line 29: This line performs part of the file's logic.
                    {
// Line 30: This line performs part of the file's logic.
                        name: 'Science',
// Line 31: This line performs part of the file's logic.
                        displayOrder: 1,
// Line 32: This line performs part of the file's logic.
                        questions: {
// Line 33: This line performs part of the file's logic.
                            create: [
// Line 34: This line performs part of the file's logic.
                                { clueText: 'This planet is known as the Red Planet', answer: 'What is Mars?', pointValue: 200 },
// Line 35: This line performs part of the file's logic.
                                { clueText: 'This element has the atomic number 79', answer: 'What is Gold?', pointValue: 400 },
// Line 36: This line performs part of the file's logic.
                                { clueText: 'This force keeps planets in orbit around the sun', answer: 'What is Gravity?', pointValue: 600 },
// Line 37: This line performs part of the file's logic.
                                { clueText: 'This scientist developed the theory of general relativity', answer: 'Who is Albert Einstein?', pointValue: 800 },
// Line 38: This line performs part of the file's logic.
                                { clueText: 'This subatomic particle has a negative charge', answer: 'What is an Electron?', pointValue: 1000, isDailyDouble: true },
// Line 39: This line performs part of the file's logic.
                            ],
// Line 40: This line performs part of the file's logic.
                        },
// Line 41: This line performs part of the file's logic.
                    },
// Line 42: This line performs part of the file's logic.
                    {
// Line 43: This line performs part of the file's logic.
                        name: 'History',
// Line 44: This line performs part of the file's logic.
                        displayOrder: 2,
// Line 45: This line performs part of the file's logic.
                        questions: {
// Line 46: This line performs part of the file's logic.
                            create: [
// Line 47: This line performs part of the file's logic.
                                { clueText: 'This ancient wonder was located in Egypt', answer: 'What is the Great Pyramid of Giza?', pointValue: 200 },
// Line 48: This line performs part of the file's logic.
                                { clueText: 'This war ended in 1945', answer: 'What is World War II?', pointValue: 400 },
// Line 49: This line performs part of the file's logic.
                                { clueText: 'This document was signed in 1776', answer: 'What is the Declaration of Independence?', pointValue: 600 },
// Line 50: This line performs part of the file's logic.
                                { clueText: 'This empire was ruled by Julius Caesar', answer: 'What is the Roman Empire?', pointValue: 800 },
// Line 51: This line performs part of the file's logic.
                                { clueText: 'This wall fell in 1989, marking the end of the Cold War era', answer: 'What is the Berlin Wall?', pointValue: 1000 },
// Line 52: This line performs part of the file's logic.
                            ],
// Line 53: This line performs part of the file's logic.
                        },
// Line 54: This line performs part of the file's logic.
                    },
// Line 55: This line performs part of the file's logic.
                    {
// Line 56: This line performs part of the file's logic.
                        name: 'Geography',
// Line 57: This line performs part of the file's logic.
                        displayOrder: 3,
// Line 58: This line performs part of the file's logic.
                        questions: {
// Line 59: This line performs part of the file's logic.
                            create: [
// Line 60: This line performs part of the file's logic.
                                { clueText: 'This is the largest continent by area', answer: 'What is Asia?', pointValue: 200 },
// Line 61: This line performs part of the file's logic.
                                { clueText: 'This river is the longest in Africa', answer: 'What is the Nile?', pointValue: 400 },
// Line 62: This line performs part of the file's logic.
                                { clueText: 'This country has the most time zones', answer: 'What is France?', pointValue: 600 },
// Line 63: This line performs part of the file's logic.
                                { clueText: 'This mountain is the tallest on Earth', answer: 'What is Mount Everest?', pointValue: 800 },
// Line 64: This line performs part of the file's logic.
                                { clueText: 'This desert is the largest hot desert in the world', answer: 'What is the Sahara?', pointValue: 1000 },
// Line 65: This line performs part of the file's logic.
                            ],
// Line 66: This line performs part of the file's logic.
                        },
// Line 67: This line performs part of the file's logic.
                    },
// Line 68: This line performs part of the file's logic.
                    {
// Line 69: This line performs part of the file's logic.
                        name: 'Pop Culture',
// Line 70: This line performs part of the file's logic.
                        displayOrder: 4,
// Line 71: This line performs part of the file's logic.
                        questions: {
// Line 72: This line performs part of the file's logic.
                            create: [
// Line 73: This line performs part of the file's logic.
                                { clueText: 'This superhero is known as the Dark Knight', answer: 'Who is Batman?', pointValue: 200 },
// Line 74: This line performs part of the file's logic.
                                { clueText: 'This band performed \"Bohemian Rhapsody\"', answer: 'Who is Queen?', pointValue: 400 },
// Line 75: This line performs part of the file's logic.
                                { clueText: 'This streaming service created \"Stranger Things\"', answer: 'What is Netflix?', pointValue: 600 },
// Line 76: This line performs part of the file's logic.
                                { clueText: 'This wizard attended Hogwarts School', answer: 'Who is Harry Potter?', pointValue: 800 },
// Line 77: This line performs part of the file's logic.
                                { clueText: 'This video game franchise features Mario and Luigi', answer: 'What is Super Mario Bros?', pointValue: 1000 },
// Line 78: This line performs part of the file's logic.
                            ],
// Line 79: This line performs part of the file's logic.
                        },
// Line 80: This line performs part of the file's logic.
                    },
// Line 81: This line performs part of the file's logic.
                    {
// Line 82: This line performs part of the file's logic.
                        name: 'Sports',
// Line 83: This line performs part of the file's logic.
                        displayOrder: 5,
// Line 84: This line performs part of the file's logic.
                        questions: {
// Line 85: This line performs part of the file's logic.
                            create: [
// Line 86: This line performs part of the file's logic.
                                { clueText: 'This sport uses a puck', answer: 'What is Hockey?', pointValue: 200 },
// Line 87: This line performs part of the file's logic.
                                { clueText: 'This tennis tournament is played on grass courts', answer: 'What is Wimbledon?', pointValue: 400 },
// Line 88: This line performs part of the file's logic.
                                { clueText: 'This country has won the most FIFA World Cups', answer: 'What is Brazil?', pointValue: 600 },
// Line 89: This line performs part of the file's logic.
                                { clueText: 'This basketball player is known as \"The King\"', answer: 'Who is LeBron James?', pointValue: 800 },
// Line 90: This line performs part of the file's logic.
                                { clueText: 'This Olympic sport combines skiing and shooting', answer: 'What is Biathlon?', pointValue: 1000 },
// Line 91: This line performs part of the file's logic.
                            ],
// Line 92: This line performs part of the file's logic.
                        },
// Line 93: This line performs part of the file's logic.
                    },
// Line 94: This line performs part of the file's logic.
                    {
// Line 95: This line performs part of the file's logic.
                        name: 'Literature',
// Line 96: This line performs part of the file's logic.
                        displayOrder: 6,
// Line 97: This line performs part of the file's logic.
                        questions: {
// Line 98: This line performs part of the file's logic.
                            create: [
// Line 99: This line performs part of the file's logic.
                                { clueText: 'This author wrote \"Romeo and Juliet\"', answer: 'Who is William Shakespeare?', pointValue: 200 },
// Line 100: This line performs part of the file's logic.
                                { clueText: 'This novel begins with \"Call me Ishmael\"', answer: 'What is Moby-Dick?', pointValue: 400 },
// Line 101: This line performs part of the file's logic.
                                { clueText: 'This author created the detective Sherlock Holmes', answer: 'Who is Arthur Conan Doyle?', pointValue: 600 },
// Line 102: This line performs part of the file's logic.
                                { clueText: 'This dystopian novel features Big Brother', answer: 'What is 1984?', pointValue: 800 },
// Line 103: This line performs part of the file's logic.
                                { clueText: 'This author wrote \"One Hundred Years of Solitude\"', answer: 'Who is Gabriel Garcia Marquez?', pointValue: 1000 },
// Line 104: This line performs part of the file's logic.
                            ],
// Line 105: This line performs part of the file's logic.
                        },
// Line 106: This line performs part of the file's logic.
                    },
// Line 107: This line performs part of the file's logic.
                ],
// Line 108: This line performs part of the file's logic.
            },
// Line 109: This line performs part of the file's logic.
        },
// Line 110: This line performs part of the file's logic.
    });

// Line 112: This line performs part of the file's logic.
    console.log(`Created user: ${user.username} (ID: ${user.id})`);
// Line 113: This line performs part of the file's logic.
    console.log(`Created game: ${game.title} (ID: ${game.id})`);
// Line 114: This line performs part of the file's logic.
    console.log('Created 6 categories with 5 questions each');
// Line 115: This line performs part of the file's logic.
    console.log('Seeding complete!');
// Line 116: This line performs part of the file's logic.
}

// Line 118: This line performs part of the file's logic.
main()
// Line 119: This line performs part of the file's logic.
    .catch((e) => {
// Line 120: This line performs part of the file's logic.
        console.error('Seeding failed:', e);
// Line 121: This line performs part of the file's logic.
        process.exit(1);
// Line 122: This line performs part of the file's logic.
    })
// Line 123: This line performs part of the file's logic.
    .finally(async () => {
// Line 124: This line performs part of the file's logic.
        await prisma.$disconnect();
// Line 125: This line performs part of the file's logic.
    });
