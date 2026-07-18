// Explained copy of: backend/src/services/gameService.js
// This file adds beginner-friendly comments above each line.

/**
 * Game Service
 * Business logic for game CRUD operations
 */

// Line 6: Load a dependency using CommonJS require.
const prisma = require('../config/database');
// Line 7: Load a dependency using CommonJS require.
const friendService = require('./friendService');

// Line 9: Define a variable or constant for later use.
const buildGamePermissions = (game, userId) => {
// Line 10: Define a variable or constant for later use.
    const isOwner = Boolean(userId && game.ownerId === userId);
// Line 11: Define a variable or constant for later use.
    const share = userId ? game.shares?.[0] : null;
// Line 12: Define a variable or constant for later use.
    const canEdit = isOwner || Boolean(share?.canEdit);
// Line 13: Define a variable or constant for later use.
    const canView = isOwner || Boolean(share) || (game.isPublic && game.owner?.canPublishPublic);

// Line 15: Return a value (often JSX or data) from this function.
    return {
// Line 16: This line performs part of the file's logic.
        isOwner,
// Line 17: This line performs part of the file's logic.
        canEdit,
// Line 18: This line performs part of the file's logic.
        canView,
// Line 19: This line performs part of the file's logic.
        canPublishPublic: Boolean(game.owner?.canPublishPublic),
// Line 20: This line performs part of the file's logic.
    };
// Line 21: This line performs part of the file's logic.
};

// Line 23: Define a variable or constant for later use.
const getUserGames = async (userId) => {
// Line 24: Return a value (often JSX or data) from this function.
    return prisma.game.findMany({
// Line 25: This line performs part of the file's logic.
        where: { isActive: true, ownerId: userId },
// Line 26: This line performs part of the file's logic.
        orderBy: { createdAt: 'desc' },
// Line 27: This line performs part of the file's logic.
        include: {
// Line 28: This line performs part of the file's logic.
            _count: {
// Line 29: This line performs part of the file's logic.
                select: { categories: true },
// Line 30: This line performs part of the file's logic.
            },
// Line 31: This line performs part of the file's logic.
        },
// Line 32: This line performs part of the file's logic.
    });
// Line 33: This line performs part of the file's logic.
};

// Line 35: Define a variable or constant for later use.
const getSharedGames = async (userId) => {
// Line 36: Define a variable or constant for later use.
    const shares = await prisma.gameShare.findMany({
// Line 37: This line performs part of the file's logic.
        where: {
// Line 38: This line performs part of the file's logic.
            userId,
// Line 39: This line performs part of the file's logic.
            game: { isActive: true },
// Line 40: This line performs part of the file's logic.
        },
// Line 41: This line performs part of the file's logic.
        include: {
// Line 42: This line performs part of the file's logic.
            game: {
// Line 43: This line performs part of the file's logic.
                include: {
// Line 44: This line performs part of the file's logic.
                    _count: { select: { categories: true } },
// Line 45: This line performs part of the file's logic.
                    owner: true,
// Line 46: This line performs part of the file's logic.
                },
// Line 47: This line performs part of the file's logic.
            },
// Line 48: This line performs part of the file's logic.
        },
// Line 49: This line performs part of the file's logic.
        orderBy: { createdAt: 'desc' },
// Line 50: This line performs part of the file's logic.
    });

// Line 52: Return a value (often JSX or data) from this function.
    return shares.map((share) => ({
// Line 53: This line performs part of the file's logic.
        ...share.game,
// Line 54: This line performs part of the file's logic.
        canEdit: share.canEdit,
// Line 55: This line performs part of the file's logic.
    }));
// Line 56: This line performs part of the file's logic.
};

