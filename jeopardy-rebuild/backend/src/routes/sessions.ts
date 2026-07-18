import { Router, Response, NextFunction } from 'express';
import { sessionService } from '../services/sessionService';
import { validate } from '../middleware/validate';
import {
  createSessionValidation,
  addPlayerValidation,
  submitAnswerValidation,
  idParamValidation,
} from '../utils/validations';
import { AuthenticatedRequest, ApiResponse } from '../types';

const router = Router();

/**
 * POST /api/sessions
 * Create a new game session
 */
router.post(
  '/',
  validate(createSessionValidation),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const session = await sessionService.createSession(req.body.gameId);
      res.status(201).json({ success: true, data: session });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/sessions/:id
 * Get session by ID
 */
router.get(
  '/:id',
  validate(idParamValidation),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const session = await sessionService.getSessionById(parseInt(req.params.id));
      res.json({ success: true, data: session });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/sessions/:id/players
 * Add player to session
 */
router.post(
  '/:id/players',
  validate([...idParamValidation, ...addPlayerValidation]),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const player = await sessionService.addPlayer(parseInt(req.params.id), req.body);
      res.status(201).json({ success: true, data: player });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/sessions/:id/players/:playerId
 * Remove player from session
 */
router.delete(
  '/:id/players/:playerId',
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      await sessionService.removePlayer(
        parseInt(req.params.id),
        parseInt(req.params.playerId)
      );
      res.json({ success: true, message: 'Player removed' });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/sessions/:id/start
 * Start the game session
 */
router.post(
  '/:id/start',
  validate(idParamValidation),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const session = await sessionService.startSession(parseInt(req.params.id));
      res.json({ success: true, data: session });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/sessions/:id/answer
 * Submit an answer
 */
router.post(
  '/:id/answer',
  validate([...idParamValidation, ...submitAnswerValidation]),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const result = await sessionService.submitAnswer(parseInt(req.params.id), req.body);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/sessions/:id/skip/:questionId
 * Skip a question
 */
router.post(
  '/:id/skip/:questionId',
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const result = await sessionService.skipQuestion(
        parseInt(req.params.id),
        parseInt(req.params.questionId)
      );
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/sessions/:id/end
 * End the game session
 */
router.post(
  '/:id/end',
  validate(idParamValidation),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const session = await sessionService.endSession(parseInt(req.params.id));
      res.json({ success: true, data: session });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/sessions/:id/stats
 * Get session statistics
 */
router.get(
  '/:id/stats',
  validate(idParamValidation),
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const stats = await sessionService.getSessionStats(parseInt(req.params.id));
      res.json({ success: true, data: stats });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
