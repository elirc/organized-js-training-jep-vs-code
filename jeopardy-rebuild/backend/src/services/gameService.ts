import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { CreateGameData, CreateCategoryData, CreateQuestionData } from '../types';

// Helper to build permission flags
const buildPermissions = (game: any, userId?: number) => {
  const isOwner = Boolean(userId && game.ownerId === userId);
  const share = userId ? game.shares?.[0] : null;
  const canEdit = isOwner || Boolean(share?.canEdit);
  const canView = isOwner || Boolean(share) || (game.isPublic && game.owner?.canPublishPublic);

  return { isOwner, canEdit, canView };
};

export const gameService = {
  /**
   * Get all games owned by user
   */
  async getUserGames(userId: number) {
    return prisma.game.findMany({
      where: { ownerId: userId, isActive: true },
      orderBy: { updatedAt: 'desc' },
      include: {
        _count: { select: { categories: true, sessions: true } },
      },
    });
  },

  /**
   * Get games shared with user
   */
  async getSharedGames(userId: number) {
    const shares = await prisma.gameShare.findMany({
      where: {
        userId,
        game: { isActive: true },
      },
      include: {
        game: {
          include: {
            owner: { select: { id: true, displayName: true } },
            _count: { select: { categories: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return shares.map(share => ({
      ...share.game,
      canEdit: share.canEdit,
    }));
  },

  /**
   * Get public games
   */
  async getPublicGames() {
    return prisma.game.findMany({
      where: {
        isActive: true,
        isPublic: true,
        owner: { canPublishPublic: true },
      },
      orderBy: { createdAt: 'desc' },
      include: {
        owner: { select: { id: true, displayName: true } },
        _count: { select: { categories: true } },
      },
    });
  },

  /**
   * Get game by ID with full details
   */
  async getGameById(id: number, userId?: number) {
    const include: any = {
      owner: { select: { id: true, displayName: true, canPublishPublic: true } },
      categories: {
        orderBy: { displayOrder: 'asc' },
        include: {
          questions: { orderBy: { pointValue: 'asc' } },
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
      throw new AppError('Game not found', 404);
    }

    const permissions = buildPermissions(game, userId);

    // Check access
    if (userId && !permissions.canView) {
      throw new AppError('You do not have access to this game', 403);
    }

    if (!userId && !(game.isPublic && game.owner?.canPublishPublic)) {
      throw new AppError('This game is not public', 403);
    }

    const { shares, ...rest } = game;
    return { ...rest, ...permissions };
  },

  /**
   * Create a new game
   */
  async createGame(ownerId: number, data: CreateGameData) {
    const { title, description, categories } = data;

    return prisma.game.create({
      data: {
        ownerId,
        title,
        description,
        categories: categories ? {
          create: categories.map((cat, index) => ({
            name: cat.name,
            displayOrder: cat.displayOrder ?? index + 1,
            questions: cat.questions ? {
              create: cat.questions.map(q => ({
                clueText: q.clueText,
                answer: q.answer,
                pointValue: q.pointValue,
                isDailyDouble: q.isDailyDouble ?? false,
              })),
            } : undefined,
          })),
        } : undefined,
      },
      include: {
        categories: { include: { questions: true } },
      },
    });
  },

  /**
   * Update game
   */
  async updateGame(id: number, userId: number, data: Partial<CreateGameData> & { isPublic?: boolean }) {
    await this.assertCanEdit(id, userId);

    const { title, description, isPublic } = data;

    // Check if user can publish public
    if (isPublic !== undefined) {
      const game = await prisma.game.findUnique({
        where: { id },
        include: { owner: true },
      });

      if (isPublic && !game?.owner.canPublishPublic) {
        throw new AppError('You do not have permission to publish public games', 403);
      }
    }

    return prisma.game.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(isPublic !== undefined && { isPublic }),
      },
    });
  },

  /**
   * Soft delete game
   */
  async deleteGame(id: number, userId: number) {
    await this.assertIsOwner(id, userId);

    return prisma.game.update({
      where: { id },
      data: { isActive: false },
    });
  },

  /**
   * Add category to game
   */
  async addCategory(gameId: number, userId: number, data: CreateCategoryData) {
    await this.assertCanEdit(gameId, userId);

    let displayOrder = data.displayOrder;
    if (displayOrder === undefined) {
      const lastCategory = await prisma.category.findFirst({
        where: { gameId },
        orderBy: { displayOrder: 'desc' },
      });
      displayOrder = (lastCategory?.displayOrder ?? 0) + 1;
    }

    return prisma.category.create({
      data: {
        gameId,
        name: data.name,
        displayOrder,
      },
    });
  },

  /**
   * Update category
   */
  async updateCategory(categoryId: number, userId: number, data: Partial<CreateCategoryData>) {
    const category = await prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      throw new AppError('Category not found', 404);
    }

    await this.assertCanEdit(category.gameId, userId);

    return prisma.category.update({
      where: { id: categoryId },
      data: {
        ...(data.name !== undefined && { name: data.name }),
        ...(data.displayOrder !== undefined && { displayOrder: data.displayOrder }),
      },
    });
  },

  /**
   * Delete category
   */
  async deleteCategory(categoryId: number, userId: number) {
    const category = await prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      throw new AppError('Category not found', 404);
    }

    await this.assertCanEdit(category.gameId, userId);

    return prisma.category.delete({
      where: { id: categoryId },
    });
  },

  /**
   * Add question to category
   */
  async addQuestion(categoryId: number, userId: number, data: CreateQuestionData) {
    const category = await prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      throw new AppError('Category not found', 404);
    }

    await this.assertCanEdit(category.gameId, userId);

    return prisma.question.create({
      data: {
        categoryId,
        clueText: data.clueText,
        answer: data.answer,
        pointValue: data.pointValue,
        isDailyDouble: data.isDailyDouble ?? false,
      },
    });
  },

  /**
   * Update question
   */
  async updateQuestion(questionId: number, userId: number, data: Partial<CreateQuestionData>) {
    const question = await prisma.question.findUnique({
      where: { id: questionId },
      include: { category: true },
    });

    if (!question) {
      throw new AppError('Question not found', 404);
    }

    await this.assertCanEdit(question.category.gameId, userId);

    return prisma.question.update({
      where: { id: questionId },
      data: {
        ...(data.clueText !== undefined && { clueText: data.clueText }),
        ...(data.answer !== undefined && { answer: data.answer }),
        ...(data.pointValue !== undefined && { pointValue: data.pointValue }),
        ...(data.isDailyDouble !== undefined && { isDailyDouble: data.isDailyDouble }),
      },
    });
  },

  /**
   * Delete question
   */
  async deleteQuestion(questionId: number, userId: number) {
    const question = await prisma.question.findUnique({
      where: { id: questionId },
      include: { category: true },
    });

    if (!question) {
      throw new AppError('Question not found', 404);
    }

    await this.assertCanEdit(question.category.gameId, userId);

    return prisma.question.delete({
      where: { id: questionId },
    });
  },

  /**
   * Share game with another user
   */
  async shareGame(gameId: number, ownerId: number, targetUserId: number, canEdit: boolean = false) {
    await this.assertIsOwner(gameId, ownerId);

    if (ownerId === targetUserId) {
      throw new AppError('Cannot share a game with yourself', 400);
    }

    // Check if target user exists
    const targetUser = await prisma.user.findUnique({
      where: { id: targetUserId },
    });

    if (!targetUser) {
      throw new AppError('User not found', 404);
    }

    return prisma.gameShare.upsert({
      where: { gameId_userId: { gameId, userId: targetUserId } },
      update: { canEdit },
      create: { gameId, userId: targetUserId, canEdit },
      include: { user: { select: { id: true, displayName: true, email: true } } },
    });
  },

  /**
   * Get game shares
   */
  async getGameShares(gameId: number, userId: number) {
    await this.assertIsOwner(gameId, userId);

    return prisma.gameShare.findMany({
      where: { gameId },
      include: { user: { select: { id: true, displayName: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });
  },

  /**
   * Remove game share
   */
  async removeShare(shareId: number, userId: number) {
    const share = await prisma.gameShare.findUnique({
      where: { id: shareId },
      include: { game: true },
    });

    if (!share) {
      throw new AppError('Share not found', 404);
    }

    await this.assertIsOwner(share.gameId, userId);

    return prisma.gameShare.delete({
      where: { id: shareId },
    });
  },

  // Permission helpers
  async assertCanEdit(gameId: number, userId: number) {
    const game = await prisma.game.findUnique({
      where: { id: gameId },
      include: { shares: { where: { userId } } },
    });

    if (!game) {
      throw new AppError('Game not found', 404);
    }

    const canEdit = game.ownerId === userId || Boolean(game.shares?.[0]?.canEdit);
    if (!canEdit) {
      throw new AppError('You do not have permission to edit this game', 403);
    }
  },

  async assertIsOwner(gameId: number, userId: number) {
    const game = await prisma.game.findUnique({
      where: { id: gameId },
      select: { ownerId: true },
    });

    if (!game) {
      throw new AppError('Game not found', 404);
    }

    if (game.ownerId !== userId) {
      throw new AppError('Only the owner can perform this action', 403);
    }
  },
};