// Line 58: Define a variable or constant for later use.
const getPublicGames = async () => {
// Line 59: Return a value (often JSX or data) from this function.
    return prisma.game.findMany({
// Line 60: This line performs part of the file's logic.
        where: {
// Line 61: This line performs part of the file's logic.
            isActive: true,
// Line 62: This line performs part of the file's logic.
            isPublic: true,
// Line 63: This line performs part of the file's logic.
            owner: { canPublishPublic: true },
// Line 64: This line performs part of the file's logic.
        },
// Line 65: This line performs part of the file's logic.
        orderBy: { createdAt: 'desc' },
// Line 66: This line performs part of the file's logic.
        include: {
// Line 67: This line performs part of the file's logic.
            _count: { select: { categories: true } },
// Line 68: This line performs part of the file's logic.
            owner: true,
// Line 69: This line performs part of the file's logic.
        },
// Line 70: This line performs part of the file's logic.
    });
// Line 71: This line performs part of the file's logic.
};

// Line 73: Define a variable or constant for later use.
const getGameById = async (id, userId) => {
// Line 74: Define a variable or constant for later use.
    const include = {
// Line 75: This line performs part of the file's logic.
        owner: true,
// Line 76: This line performs part of the file's logic.
        categories: {
// Line 77: This line performs part of the file's logic.
            orderBy: { displayOrder: 'asc' },
// Line 78: This line performs part of the file's logic.
            include: {
// Line 79: This line performs part of the file's logic.
                questions: {
// Line 80: This line performs part of the file's logic.
                    orderBy: { pointValue: 'asc' },
// Line 81: This line performs part of the file's logic.
                },
// Line 82: This line performs part of the file's logic.
            },
// Line 83: This line performs part of the file's logic.
        },
// Line 84: This line performs part of the file's logic.
    };

// Line 86: Start a conditional check to choose different logic.
    if (userId) {
// Line 87: This line performs part of the file's logic.
        include.shares = { where: { userId } };
// Line 88: This line performs part of the file's logic.
    }

// Line 90: Define a variable or constant for later use.
    const game = await prisma.game.findUnique({
// Line 91: This line performs part of the file's logic.
        where: { id },
// Line 92: This line performs part of the file's logic.
        include,
// Line 93: This line performs part of the file's logic.
    });

// Line 95: Start a conditional check to choose different logic.
    if (!game) {
// Line 96: Return a value (often JSX or data) from this function.
        return null;
// Line 97: This line performs part of the file's logic.
    }

// Line 99: Define a variable or constant for later use.
    const permissions = buildGamePermissions(game, userId);
// Line 100: Start a conditional check to choose different logic.
    if (userId && !permissions.canView) {
// Line 101: Define a variable or constant for later use.
        const error = new Error('You do not have access to this game');
// Line 102: This line performs part of the file's logic.
        error.statusCode = 403;
// Line 103: This line performs part of the file's logic.
        throw error;
// Line 104: This line performs part of the file's logic.
    }

// Line 106: Start a conditional check to choose different logic.
    if (!userId && !(game.isPublic && game.owner?.canPublishPublic)) {
// Line 107: Define a variable or constant for later use.
        const error = new Error('This game is not public');
// Line 108: This line performs part of the file's logic.
        error.statusCode = 403;
// Line 109: This line performs part of the file's logic.
        throw error;
// Line 110: This line performs part of the file's logic.
    }
// Line 111: Define a variable or constant for later use.
    const { shares, ...rest } = game;

// Line 113: Return a value (often JSX or data) from this function.
    return {
// Line 114: This line performs part of the file's logic.
        ...rest,
// Line 115: This line performs part of the file's logic.
        ...permissions,
// Line 116: This line performs part of the file's logic.
        canEdit: permissions.canEdit || permissions.isOwner,
// Line 117: This line performs part of the file's logic.
    };
// Line 118: This line performs part of the file's logic.
};

