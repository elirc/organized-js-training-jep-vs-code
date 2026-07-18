import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

export const friendService = {
  /**
   * Send friend request
   */
  async sendRequest(requesterId: number, addresseeEmail: string) {
    // Find addressee by email
    const addressee = await prisma.user.findUnique({
      where: { email: addresseeEmail },
    });

    if (!addressee) {
      throw new AppError('User not found', 404);
    }

    if (addressee.id === requesterId) {
      throw new AppError('Cannot send friend request to yourself', 400);
    }

    // Check if friendship already exists (in either direction)
    const existing = await prisma.friendship.findFirst({
      where: {
        OR: [
          { requesterId, addresseeId: addressee.id },
          { requesterId: addressee.id, addresseeId: requesterId },
        ],
      },
    });

    if (existing) {
      if (existing.status === 'ACCEPTED') {
        throw new AppError('Already friends', 400);
      }
      if (existing.status === 'PENDING') {
        throw new AppError('Friend request already pending', 400);
      }
      if (existing.status === 'REJECTED') {
        // Allow re-sending after rejection
        return prisma.friendship.update({
          where: { id: existing.id },
          data: {
            status: 'PENDING',
            requesterId,
            addresseeId: addressee.id,
          },
          include: {
            addressee: { select: { id: true, displayName: true, email: true } },
          },
        });
      }
    }

    return prisma.friendship.create({
      data: {
        requesterId,
        addresseeId: addressee.id,
      },
      include: {
        addressee: { select: { id: true, displayName: true, email: true } },
      },
    });
  },

  /**
   * Accept friend request
   */
  async acceptRequest(friendshipId: number, userId: number) {
    const friendship = await prisma.friendship.findUnique({
      where: { id: friendshipId },
    });

    if (!friendship) {
      throw new AppError('Friend request not found', 404);
    }

    if (friendship.addresseeId !== userId) {
      throw new AppError('Not authorized to accept this request', 403);
    }

    if (friendship.status !== 'PENDING') {
      throw new AppError('Request is not pending', 400);
    }

    return prisma.friendship.update({
      where: { id: friendshipId },
      data: { status: 'ACCEPTED' },
      include: {
        requester: { select: { id: true, displayName: true, email: true } },
      },
    });
  },

  /**
   * Reject friend request
   */
  async rejectRequest(friendshipId: number, userId: number) {
    const friendship = await prisma.friendship.findUnique({
      where: { id: friendshipId },
    });

    if (!friendship) {
      throw new AppError('Friend request not found', 404);
    }

    if (friendship.addresseeId !== userId) {
      throw new AppError('Not authorized to reject this request', 403);
    }

    if (friendship.status !== 'PENDING') {
      throw new AppError('Request is not pending', 400);
    }

    return prisma.friendship.update({
      where: { id: friendshipId },
      data: { status: 'REJECTED' },
    });
  },

  /**
   * Remove friend
   */
  async removeFriend(friendshipId: number, userId: number) {
    const friendship = await prisma.friendship.findUnique({
      where: { id: friendshipId },
    });

    if (!friendship) {
      throw new AppError('Friendship not found', 404);
    }

    // Either party can remove the friendship
    if (friendship.requesterId !== userId && friendship.addresseeId !== userId) {
      throw new AppError('Not authorized', 403);
    }

    return prisma.friendship.delete({
      where: { id: friendshipId },
    });
  },

  /**
   * Get user's friends
   */
  async getFriends(userId: number) {
    const friendships = await prisma.friendship.findMany({
      where: {
        status: 'ACCEPTED',
        OR: [
          { requesterId: userId },
          { addresseeId: userId },
        ],
      },
      include: {
        requester: { select: { id: true, displayName: true, email: true, avatarUrl: true } },
        addressee: { select: { id: true, displayName: true, email: true, avatarUrl: true } },
      },
    });

    // Return the other user in each friendship
    return friendships.map(f => ({
      friendshipId: f.id,
      friend: f.requesterId === userId ? f.addressee : f.requester,
      since: f.updatedAt,
    }));
  },

  /**
   * Get pending friend requests (received)
   */
  async getPendingRequests(userId: number) {
    return prisma.friendship.findMany({
      where: {
        addresseeId: userId,
        status: 'PENDING',
      },
      include: {
        requester: { select: { id: true, displayName: true, email: true, avatarUrl: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  /**
   * Get sent friend requests
   */
  async getSentRequests(userId: number) {
    return prisma.friendship.findMany({
      where: {
        requesterId: userId,
        status: 'PENDING',
      },
      include: {
        addressee: { select: { id: true, displayName: true, email: true, avatarUrl: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  /**
   * Check if two users are friends
   */
  async areFriends(userId1: number, userId2: number): Promise<boolean> {
    const friendship = await prisma.friendship.findFirst({
      where: {
        status: 'ACCEPTED',
        OR: [
          { requesterId: userId1, addresseeId: userId2 },
          { requesterId: userId2, addresseeId: userId1 },
        ],
      },
    });

    return Boolean(friendship);
  },

  /**
   * Ensure two users are friends (throws if not)
   */
  async ensureFriendship(userId1: number, userId2: number) {
    const areFriends = await this.areFriends(userId1, userId2);

    if (!areFriends) {
      throw new AppError('You must be friends to perform this action', 403);
    }
  },
};
