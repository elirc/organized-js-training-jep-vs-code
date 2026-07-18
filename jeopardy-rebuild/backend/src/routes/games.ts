import { Router, Response, NextFunction } from 'express';
import { gameService } from '../services/gameService';
import { requireUser, optionalUser } from '../middleware/auth';
import { validate } from '../middleware/validate';
import {
  createGameValidation,
  categoryValidation,
  questionValidation,
  shareGameValidation,
  idParamValidation,
} from '../utils/validations';
import { AuthenticatedRequest, ApiResponse } from '../types';

const router = Router();

/**
 * GET /api/games
 * Get current user's games
 */
router.get(
  '/',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const games = await gameService.getUserGames(req.user!.id);
      res.json({ success: true, data: games });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/games/shared
 * Get games shared with current user
 */
router.get(
  '/shared',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const games = await gameService.getSharedGames(req.user!.id);
      res.json({ success: true, data: games });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/games/public
 * Get public games
 */
router.get(
  '/public',
  async (_req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const games = await gameService.getPublicGames();
      res.json({ success: true, data: games });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/games/:id
 * Get game by ID
 */
router.get(
  '/:id',
  optionalUser,
  validate(idParamValidation),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const game = await gameService.getGameById(
        parseInt(req.params.id),
        req.user?.id
      );
      res.json({ success: true, data: game });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/games
 * Create a new game
 */
router.post(
  '/',
  requireUser,
  validate(createGameValidation),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const game = await gameService.createGame(req.user!.id, req.body);
      res.status(201).json({ success: true, data: game });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * PUT /api/games/:id
 * Update a game
 */
router.put(
  '/:id',
  requireUser,
  validate(idParamValidation),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const game = await gameService.updateGame(
        parseInt(req.params.id),
        req.user!.id,
        req.body
      );
      res.json({ success: true, data: game });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/games/:id
 * Delete a game (soft delete)
 */
router.delete(
  '/:id',
  requireUser,
  validate(idParamValidation),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      await gameService.deleteGame(parseInt(req.params.id), req.user!.id);
      res.json({ success: true, message: 'Game deleted' });
    } catch (error) {
      next(error);
    }
  }
);

// === Category Routes ===

/**
 * POST /api/games/:id/categories
 * Add category to game
 */
router.post(
  '/:id/categories',
  requireUser,
  validate([...idParamValidation, ...categoryValidation]),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const category = await gameService.addCategory(
        parseInt(req.params.id),
        req.user!.id,
        req.body
      );
      res.status(201).json({ success: true, data: category });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * PUT /api/games/:gameId/categories/:categoryId
 * Update category
 */
router.put(
  '/:gameId/categories/:categoryId',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const category = await gameService.updateCategory(
        parseInt(req.params.categoryId),
        req.user!.id,
        req.body
      );
      res.json({ success: true, data: category });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/games/:gameId/categories/:categoryId
 * Delete category
 */
router.delete(
  '/:gameId/categories/:categoryId',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      await gameService.deleteCategory(parseInt(req.params.categoryId), req.user!.id);
      res.json({ success: true, message: 'Category deleted' });
    } catch (error) {
      next(error);
    }
  }
);

// === Question Routes ===

/**
 * POST /api/games/:gameId/categories/:categoryId/questions
 * Add question to category
 */
router.post(
  '/:gameId/categories/:categoryId/questions',
  requireUser,
  validate(questionValidation),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const question = await gameService.addQuestion(
        parseInt(req.params.categoryId),
        req.user!.id,
        req.body
      );
      res.status(201).json({ success: true, data: question });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * PUT /api/games/:gameId/categories/:categoryId/questions/:questionId
 * Update question
 */
router.put(
  '/:gameId/categories/:categoryId/questions/:questionId',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const question = await gameService.updateQuestion(
        parseInt(req.params.questionId),
        req.user!.id,
        req.body
      );
      res.json({ success: true, data: question });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/games/:gameId/categories/:categoryId/questions/:questionId
 * Delete question
 */
router.delete(
  '/:gameId/categories/:categoryId/questions/:questionId',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      await gameService.deleteQuestion(parseInt(req.params.questionId), req.user!.id);
      res.json({ success: true, message: 'Question deleted' });
    } catch (error) {
      next(error);
    }
  }
);

// === Sharing Routes ===

/**
 * GET /api/games/:id/shares
 * Get game shares
 */
router.get(
  '/:id/shares',
  requireUser,
  validate(idParamValidation),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const shares = await gameService.getGameShares(
        parseInt(req.params.id),
        req.user!.id
      );
      res.json({ success: true, data: shares });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/games/:id/shares
 * Share game with user
 */
router.post(
  '/:id/shares',
  requireUser,
  validate([...idParamValidation, ...shareGameValidation]),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const share = await gameService.shareGame(
        parseInt(req.params.id),
        req.user!.id,
        req.body.userId,
        req.body.canEdit
      );
      res.status(201).json({ success: true, data: share });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/games/:gameId/shares/:shareId
 * Remove game share
 */
router.delete(
  '/:gameId/shares/:shareId',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      await gameService.removeShare(parseInt(req.params.shareId), req.user!.id);
      res.json({ success: true, message: 'Share removed' });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