// Line 120: Define a variable or constant for later use.
const createGame = async (ownerId, data) => {
// Line 121: Define a variable or constant for later use.
    const { title, description, categories } = data;
// Line 122: Define a variable or constant for later use.
    const shouldCreateDefaults = !categories || categories.length === 0;

// Line 124: Define a variable or constant for later use.
    const categoriesToCreate = shouldCreateDefaults
// Line 125: This line performs part of the file's logic.
        ? Array.from({ length: 6 }, (_, index) => ({
// Line 126: This line performs part of the file's logic.
            name: `Category ${index + 1}`,
// Line 127: This line performs part of the file's logic.
            displayOrder: index + 1,
// Line 128: This line performs part of the file's logic.
        }))
// Line 129: This line performs part of the file's logic.
        : categories.map((cat, index) => ({
// Line 130: This line performs part of the file's logic.
            name: cat.name,
// Line 131: This line performs part of the file's logic.
            displayOrder: index + 1,
// Line 132: This line performs part of the file's logic.
            questions: cat.questions ? {
// Line 133: Loop over items to build a list of elements or data.
                create: cat.questions.map((q) => ({
// Line 134: This line performs part of the file's logic.
                    clueText: q.clueText,
// Line 135: This line performs part of the file's logic.
                    answer: q.answer,
// Line 136: This line performs part of the file's logic.
                    pointValue: q.pointValue,
// Line 137: This line performs part of the file's logic.
                    isDailyDouble: q.isDailyDouble || false,
// Line 138: This line performs part of the file's logic.
                })),
// Line 139: This line performs part of the file's logic.
            } : undefined,
// Line 140: This line performs part of the file's logic.
        }));

// Line 142: Return a value (often JSX or data) from this function.
    return prisma.game.create({
// Line 143: This line performs part of the file's logic.
        data: {
// Line 144: This line performs part of the file's logic.
            ownerId,
// Line 145: This line performs part of the file's logic.
            title,
// Line 146: This line performs part of the file's logic.
            description,
// Line 147: This line performs part of the file's logic.
            categories: {
// Line 148: This line performs part of the file's logic.
                create: categoriesToCreate,
// Line 149: This line performs part of the file's logic.
            },
// Line 150: This line performs part of the file's logic.
        },
// Line 151: This line performs part of the file's logic.
        include: {
// Line 152: This line performs part of the file's logic.
            categories: {
// Line 153: This line performs part of the file's logic.
                include: { questions: true },
// Line 154: This line performs part of the file's logic.
            },
// Line 155: This line performs part of the file's logic.
        },
// Line 156: This line performs part of the file's logic.
    });
// Line 157: This line performs part of the file's logic.
};

// Line 151: Define a variable or constant for later use.
const updateGame = async (id, data, userId) => {
// Line 152: This line performs part of the file's logic.
    await assertCanEditGame(id, userId);

// Line 154: Define a variable or constant for later use.
    const { title, description, isActive, isPublic } = data;

// Line 156: Start a conditional check to choose different logic.
    if (isPublic !== undefined) {
// Line 157: Define a variable or constant for later use.
        const game = await prisma.game.findUnique({
// Line 158: This line performs part of the file's logic.
            where: { id },
// Line 159: This line performs part of the file's logic.
            include: { owner: true },
// Line 160: This line performs part of the file's logic.
        });

// Line 162: Start a conditional check to choose different logic.
        if (!game.owner.canPublishPublic) {
// Line 163: Define a variable or constant for later use.
            const error = new Error('Public publishing is not enabled for this user');
// Line 164: This line performs part of the file's logic.
            error.statusCode = 403;
// Line 165: This line performs part of the file's logic.
            throw error;
// Line 166: This line performs part of the file's logic.
        }
// Line 167: This line performs part of the file's logic.
    }

// Line 169: Return a value (often JSX or data) from this function.
    return prisma.game.update({
// Line 170: This line performs part of the file's logic.
        where: { id },
// Line 171: This line performs part of the file's logic.
        data: {
// Line 172: This line performs part of the file's logic.
            ...(title !== undefined && { title }),
// Line 173: This line performs part of the file's logic.
            ...(description !== undefined && { description }),
// Line 174: This line performs part of the file's logic.
            ...(isActive !== undefined && { isActive }),
// Line 175: This line performs part of the file's logic.
            ...(isPublic !== undefined && { isPublic }),
// Line 176: This line performs part of the file's logic.
        },
// Line 177: This line performs part of the file's logic.
    });
// Line 178: This line performs part of the file's logic.
};

