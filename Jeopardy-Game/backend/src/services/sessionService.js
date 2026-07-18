/**
 * Session Service
 * Business logic for game session management and gameplay
 */

const prisma = require('../config/database');

const PLAYER_COLORS = ['#E5B80B', '#3B82F6', '#EF4444', '#10B981', '#8B5CF6', '#F97316'];

const createNotFoundError = (message) => {
    const error = new Error(message);
    error.statusCode = 404;
    return error;
};

const createBadRequestError = (message) => {
    const error = new Error(message);
    error.statusCode = 400;
    return error;
};

const assertSessionActive = (session) => {
    if (!session) {
        throw createNotFoundError('Session not found');
    }
    if (session.status !== 'IN_PROGRESS' && session.status !== 'WAITING') {
        throw createBadRequestError('Session is not active');
    }
};

const ensureQuestionInSessionGame = (question, session) => {
    if (!question) {
        throw createNotFoundError('Question not found');
    }
    if (question.category?.gameId !== session.gameId) {
        throw createBadRequestError('Question does not belong to this session');
    }
};

/**
 * Create a new game session
 */
const createSession = async (gameId) => {
    // Verify game exists
    const game = await prisma.game.findUnique({
        where: { id: gameId },
    });

    if (!game) {
        throw createNotFoundError('Game not found');
    }

    return prisma.gameSession.create({
        data: {
            gameId,
            status: 'WAITING',
            rounds: {
                create: [
                    { roundType: 'JEOPARDY' },
                    { roundType: 'DOUBLE_JEOPARDY' },
                    { roundType: 'FINAL_JEOPARDY' },
                ],
            },
        },
        include: {
            game: {
                include: {
                    categories: {
                        include: { questions: true },
                    },
                },
            },
            players: true,
            rounds: true,
        },
    });
};

/**
 * Add a player to the session
 */
const addPlayer = async (sessionId, playerData) => {
    const { name } = playerData;

    // Get next display order
    const lastPlayer = await prisma.player.findFirst({
        where: { sessionId },
        orderBy: { displayOrder: 'desc' },
    });

    const displayOrder = (lastPlayer?.displayOrder || 0) + 1;
    const color = PLAYER_COLORS[(displayOrder - 1) % PLAYER_COLORS.length];

    return prisma.player.create({
        data: {
            sessionId,
            name,
            score: 0,
            displayOrder,
            color,
        },
    });
};

/**
 * Select a question (for tracking purposes)
 */
const selectQuestion = async (sessionId, questionId) => {
    // Verify session exists and is in progress
    const session = await prisma.gameSession.findUnique({
        where: { id: sessionId },
    });

    assertSessionActive(session);

    // Update session status if needed
    if (session.status === 'WAITING') {
        await prisma.gameSession.update({
            where: { id: sessionId },
            data: { status: 'IN_PROGRESS' },
        });
    }

    // Get the question
    const question = await prisma.question.findUnique({
        where: { id: questionId },
        include: { category: { select: { gameId: true } } },
    });

    ensureQuestionInSessionGame(question, session);

    const existing = await prisma.sessionQuestion.findUnique({
        where: {
            sessionId_questionId: {
                sessionId,
                questionId,
            },
        },
    });
    if (existing) {
        throw createBadRequestError('Question has already been resolved');
    }

    return {
        question,
        sessionId,
    };
};

/**
 * Submit an answer and update player score
 */
