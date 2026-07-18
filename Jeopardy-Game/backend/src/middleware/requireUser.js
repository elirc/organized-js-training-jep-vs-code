const prisma = require('../config/database');

const parseUserId = (req) => {
    const raw = req.header('x-user-id');
    const id = raw ? parseInt(raw, 10) : NaN;
    return Number.isNaN(id) ? null : id;
};

const requireUser = async (req, res, next) => {
    const userId = parseUserId(req);
    if (!userId) {
        return res.status(401).json({
            success: false,
            error: 'Missing or invalid X-User-Id header',
        });
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
        return res.status(401).json({
            success: false,
            error: 'User not found',
        });
    }

    req.user = user;
    next();
};

const optionalUser = async (req, res, next) => {
    const userId = parseUserId(req);
    if (!userId) {
        return next();
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (user) {
        req.user = user;
    }
    next();
};

module.exports = {
    requireUser,
    optionalUser,
};