// Line 180: Define a variable or constant for later use.
const deleteGame = async (id, userId) => {
// Line 181: This line performs part of the file's logic.
    await assertIsOwner(id, userId);

// Line 183: Return a value (often JSX or data) from this function.
    return prisma.game.update({
// Line 184: This line performs part of the file's logic.
        where: { id },
// Line 185: This line performs part of the file's logic.
        data: { isActive: false },
// Line 186: This line performs part of the file's logic.
    });
// Line 187: This line performs part of the file's logic.
};

// Line 189: Define a variable or constant for later use.
const addCategory = async (gameId, categoryData, userId) => {
// Line 190: This line performs part of the file's logic.
    await assertCanEditGame(gameId, userId);

// Line 192: Define a variable or constant for later use.
    const { name, displayOrder } = categoryData;

// Line 194: Define a variable or constant for later use.
    let order = displayOrder;
// Line 195: Start a conditional check to choose different logic.
    if (order === undefined) {
// Line 196: Define a variable or constant for later use.
        const lastCategory = await prisma.category.findFirst({
// Line 197: This line performs part of the file's logic.
            where: { gameId },
// Line 198: This line performs part of the file's logic.
            orderBy: { displayOrder: 'desc' },
// Line 199: This line performs part of the file's logic.
        });
// Line 200: This line performs part of the file's logic.
        order = (lastCategory?.displayOrder || 0) + 1;
// Line 201: This line performs part of the file's logic.
    }

// Line 203: Return a value (often JSX or data) from this function.
    return prisma.category.create({
// Line 204: This line performs part of the file's logic.
        data: {
// Line 205: This line performs part of the file's logic.
            gameId,
// Line 206: This line performs part of the file's logic.
            name,
// Line 207: This line performs part of the file's logic.
            displayOrder: order,
// Line 208: This line performs part of the file's logic.
        },
// Line 209: This line performs part of the file's logic.
    });
// Line 210: This line performs part of the file's logic.
};

// Line 212: Define a variable or constant for later use.
const getGameShares = async (gameId, userId) => {
// Line 213: This line performs part of the file's logic.
    await assertIsOwner(gameId, userId);

// Line 215: Return a value (often JSX or data) from this function.
    return prisma.gameShare.findMany({
// Line 216: This line performs part of the file's logic.
        where: { gameId },
// Line 217: This line performs part of the file's logic.
        include: { user: true },
// Line 218: This line performs part of the file's logic.
        orderBy: { createdAt: 'desc' },
// Line 219: This line performs part of the file's logic.
    });
// Line 220: This line performs part of the file's logic.
};

// Line 222: Define a variable or constant for later use.
const shareGame = async (gameId, ownerId, targetUserId, canEdit) => {
// Line 223: This line performs part of the file's logic.
    await assertIsOwner(gameId, ownerId);
// Line 224: This line performs part of the file's logic.
    await friendService.ensureFriendship(ownerId, targetUserId);

// Line 226: Start a conditional check to choose different logic.
    if (ownerId === targetUserId) {
// Line 227: Define a variable or constant for later use.
        const error = new Error('Cannot share a game with yourself');
// Line 228: This line performs part of the file's logic.
        error.statusCode = 400;
// Line 229: This line performs part of the file's logic.
        throw error;
// Line 230: This line performs part of the file's logic.
    }

// Line 232: Return a value (often JSX or data) from this function.
    return prisma.gameShare.upsert({
// Line 233: This line performs part of the file's logic.
        where: { gameId_userId: { gameId, userId: targetUserId } },
// Line 234: This line performs part of the file's logic.
        update: { canEdit: Boolean(canEdit) },
// Line 235: This line performs part of the file's logic.
        create: { gameId, userId: targetUserId, canEdit: Boolean(canEdit) },
// Line 236: This line performs part of the file's logic.
        include: { user: true },
// Line 237: This line performs part of the file's logic.
    });
// Line 238: This line performs part of the file's logic.
};

