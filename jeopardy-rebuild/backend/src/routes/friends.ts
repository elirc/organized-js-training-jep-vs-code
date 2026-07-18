import { Router, Response, NextFunction } from 'express';
import { friendService } from '../services/friendService';
import { requireUser } from '../middleware/auth';
import { AuthenticatedRequest, ApiResponse } from '../types';

const router = Router();

/**
 * GET /api/friends
 * Get user's friends
 */
router.get(
  '/',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const friends = await friendService.getFriends(req.user!.id);
      res.json({ success: true, data: friends });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/friends/requests
 * Get pending friend requests (received)
 */
router.get(
  '/requests',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const requests = await friendService.getPendingRequests(req.user!.id);
      res.json({ success: true, data: requests });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/friends/sent
 * Get sent friend requests
 */
router.get(
  '/sent',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const requests = await friendService.getSentRequests(req.user!.id);
      res.json({ success: true, data: requests });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/friends/request
 * Send friend request
 */
router.post(
  '/request',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const { email } = req.body;

      if (!email) {
        res.status(400).json({
          success: false,
          error: 'Email is required',
        });
        return;
      }

      const request = await friendService.sendRequest(req.user!.id, email);
      res.status(201).json({ success: true, data: request });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/friends/:id/accept
 * Accept friend request
 */
router.post(
  '/:id/accept',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const friendship = await friendService.acceptRequest(
        parseInt(req.params.id),
        req.user!.id
      );
      res.json({ success: true, data: friendship });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/friends/:id/reject
 * Reject friend request
 */
router.post(
  '/:id/reject',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      await friendService.rejectRequest(parseInt(req.params.id), req.user!.id);
      res.json({ success: true, message: 'Request rejected' });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/friends/:id
 * Remove friend
 */
router.delete(
  '/:id',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      await friendService.removeFriend(parseInt(req.params.id), req.user!.id);
      res.json({ success: true, message: 'Friend removed' });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
