const prisma = require('../config/database');

const createUser = async (data) => {
    const { username, avatarUrl } = data;

    return prisma.user.create({
        data: {
            username,
            avatarUrl,
        },
    });
};

const getUserById = async (id) => {
    return prisma.user.findUnique({
        where: { id },
    });
};

const searchUsers = async (query, excludeUserId) => {
    return prisma.user.findMany({
        where: {
            username: {
                contains: query,
                mode: 'insensitive',
            },
            ...(excludeUserId ? { id: { not: excludeUserId } } : {}),
        },
        orderBy: { username: 'asc' },
        take: 20,
    });
};

const setPublicAccess = async (userId, canPublishPublic) => {
    return prisma.user.update({
        where: { id: userId },
        data: { canPublishPublic },
    });
};

module.exports = {
    createUser,
    getUserById,
    searchUsers,
    setPublicAccess,
};
