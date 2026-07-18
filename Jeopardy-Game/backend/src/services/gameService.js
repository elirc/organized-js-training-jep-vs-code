/**
 * Game Service
 * Business logic for game CRUD operations
 */

const prisma = require('../config/database');
const friendService = require('./friendService');

const buildGamePermissions = (game, userId) => {
    const isOwner = Boolean(userId && game.ownerId === userId);
    const share = userId ? game.shares?.[0] : null;
    const canEdit = isOwner || Boolean(share?.canEdit);
    const canView = isOwner || Boolean(share) || (game.isPublic && game.owner?.canPublishPublic);

    return {
        isOwner,
        canEdit,
        canView,
        canPublishPublic: Boolean(game.owner?.canPublishPublic),
    };
};

const getUserGames = async (userId) => {
    return prisma.game.findMany({
        where: { isActive: true, ownerId: userId },
        orderBy: { createdAt: 'desc' },
        include: {
            _count: {
                select: { categories: true },
            },
        },
    });
};

const getSharedGames = async (userId) => {
    const shares = await prisma.gameShare.findMany({
        where: {
            userId,
            game: { isActive: true },
        },
        include: {
            game: {
                include: {
                    _count: { select: { categories: true } },
                    owner: true,
                },
            },
        },
        orderBy: { createdAt: 'desc' },
    });

    return shares.map((share) => ({
        ...share.game,
        canEdit: share.canEdit,
    }));
};

const getPublicGames = async () => {
    return prisma.game.findMany({
        where: {
            isActive: true,
            isPublic: true,
            owner: { canPublishPublic: true },
        },
        orderBy: { createdAt: 'desc' },
        include: {
            _count: { select: { categories: true } },
            owner: true,
        },
    });
};

const getGameById = async (id, userId) => {
    const include = {
        owner: true,
        categories: {
            orderBy: { displayOrder: 'asc' },
            include: {
                questions: {
                    orderBy: { pointValue: 'asc' },
                },
            },
        },
    };

    if (userId) {
        include.shares = { where: { userId } };
    }

    const game = await prisma.game.findUnique({
        where: { id },
        include,
    });

    if (!game) {
        return null;
    }

    const permissions = buildGamePermissions(game, userId);
    if (userId && !permissions.canView) {
        const error = new Error('You do not have access to this game');
        error.statusCode = 403;
        throw error;
    }

    if (!userId && !(game.isPublic && game.owner?.canPublishPublic)) {
        const error = new Error('This game is not public');
        error.statusCode = 403;
        throw error;
    }
    const { shares, ...rest } = game;

    return {
        ...rest,
        ...permissions,
        canEdit: permissions.canEdit || permissions.isOwner,
    };
};

const createGame = async (ownerId, data) => {
    const { title, description, categories } = data;
    const shouldCreateDefaults = !categories || categories.length === 0;

    const categoriesToCreate = shouldCreateDefaults
        ? Array.from({ length: 6 }, (_, index) => ({
            name: `Category ${index + 1}`,
            displayOrder: index + 1,
        }))
        : categories.map((cat, index) => ({
            name: cat.name,
            displayOrder: index + 1,
            questions: cat.questions ? {
                create: cat.questions.map((q) => ({
                    clueText: q.clueText,
                    answer: q.answer,
                    pointValue: q.pointValue,
                    isDailyDouble: q.isDailyDouble || false,
                })),
            } : undefined,
        }));

    return prisma.game.create({
        data: {
            ownerId,
            title,
            description,
            categories: {
                create: categoriesToCreate,
            },
        },
        include: {
            categories: {
                include: { questions: true },
            },
        },
    });
};

const updateGame = async (id, data, userId) => {
    await assertCanEditGame(id, userId);

    const { title, description, isActive, isPublic } = data;

    if (isPublic !== undefined) {
        const game = await prisma.game.findUnique({
            where: { id },
            include: { owner: true },
        });

        if (!game.owner.canPublishPublic) {
            const error = new Error('Public publishing is not enabled for this user');
            error.statusCode = 403;
            throw error;
        }
    }

    return prisma.game.update({
        where: { id },
        data: {
            ...(title !== undefined && { title }),
            ...(description !== undefined && { description }),
            ...(isActive !== undefined && { isActive }),
            ...(isPublic !== undefined && { isPublic }),
        },
    });
};

