// Explained copy of: backend/src/services/friendService.js
// This file adds beginner-friendly comments above each line.

// Line 1: Load a dependency using CommonJS require.
const prisma = require('../config/database');

// Line 3: Define a variable or constant for later use.
const getFriends = async (userId) => {
// Line 4: Return a value (often JSX or data) from this function.
    return prisma.friendship.findMany({
// Line 5: This line performs part of the file's logic.
        where: { userId },
// Line 6: This line performs part of the file's logic.
        include: { friend: true },
// Line 7: This line performs part of the file's logic.
        orderBy: { createdAt: 'desc' },
// Line 8: This line performs part of the file's logic.
    });
// Line 9: This line performs part of the file's logic.
};

// Line 11: Define a variable or constant for later use.
const getRequests = async (userId) => {
// Line 12: Define a variable or constant for later use.
    const [received, sent] = await Promise.all([
// Line 13: This line performs part of the file's logic.
        prisma.friendRequest.findMany({
// Line 14: This line performs part of the file's logic.
            where: { receiverId: userId, status: 'PENDING' },
// Line 15: This line performs part of the file's logic.
            include: { sender: true },
// Line 16: This line performs part of the file's logic.
            orderBy: { createdAt: 'desc' },
// Line 17: This line performs part of the file's logic.
        }),
// Line 18: This line performs part of the file's logic.
        prisma.friendRequest.findMany({
// Line 19: This line performs part of the file's logic.
            where: { senderId: userId, status: 'PENDING' },
// Line 20: This line performs part of the file's logic.
            include: { receiver: true },
// Line 21: This line performs part of the file's logic.
            orderBy: { createdAt: 'desc' },
// Line 22: This line performs part of the file's logic.
        }),
// Line 23: This line performs part of the file's logic.
    ]);

// Line 25: Return a value (often JSX or data) from this function.
    return { received, sent };
// Line 26: This line performs part of the file's logic.
};

// Line 28: Define a variable or constant for later use.
const sendRequest = async (senderId, receiverId) => {
// Line 29: Start a conditional check to choose different logic.
    if (senderId === receiverId) {
// Line 30: Define a variable or constant for later use.
        const error = new Error('Cannot send friend request to yourself');
// Line 31: This line performs part of the file's logic.
        error.statusCode = 400;
// Line 32: This line performs part of the file's logic.
        throw error;
// Line 33: This line performs part of the file's logic.
    }

// Line 35: Define a variable or constant for later use.
    const receiver = await prisma.user.findUnique({ where: { id: receiverId } });
// Line 36: Start a conditional check to choose different logic.
    if (!receiver) {
// Line 37: Define a variable or constant for later use.
        const error = new Error('User not found');
// Line 38: This line performs part of the file's logic.
        error.statusCode = 404;
// Line 39: This line performs part of the file's logic.
        throw error;
// Line 40: This line performs part of the file's logic.
    }

// Line 42: Define a variable or constant for later use.
    const existingFriendship = await prisma.friendship.findUnique({
// Line 43: This line performs part of the file's logic.
        where: { userId_friendId: { userId: senderId, friendId: receiverId } },
// Line 44: This line performs part of the file's logic.
    });
// Line 45: Start a conditional check to choose different logic.
    if (existingFriendship) {
// Line 46: Define a variable or constant for later use.
        const error = new Error('Users are already friends');
// Line 47: This line performs part of the file's logic.
        error.statusCode = 409;
// Line 48: This line performs part of the file's logic.
        throw error;
// Line 49: This line performs part of the file's logic.
    }

// Line 51: Return a value (often JSX or data) from this function.
    return prisma.friendRequest.upsert({
// Line 52: This line performs part of the file's logic.
        where: { senderId_receiverId: { senderId, receiverId } },
// Line 53: This line performs part of the file's logic.
        update: { status: 'PENDING' },
// Line 54: This line performs part of the file's logic.
        data: {
// Line 55: This line performs part of the file's logic.
            senderId,
// Line 56: This line performs part of the file's logic.
            receiverId,
// Line 57: This line performs part of the file's logic.
        },
// Line 58: This line performs part of the file's logic.
        include: {
// Line 59: This line performs part of the file's logic.
            receiver: true,
// Line 60: This line performs part of the file's logic.
        },
// Line 61: This line performs part of the file's logic.
    });
// Line 62: This line performs part of the file's logic.
};

