import { Router, Response, NextFunction } from 'express';
import prisma from '../config/database';
import { requireUser } from '../middleware/auth';
import { AuthenticatedRequest, ApiResponse } from '../types';

const router = Router();

/**
 * GET /api/users/search
 * Search users by email or display name
 */
router.get(
  '/search',
  requireUser,
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const { q } = req.query;

      if (!q || typeof q !== 'string' || q.length < 2) {
        res.status(400).json({
          success: false,
          error: 'Search query must be at least 2 characters',
        });
        return;
      }

      const users = await prisma.user.findMany({
        where: {
          AND: [
            { id: { not: req.user!.id } }, // Exclude self
            {
              OR: [
                { email: { contains: q, mode: 'insensitive' } },
                { displayName: { contains: q, mode: 'insensitive' } },
              ],
            },
          ],
        },
        select: {
          id: true,
          email: true,
          displayName: true,
          avatarUrl: true,
        },
        take: 10,
      });

      res.json({ success: true, data: users });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/users/:id
 * Get user by ID (public profile)
 */
router.get(
  '/:id',
  async (req: AuthenticatedRequest, res: Response<ApiResponse>, next: NextFunction) => {
    try {
      const user = await prisma.user.findUnique({
        where: { id: parseInt(req.params.id) },
        select: {
          id: true,
          displayName: true,
          avatarUrl: true,
          createdAt: true,
          _count: {
            select: {
              games: { where: { isPublic: true, isActive: true } },
            },
          },
        },
      });

      if (!user) {
        res.status(404).json({
          success: false,
          error: 'User not found',
        });
        return;
      }

      res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
