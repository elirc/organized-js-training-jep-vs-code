const requireAdmin = (req, res, next) => {
    const adminKey = req.header('x-admin-key');
    const expected = process.env.ADMIN_KEY;

    if (!expected) {
        return res.status(500).json({
            success: false,
            error: 'ADMIN_KEY is not configured on the server',
        });
    }

    if (!adminKey || adminKey !== expected) {
        return res.status(401).json({
            success: false,
            error: 'Invalid admin key',
        });
    }

    next();
};

module.exports = requireAdmin;