const submitAnswer = async (sessionId, playerId, questionId, isCorrect, response) => {
    const session = await prisma.gameSession.findUnique({
        where: { id: sessionId },
        select: { id: true, gameId: true, status: true },
    });

    assertSessionActive(session);
    if (session.status === 'WAITING') {
        await prisma.gameSession.update({
            where: { id: sessionId },
            data: { status: 'IN_PROGRESS' },
        });
    }

    const [question, player, existingSessionQuestion] = await prisma.$transaction([
        prisma.question.findUnique({
            where: { id: questionId },
            include: { category: { select: { gameId: true } } },
        }),
        prisma.player.findFirst({
            where: { id: playerId, sessionId, isActive: true },
        }),
        prisma.sessionQuestion.findUnique({
            where: {
                sessionId_questionId: {
                    sessionId,
                    questionId,
                },
            },
        }),
    ]);

    ensureQuestionInSessionGame(question, session);
    if (!player) {
        throw createNotFoundError('Player not found in this session');
    }
    if (existingSessionQuestion) {
        throw createBadRequestError('Question has already been resolved');
    }

    const pointsAwarded = isCorrect ? question.pointValue : -question.pointValue;

    const operations = [
        prisma.answerAttempt.create({
            data: {
                playerId,
                questionId,
                response,
                isCorrect,
                pointsAwarded,
            },
        }),
        prisma.player.update({
            where: { id: playerId },
            data: {
                score: {
                    increment: pointsAwarded,
                },
            },
        }),
    ];

    if (isCorrect) {
        operations.push(
            prisma.sessionQuestion.upsert({
                where: {
                    sessionId_questionId: {
                        sessionId,
                        questionId,
                    },
                },
                update: { status: 'ANSWERED' },
                create: {
                    sessionId,
                    questionId,
                    status: 'ANSWERED',
                },
            })
        );
    }

    const [answerAttempt, updatedPlayer] = await prisma.$transaction(operations);

    return {
        answerAttempt,
        player: updatedPlayer,
        pointsAwarded,
    };
};

/**
 * Start a game session
 */
const startSession = async (id) => {
    return prisma.gameSession.update({
        where: { id },
        data: { status: 'IN_PROGRESS' },
    });
};

/**
 * Skip a question
 */
const skipQuestion = async (sessionId, questionId) => {
    const session = await prisma.gameSession.findUnique({
        where: { id: sessionId },
        select: { id: true, gameId: true, status: true },
    });

    assertSessionActive(session);

    const question = await prisma.question.findUnique({
        where: { id: questionId },
        include: { category: { select: { gameId: true } } },
    });

    ensureQuestionInSessionGame(question, session);

    const existing = await prisma.sessionQuestion.findUnique({
        where: {
            sessionId_questionId: {
                sessionId,
                questionId,
            },
        },
    });

    if (existing?.status === 'ANSWERED') {
        throw createBadRequestError('Question has already been answered');
    }

    return prisma.sessionQuestion.upsert({
        where: {
            sessionId_questionId: {
                sessionId,
                questionId,
            },
        },
        update: { status: 'SKIPPED' },
        create: {
            sessionId,
            questionId,
            status: 'SKIPPED',
        },
    });
};

/**
 * Remove a player from the session (soft delete)
 */
const removePlayer = async (playerId) => {
    return prisma.player.update({
        where: { id: playerId },
        data: { isActive: false },
    });
};

/**
 * Manually adjust a player's score
 */
const adjustScore = async (sessionId, playerId, adjustment) => {
    return prisma.player.update({
        where: { id: playerId },
        data: {
            score: {
                increment: adjustment,
            },
        },
    });
};

/**
 * End the game session
 */
const endSession = async (id) => {
    return prisma.gameSession.update({
        where: { id },
        data: {
            status: 'COMPLETED',
            endedAt: new Date(),
        },
        include: {
            players: {
                orderBy: { score: 'desc' },
            },
        },
    });
};

/**
 * Get session by ID with full state
 */
const getSessionById = async (id) => {
    const session = await prisma.gameSession.findUnique({
        where: { id },
        include: {
            game: {
                include: {
                    categories: {
                        orderBy: { displayOrder: 'asc' },
                        include: {
                            questions: {
                                orderBy: { pointValue: 'asc' },
                            },
                        },
                    },
                },
            },
            players: {
                orderBy: { displayOrder: 'asc' },
                include: {
                    answerAttempts: true,
                },
            },
            rounds: true,
            sessionQuestions: true,
        },
    });

    if (!session) {
        return null;
    }

    const answeredQuestionIds = session.sessionQuestions.map((q) => q.questionId);
    return {
        ...session,
        answeredQuestionIds,
    };
};

module.exports = {
    createSession,
    addPlayer,
    selectQuestion,
    submitAnswer,
    startSession,
    skipQuestion,
    removePlayer,
    adjustScore,
    endSession,
    getSessionById,
};
