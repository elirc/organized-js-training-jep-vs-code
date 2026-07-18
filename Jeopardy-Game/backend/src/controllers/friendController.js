/**
 * Friend Controller
 * Handles friend relationships and requests
 */

const friendService = require('../services/friendService');

const getFriends = async (req, res, next) => {
    try {
        const friendships = await friendService.getFriends(req.user.id);
        const friends = friendships.map((friendship) => friendship.friend);
        res.json({ success: true, data: friends });
    } catch (error) {
        next(error);
    }
};

const getRequests = async (req, res, next) => {
    try {
        const requests = await friendService.getRequests(req.user.id);
        res.json({ success: true, data: requests });
    } catch (error) {
        next(error);
    }
};

const sendRequest = async (req, res, next) => {
    try {
        const { userId } = req.params;
        const request = await friendService.sendRequest(req.user.id, parseInt(userId));
        res.status(201).json({ success: true, data: request });
    } catch (error) {
        next(error);
    }
};

const acceptRequest = async (req, res, next) => {
    try {
        const { requestId } = req.params;
        await friendService.acceptRequest(parseInt(requestId), req.user.id);
        res.json({ success: true, message: 'Friend request accepted' });
    } catch (error) {
        next(error);
    }
};

const declineRequest = async (req, res, next) => {
    try {
        const { requestId } = req.params;
        await friendService.declineRequest(parseInt(requestId), req.user.id);
        res.json({ success: true, message: 'Friend request declined' });
    } catch (error) {
        next(error);
    }
};

const removeFriend = async (req, res, next) => {
    try {
        const { friendId } = req.params;
        await friendService.removeFriend(req.user.id, parseInt(friendId));
        res.json({ success: true, message: 'Friend removed' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getFriends,
    getRequests,
    sendRequest,
    acceptRequest,
    declineRequest,
    removeFriend,
};