// Line 240: Define a variable or constant for later use.
const updateShare = async (gameId, ownerId, shareId, canEdit) => {
// Line 241: This line performs part of the file's logic.
    await assertIsOwner(gameId, ownerId);

// Line 243: Define a variable or constant for later use.
    const existing = await prisma.gameShare.findUnique({
// Line 244: This line performs part of the file's logic.
        where: { id: shareId },
// Line 245: This line performs part of the file's logic.
    });

// Line 247: Start a conditional check to choose different logic.
    if (!existing || existing.gameId !== gameId) {
// Line 248: Define a variable or constant for later use.
        const error = new Error('Share not found');
// Line 249: This line performs part of the file's logic.
        error.statusCode = 404;
// Line 250: This line performs part of the file's logic.
        throw error;
// Line 251: This line performs part of the file's logic.
    }

// Line 253: Return a value (often JSX or data) from this function.
    return prisma.gameShare.update({
// Line 254: This line performs part of the file's logic.
        where: { id: shareId },
// Line 255: This line performs part of the file's logic.
        data: { canEdit: Boolean(canEdit) },
// Line 256: This line performs part of the file's logic.
        include: { user: true },
// Line 257: This line performs part of the file's logic.
    });
// Line 258: This line performs part of the file's logic.
};

// Line 260: Define a variable or constant for later use.
const getGameIdByCategoryId = async (categoryId) => {
// Line 261: Define a variable or constant for later use.
    const category = await prisma.category.findUnique({
// Line 262: This line performs part of the file's logic.
        where: { id: categoryId },
// Line 263: This line performs part of the file's logic.
        select: { gameId: true },
// Line 264: This line performs part of the file's logic.
    });

// Line 266: Return a value (often JSX or data) from this function.
    return category?.gameId || null;
// Line 267: This line performs part of the file's logic.
};

// Line 269: Define a variable or constant for later use.
const getGameIdByQuestionId = async (questionId) => {
// Line 270: Define a variable or constant for later use.
    const question = await prisma.question.findUnique({
// Line 271: This line performs part of the file's logic.
        where: { id: questionId },
// Line 272: This line performs part of the file's logic.
        select: { category: { select: { gameId: true } } },
// Line 273: This line performs part of the file's logic.
    });

// Line 275: Return a value (often JSX or data) from this function.
    return question?.category?.gameId || null;
// Line 276: This line performs part of the file's logic.
};

// Line 278: Define a variable or constant for later use.
const assertCanEditGame = async (gameId, userId) => {
// Line 279: Define a variable or constant for later use.
    const game = await prisma.game.findUnique({
// Line 280: This line performs part of the file's logic.
        where: { id: gameId },
// Line 281: This line performs part of the file's logic.
        include: {
// Line 282: This line performs part of the file's logic.
            shares: { where: { userId } },
// Line 283: This line performs part of the file's logic.
        },
// Line 284: This line performs part of the file's logic.
    });

// Line 286: Start a conditional check to choose different logic.
    if (!game) {
// Line 287: Define a variable or constant for later use.
        const error = new Error('Game not found');
// Line 288: This line performs part of the file's logic.
        error.statusCode = 404;
// Line 289: This line performs part of the file's logic.
        throw error;
// Line 290: This line performs part of the file's logic.
    }

// Line 292: Define a variable or constant for later use.
    const canEdit = game.ownerId === userId || Boolean(game.shares?.[0]?.canEdit);
// Line 293: Start a conditional check to choose different logic.
    if (!canEdit) {
// Line 294: Define a variable or constant for later use.
        const error = new Error('You do not have permission to edit this game');
// Line 295: This line performs part of the file's logic.
        error.statusCode = 403;
// Line 296: This line performs part of the file's logic.
        throw error;
// Line 297: This line performs part of the file's logic.
    }
// Line 298: This line performs part of the file's logic.
};

