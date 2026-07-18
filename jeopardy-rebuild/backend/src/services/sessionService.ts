import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { AddPlayerData, SubmitAnswerData } from '../types';

export const sessionService = {
  /**
   * Create a new game session
   */
  async createSession(gameId: number) {
    // Verify game exists and is active
    const game = await prisma.game.findUnique({
      where: { id: gameId },
    });

    if (!game || !game.isActive) {
      throw new AppError('Game not found or inactive', 404);
    }

    return prisma.gameSession.create({
      data: {
        gameId,
        status: 'SETUP',
      },
      include: {
        game: {
          include: {
            categories: {
              orderBy: { displayOrder: 'asc' },
              include: {
                questions: { orderBy: { pointValue: 'asc' } },
              },
            },
          },
        },
        players: true,
      },
    });
  },

  /**
   * Get session by ID
   */
  async getSessionById(id: number) {
    const session = await prisma.gameSession.findUnique({
      where: { id },
      include: {
        game: {
          include: {
            categories: {
              orderBy: { displayOrder: 'asc' },
              include: {
                questions: { orderBy: { pointValue: 'asc' } },
              },
            },
          },
        },
        players: { orderBy: { createdAt: 'asc' } },
        answerAttempts: true,
      },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    // Calculate answered question IDs
    const answeredQuestionIds = session.answerAttempts
      .filter(a => a.isCorrect)
      .map(a => a.questionId);

    return {
      ...session,
      answeredQuestionIds,
    };
  },

  /**
   * Add player to session
   */
  async addPlayer(sessionId: number, data: AddPlayerData) {
    const session = await prisma.gameSession.findUnique({
      where: { id: sessionId },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    if (session.status !== 'SETUP') {
      throw new AppError('Cannot add players after game has started', 400);
    }

    return prisma.player.create({
      data: {
        sessionId,
        name: data.name,
        color: data.color,
        userId: data.userId,
      },
    });
  },

  /**
   * Remove player from session
   */
  async removePlayer(sessionId: number, playerId: number) {
    const player = await prisma.player.findUnique({
      where: { id: playerId },
    });

    if (!player || player.sessionId !== sessionId) {
      throw new AppError('Player not found in this session', 404);
    }

    const session = await prisma.gameSession.findUnique({
      where: { id: sessionId },
    });

    if (session?.status !== 'SETUP') {
      throw new AppError('Cannot remove players after game has started', 400);
    }

    return prisma.player.delete({
      where: { id: playerId },
    });
  },

  /**
   * Start the game session
   */
  async startSession(sessionId: number) {
    const session = await prisma.gameSession.findUnique({
      where: { id: sessionId },
      include: { players: true },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    if (session.status !== 'SETUP') {
      throw new AppError('Game already started', 400);
    }

    if (session.players.length < 1) {
      throw new AppError('At least one player required to start', 400);
    }

    return prisma.gameSession.update({
      where: { id: sessionId },
      data: { status: 'ACTIVE' },
      include: {
        game: {
          include: {
            categories: {
              orderBy: { displayOrder: 'asc' },
              include: {
                questions: { orderBy: { pointValue: 'asc' } },
              },
            },
          },
        },
        players: true,
      },
    });
  },

  /**
   * Submit an answer
   */
  async submitAnswer(sessionId: number, data: SubmitAnswerData) {
    const { playerId, questionId, isCorrect } = data;

    const session = await prisma.gameSession.findUnique({
      where: { id: sessionId },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    if (session.status !== 'ACTIVE') {
      throw new AppError('Game is not active', 400);
    }

    // Get question for point value
    const question = await prisma.question.findUnique({
      where: { id: questionId },
    });

    if (!question) {
      throw new AppError('Question not found', 404);
    }

    // Calculate points (positive if correct, negative if incorrect)
    const pointsAwarded = isCorrect ? question.pointValue : -question.pointValue;

    // Create answer attempt and update player score in transaction
    const [attempt] = await prisma.$transaction([
      prisma.answerAttempt.create({
        data: {
          sessionId,
          playerId,
          questionId,
          isCorrect,
          pointsAwarded,
        },
      }),
      prisma.player.update({
        where: { id: playerId },
        data: {
          score: { increment: pointsAwarded },
        },
      }),
    ]);

    // Get updated player
    const player = await prisma.player.findUnique({
      where: { id: playerId },
    });

    return { attempt, player };
  },

  /**
   * Skip a question (mark as answered without awarding points)
   */
  async skipQuestion(sessionId: number, questionId: number) {
    const session = await prisma.gameSession.findUnique({
      where: { id: sessionId },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    // We don't create an answer attempt for skipped questions
    // The frontend tracks skipped questions locally
    return { success: true, questionId };
  },

  /**
   * End the game session
   */
  async endSession(sessionId: number) {
    const session = await prisma.gameSession.findUnique({
      where: { id: sessionId },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    return prisma.gameSession.update({
      where: { id: sessionId },
      data: { status: 'COMPLETED' },
      include: {
        players: { orderBy: { score: 'desc' } },
        answerAttempts: {
          include: {
            player: true,
            question: true,
          },
        },
      },
    });
  },

  /**
   * Get session statistics
   */
  async getSessionStats(sessionId: number) {
    const session = await prisma.gameSession.findUnique({
      where: { id: sessionId },
      include: {
        players: true,
        answerAttempts: {
          include: {
            player: true,
            question: { include: { category: true } },
          },
        },
        game: {
          include: {
            categories: {
              include: { questions: true },
            },
          },
        },
      },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    const totalQuestions = session.game.categories.reduce(
      (sum, cat) => sum + cat.questions.length,
      0
    );

    const answeredQuestions = new Set(
      session.answerAttempts.filter(a => a.isCorrect).map(a => a.questionId)
    ).size;

    const playerStats = session.players.map(player => {
      const attempts = session.answerAttempts.filter(a => a.playerId === player.id);
      const correct = attempts.filter(a => a.isCorrect).length;
      const incorrect = attempts.filter(a => !a.isCorrect).length;

      return {
        player,
        correct,
        incorrect,
        accuracy: attempts.length > 0 ? (correct / attempts.length) * 100 : 0,
      };
    });

    return {
      session,
      totalQuestions,
      answeredQuestions,
      completionRate: (answeredQuestions / totalQuestions) * 100,
      playerStats,
    };
  },
};