const deleteGame = async (id, userId) => {
    await assertIsOwner(id, userId);

    return prisma.game.update({
        where: { id },
        data: { isActive: false },
    });
};

const addCategory = async (gameId, categoryData, userId) => {
    await assertCanEditGame(gameId, userId);

    const { name, displayOrder } = categoryData;

    let order = displayOrder;
    if (order === undefined) {
        const lastCategory = await prisma.category.findFirst({
            where: { gameId },
            orderBy: { displayOrder: 'desc' },
        });
        order = (lastCategory?.displayOrder || 0) + 1;
    }

    return prisma.category.create({
        data: {
            gameId,
            name,
            displayOrder: order,
        },
    });
};

const getGameShares = async (gameId, userId) => {
    await assertIsOwner(gameId, userId);

    return prisma.gameShare.findMany({
        where: { gameId },
        include: { user: true },
        orderBy: { createdAt: 'desc' },
    });
};

const shareGame = async (gameId, ownerId, targetUserId, canEdit) => {
    await assertIsOwner(gameId, ownerId);
    await friendService.ensureFriendship(ownerId, targetUserId);

    if (ownerId === targetUserId) {
        const error = new Error('Cannot share a game with yourself');
        error.statusCode = 400;
        throw error;
    }

    return prisma.gameShare.upsert({
        where: { gameId_userId: { gameId, userId: targetUserId } },
        update: { canEdit: Boolean(canEdit) },
        create: { gameId, userId: targetUserId, canEdit: Boolean(canEdit) },
        include: { user: true },
    });
};

const updateShare = async (gameId, ownerId, shareId, canEdit) => {
    await assertIsOwner(gameId, ownerId);

    const existing = await prisma.gameShare.findUnique({
        where: { id: shareId },
    });

    if (!existing || existing.gameId !== gameId) {
        const error = new Error('Share not found');
        error.statusCode = 404;
        throw error;
    }

    return prisma.gameShare.update({
        where: { id: shareId },
        data: { canEdit: Boolean(canEdit) },
        include: { user: true },
    });
};

const getGameIdByCategoryId = async (categoryId) => {
    const category = await prisma.category.findUnique({
        where: { id: categoryId },
        select: { gameId: true },
    });

    return category?.gameId || null;
};

const getGameIdByQuestionId = async (questionId) => {
    const question = await prisma.question.findUnique({
        where: { id: questionId },
        select: { category: { select: { gameId: true } } },
    });

    return question?.category?.gameId || null;
};

const assertCanEditGame = async (gameId, userId) => {
    const game = await prisma.game.findUnique({
        where: { id: gameId },
        include: {
            shares: { where: { userId } },
        },
    });

    if (!game) {
        const error = new Error('Game not found');
        error.statusCode = 404;
        throw error;
    }

    const canEdit = game.ownerId === userId || Boolean(game.shares?.[0]?.canEdit);
    if (!canEdit) {
        const error = new Error('You do not have permission to edit this game');
        error.statusCode = 403;
        throw error;
    }
};

const assertIsOwner = async (gameId, userId) => {
    const game = await prisma.game.findUnique({
        where: { id: gameId },
        select: { ownerId: true },
    });

    if (!game) {
        const error = new Error('Game not found');
        error.statusCode = 404;
        throw error;
    }

    if (game.ownerId !== userId) {
        const error = new Error('Only the owner can perform this action');
        error.statusCode = 403;
        throw error;
    }
};

const assertCanEditByCategoryId = async (categoryId, userId) => {
    const gameId = await getGameIdByCategoryId(categoryId);
    if (!gameId) {
        const error = new Error('Category not found');
        error.statusCode = 404;
        throw error;
    }
    await assertCanEditGame(gameId, userId);
};

const assertCanEditByQuestionId = async (questionId, userId) => {
    const gameId = await getGameIdByQuestionId(questionId);
    if (!gameId) {
        const error = new Error('Question not found');
        error.statusCode = 404;
        throw error;
    }
    await assertCanEditGame(gameId, userId);
};

module.exports = {
    getUserGames,
    getSharedGames,
    getPublicGames,
    getGameById,
    createGame,
    updateGame,
    deleteGame,
    addCategory,
    getGameShares,
    shareGame,
    updateShare,
    assertCanEditGame,
    assertIsOwner,
    assertCanEditByCategoryId,
    assertCanEditByQuestionId,
};
