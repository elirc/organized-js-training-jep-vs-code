const prisma = require('../config/database');

const getFriends = async (userId) => {
    return prisma.friendship.findMany({
        where: { userId },
        include: { friend: true },
        orderBy: { createdAt: 'desc' },
    });
};

const getRequests = async (userId) => {
    const [received, sent] = await Promise.all([
        prisma.friendRequest.findMany({
            where: { receiverId: userId, status: 'PENDING' },
            include: { sender: true },
            orderBy: { createdAt: 'desc' },
        }),
        prisma.friendRequest.findMany({
            where: { senderId: userId, status: 'PENDING' },
            include: { receiver: true },
            orderBy: { createdAt: 'desc' },
        }),
    ]);

    return { received, sent };
};

const sendRequest = async (senderId, receiverId) => {
    if (senderId === receiverId) {
        const error = new Error('Cannot send friend request to yourself');
        error.statusCode = 400;
        throw error;
    }

    const receiver = await prisma.user.findUnique({ where: { id: receiverId } });
    if (!receiver) {
        const error = new Error('User not found');
        error.statusCode = 404;
        throw error;
    }

    const existingFriendship = await prisma.friendship.findUnique({
        where: { userId_friendId: { userId: senderId, friendId: receiverId } },
    });
    if (existingFriendship) {
        const error = new Error('Users are already friends');
        error.statusCode = 409;
        throw error;
    }

    return prisma.friendRequest.upsert({
        where: { senderId_receiverId: { senderId, receiverId } },
        update: { status: 'PENDING' },
        data: {
            senderId,
            receiverId,
        },
        include: {
            receiver: true,
        },
    });
};

const acceptRequest = async (requestId, userId) => {
    const request = await prisma.friendRequest.findUnique({
        where: { id: requestId },
    });
    if (!request || request.receiverId !== userId) {
        const error = new Error('Friend request not found');
        error.statusCode = 404;
        throw error;
    }

    return prisma.$transaction([
        prisma.friendRequest.update({
            where: { id: requestId },
            data: { status: 'ACCEPTED' },
        }),
        prisma.friendship.create({
            data: { userId: request.senderId, friendId: request.receiverId },
        }),
        prisma.friendship.create({
            data: { userId: request.receiverId, friendId: request.senderId },
        }),
    ]);
};

const declineRequest = async (requestId, userId) => {
    const request = await prisma.friendRequest.findUnique({
        where: { id: requestId },
    });
    if (!request || request.receiverId !== userId) {
        const error = new Error('Friend request not found');
        error.statusCode = 404;
        throw error;
    }

    return prisma.friendRequest.update({
        where: { id: requestId },
        data: { status: 'DECLINED' },
    });
};

const removeFriend = async (userId, friendId) => {
    return prisma.$transaction([
        prisma.friendship.deleteMany({
            where: { userId, friendId },
        }),
        prisma.friendship.deleteMany({
            where: { userId: friendId, friendId: userId },
        }),
    ]);
};

const ensureFriendship = async (userId, friendId) => {
    const friendship = await prisma.friendship.findUnique({
        where: { userId_friendId: { userId, friendId } },
    });
    if (!friendship) {
        const error = new Error('Users are not friends');
        error.statusCode = 403;
        throw error;
    }
};

module.exports = {
    getFriends,
    getRequests,
    sendRequest,
    acceptRequest,
    declineRequest,
    removeFriend,
    ensureFriendship,
};
