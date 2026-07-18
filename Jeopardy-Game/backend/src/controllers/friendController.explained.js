// Explained copy of: backend/src/controllers/friendController.js
// This file adds beginner-friendly comments above each line.

/**
 * Friend Controller
 * Handles friend relationships and requests
 */

// Line 6: Load a dependency using CommonJS require.
const friendService = require('../services/friendService');

// Line 8: Define a variable or constant for later use.
const getFriends = async (req, res, next) => {
// Line 9: This line performs part of the file's logic.
    try {
// Line 10: Define a variable or constant for later use.
        const friendships = await friendService.getFriends(req.user.id);
// Line 11: Define a variable or constant for later use.
        const friends = friendships.map((friendship) => friendship.friend);
// Line 12: Send a response back to the client.
        res.json({ success: true, data: friends });
// Line 13: This line performs part of the file's logic.
    } catch (error) {
// Line 14: This line performs part of the file's logic.
        next(error);
// Line 15: This line performs part of the file's logic.
    }
// Line 16: This line performs part of the file's logic.
};

// Line 18: Define a variable or constant for later use.
const getRequests = async (req, res, next) => {
// Line 19: This line performs part of the file's logic.
    try {
// Line 20: Define a variable or constant for later use.
        const requests = await friendService.getRequests(req.user.id);
// Line 21: Send a response back to the client.
        res.json({ success: true, data: requests });
// Line 22: This line performs part of the file's logic.
    } catch (error) {
// Line 23: This line performs part of the file's logic.
        next(error);
// Line 24: This line performs part of the file's logic.
    }
// Line 25: This line performs part of the file's logic.
};

// Line 27: Define a variable or constant for later use.
const sendRequest = async (req, res, next) => {
// Line 28: This line performs part of the file's logic.
    try {
// Line 29: Define a variable or constant for later use.
        const { userId } = req.params;
// Line 30: Define a variable or constant for later use.
        const request = await friendService.sendRequest(req.user.id, parseInt(userId));
// Line 31: Send a response back to the client.
        res.status(201).json({ success: true, data: request });
// Line 32: This line performs part of the file's logic.
    } catch (error) {
// Line 33: This line performs part of the file's logic.
        next(error);
// Line 34: This line performs part of the file's logic.
    }
// Line 35: This line performs part of the file's logic.
};

// Line 37: Define a variable or constant for later use.
const acceptRequest = async (req, res, next) => {
// Line 38: This line performs part of the file's logic.
    try {
// Line 39: Define a variable or constant for later use.
        const { requestId } = req.params;
// Line 40: Read data from the incoming request.
        await friendService.acceptRequest(parseInt(requestId), req.user.id);
// Line 41: Send a response back to the client.
        res.json({ success: true, message: 'Friend request accepted' });
// Line 42: This line performs part of the file's logic.
    } catch (error) {
// Line 43: This line performs part of the file's logic.
        next(error);
// Line 44: This line performs part of the file's logic.
    }
// Line 45: This line performs part of the file's logic.
};

// Line 47: Define a variable or constant for later use.
const declineRequest = async (req, res, next) => {
// Line 48: This line performs part of the file's logic.
    try {
// Line 49: Define a variable or constant for later use.
        const { requestId } = req.params;
// Line 50: Read data from the incoming request.
        await friendService.declineRequest(parseInt(requestId), req.user.id);
// Line 51: Send a response back to the client.
        res.json({ success: true, message: 'Friend request declined' });
// Line 52: This line performs part of the file's logic.
    } catch (error) {
// Line 53: This line performs part of the file's logic.
        next(error);
// Line 54: This line performs part of the file's logic.
    }
// Line 55: This line performs part of the file's logic.
};

// Line 57: Define a variable or constant for later use.
const removeFriend = async (req, res, next) => {
// Line 58: This line performs part of the file's logic.
    try {
// Line 59: Define a variable or constant for later use.
        const { friendId } = req.params;
// Line 60: Read data from the incoming request.
        await friendService.removeFriend(req.user.id, parseInt(friendId));
// Line 61: Send a response back to the client.
        res.json({ success: true, message: 'Friend removed' });
// Line 62: This line performs part of the file's logic.
    } catch (error) {
// Line 63: This line performs part of the file's logic.
        next(error);
// Line 64: This line performs part of the file's logic.
    }
// Line 65: This line performs part of the file's logic.
};

// Line 67: Export functions or values for other files to import.
module.exports = {
// Line 68: This line performs part of the file's logic.
    getFriends,
// Line 69: This line performs part of the file's logic.
    getRequests,
// Line 70: This line performs part of the file's logic.
    sendRequest,
// Line 71: This line performs part of the file's logic.
    acceptRequest,
// Line 72: This line performs part of the file's logic.
    declineRequest,
// Line 73: This line performs part of the file's logic.
    removeFriend,
// Line 74: This line performs part of the file's logic.
};