// Line 64: Define a variable or constant for later use.
const acceptRequest = async (requestId, userId) => {
// Line 65: Define a variable or constant for later use.
    const request = await prisma.friendRequest.findUnique({
// Line 66: This line performs part of the file's logic.
        where: { id: requestId },
// Line 67: This line performs part of the file's logic.
    });
// Line 68: Start a conditional check to choose different logic.
    if (!request || request.receiverId !== userId) {
// Line 69: Define a variable or constant for later use.
        const error = new Error('Friend request not found');
// Line 70: This line performs part of the file's logic.
        error.statusCode = 404;
// Line 71: This line performs part of the file's logic.
        throw error;
// Line 72: This line performs part of the file's logic.
    }

// Line 74: Return a value (often JSX or data) from this function.
    return prisma.$transaction([
// Line 75: This line performs part of the file's logic.
        prisma.friendRequest.update({
// Line 76: This line performs part of the file's logic.
            where: { id: requestId },
// Line 77: This line performs part of the file's logic.
            data: { status: 'ACCEPTED' },
// Line 78: This line performs part of the file's logic.
        }),
// Line 79: This line performs part of the file's logic.
        prisma.friendship.create({
// Line 80: This line performs part of the file's logic.
            data: { userId: request.senderId, friendId: request.receiverId },
// Line 81: This line performs part of the file's logic.
        }),
// Line 82: This line performs part of the file's logic.
        prisma.friendship.create({
// Line 83: This line performs part of the file's logic.
            data: { userId: request.receiverId, friendId: request.senderId },
// Line 84: This line performs part of the file's logic.
        }),
// Line 85: This line performs part of the file's logic.
    ]);
// Line 86: This line performs part of the file's logic.
};

// Line 88: Define a variable or constant for later use.
const declineRequest = async (requestId, userId) => {
// Line 89: Define a variable or constant for later use.
    const request = await prisma.friendRequest.findUnique({
// Line 90: This line performs part of the file's logic.
        where: { id: requestId },
// Line 91: This line performs part of the file's logic.
    });
// Line 92: Start a conditional check to choose different logic.
    if (!request || request.receiverId !== userId) {
// Line 93: Define a variable or constant for later use.
        const error = new Error('Friend request not found');
// Line 94: This line performs part of the file's logic.
        error.statusCode = 404;
// Line 95: This line performs part of the file's logic.
        throw error;
// Line 96: This line performs part of the file's logic.
    }

// Line 98: Return a value (often JSX or data) from this function.
    return prisma.friendRequest.update({
// Line 99: This line performs part of the file's logic.
        where: { id: requestId },
// Line 100: This line performs part of the file's logic.
        data: { status: 'DECLINED' },
// Line 101: This line performs part of the file's logic.
    });
// Line 102: This line performs part of the file's logic.
};

// Line 104: Define a variable or constant for later use.
const removeFriend = async (userId, friendId) => {
// Line 105: Return a value (often JSX or data) from this function.
    return prisma.$transaction([
// Line 106: This line performs part of the file's logic.
        prisma.friendship.deleteMany({
// Line 107: This line performs part of the file's logic.
            where: { userId, friendId },
// Line 108: This line performs part of the file's logic.
        }),
// Line 109: This line performs part of the file's logic.
        prisma.friendship.deleteMany({
// Line 110: This line performs part of the file's logic.
            where: { userId: friendId, friendId: userId },
// Line 111: This line performs part of the file's logic.
        }),
// Line 112: This line performs part of the file's logic.
    ]);
// Line 113: This line performs part of the file's logic.
};

// Line 115: Define a variable or constant for later use.
const ensureFriendship = async (userId, friendId) => {
// Line 116: Define a variable or constant for later use.
    const friendship = await prisma.friendship.findUnique({
// Line 117: This line performs part of the file's logic.
        where: { userId_friendId: { userId, friendId } },
// Line 118: This line performs part of the file's logic.
    });
// Line 119: Start a conditional check to choose different logic.
    if (!friendship) {
// Line 120: Define a variable or constant for later use.
        const error = new Error('Users are not friends');
// Line 121: This line performs part of the file's logic.
        error.statusCode = 403;
// Line 122: This line performs part of the file's logic.
        throw error;
// Line 123: This line performs part of the file's logic.
    }
// Line 124: This line performs part of the file's logic.
};

// Line 126: Export functions or values for other files to import.
module.exports = {
// Line 127: This line performs part of the file's logic.
    getFriends,
// Line 128: This line performs part of the file's logic.
    getRequests,
// Line 129: This line performs part of the file's logic.
    sendRequest,
// Line 130: This line performs part of the file's logic.
    acceptRequest,
// Line 131: This line performs part of the file's logic.
    declineRequest,
// Line 132: This line performs part of the file's logic.
    removeFriend,
// Line 133: This line performs part of the file's logic.
    ensureFriendship,
// Line 134: This line performs part of the file's logic.
};