// Line 300: Define a variable or constant for later use.
const assertIsOwner = async (gameId, userId) => {
// Line 301: Define a variable or constant for later use.
    const game = await prisma.game.findUnique({
// Line 302: This line performs part of the file's logic.
        where: { id: gameId },
// Line 303: This line performs part of the file's logic.
        select: { ownerId: true },
// Line 304: This line performs part of the file's logic.
    });

// Line 306: Start a conditional check to choose different logic.
    if (!game) {
// Line 307: Define a variable or constant for later use.
        const error = new Error('Game not found');
// Line 308: This line performs part of the file's logic.
        error.statusCode = 404;
// Line 309: This line performs part of the file's logic.
        throw error;
// Line 310: This line performs part of the file's logic.
    }

// Line 312: Start a conditional check to choose different logic.
    if (game.ownerId !== userId) {
// Line 313: Define a variable or constant for later use.
        const error = new Error('Only the owner can perform this action');
// Line 314: This line performs part of the file's logic.
        error.statusCode = 403;
// Line 315: This line performs part of the file's logic.
        throw error;
// Line 316: This line performs part of the file's logic.
    }
// Line 317: This line performs part of the file's logic.
};

// Line 319: Define a variable or constant for later use.
const assertCanEditByCategoryId = async (categoryId, userId) => {
// Line 320: Define a variable or constant for later use.
    const gameId = await getGameIdByCategoryId(categoryId);
// Line 321: Start a conditional check to choose different logic.
    if (!gameId) {
// Line 322: Define a variable or constant for later use.
        const error = new Error('Category not found');
// Line 323: This line performs part of the file's logic.
        error.statusCode = 404;
// Line 324: This line performs part of the file's logic.
        throw error;
// Line 325: This line performs part of the file's logic.
    }
// Line 326: This line performs part of the file's logic.
    await assertCanEditGame(gameId, userId);
// Line 327: This line performs part of the file's logic.
};

// Line 329: Define a variable or constant for later use.
const assertCanEditByQuestionId = async (questionId, userId) => {
// Line 330: Define a variable or constant for later use.
    const gameId = await getGameIdByQuestionId(questionId);
// Line 331: Start a conditional check to choose different logic.
    if (!gameId) {
// Line 332: Define a variable or constant for later use.
        const error = new Error('Question not found');
// Line 333: This line performs part of the file's logic.
        error.statusCode = 404;
// Line 334: This line performs part of the file's logic.
        throw error;
// Line 335: This line performs part of the file's logic.
    }
// Line 336: This line performs part of the file's logic.
    await assertCanEditGame(gameId, userId);
// Line 337: This line performs part of the file's logic.
};

// Line 339: Export functions or values for other files to import.
module.exports = {
// Line 340: This line performs part of the file's logic.
    getUserGames,
// Line 341: This line performs part of the file's logic.
    getSharedGames,
// Line 342: This line performs part of the file's logic.
    getPublicGames,
// Line 343: This line performs part of the file's logic.
    getGameById,
// Line 344: This line performs part of the file's logic.
    createGame,
// Line 345: This line performs part of the file's logic.
    updateGame,
// Line 346: This line performs part of the file's logic.
    deleteGame,
// Line 347: This line performs part of the file's logic.
    addCategory,
// Line 348: This line performs part of the file's logic.
    getGameShares,
// Line 349: This line performs part of the file's logic.
    shareGame,
// Line 350: This line performs part of the file's logic.
    updateShare,
// Line 351: This line performs part of the file's logic.
    assertCanEditGame,
// Line 352: This line performs part of the file's logic.
    assertIsOwner,
// Line 353: This line performs part of the file's logic.
    assertCanEditByCategoryId,
// Line 354: This line performs part of the file's logic.
    assertCanEditByQuestionId,
// Line 355: This line performs part of the file's logic.
};
