// Explained copy of: backend/src/routes/friendRoutes.js
// This file adds beginner-friendly comments above each line.

/**
 * Friend Routes
 * API endpoints for friends and requests
 */

// Line 6: Load a dependency using CommonJS require.
const express = require('express');
// Line 7: Define a variable or constant for later use.
const router = express.Router();
// Line 8: Load a dependency using CommonJS require.
const friendController = require('../controllers/friendController');
// Line 9: Load a dependency using CommonJS require.
const { requireUser } = require('../middleware/requireUser');

// Line 11: Define an API route on the Express router.
router.use(requireUser);

// GET /api/friends - List friends
// Line 14: Define an API route on the Express router.
router.get('/', friendController.getFriends);

// GET /api/friends/requests - Friend requests
// Line 17: Define an API route on the Express router.
router.get('/requests', friendController.getRequests);

// POST /api/friends/request/:userId - Send request
// Line 20: Define an API route on the Express router.
router.post('/request/:userId', friendController.sendRequest);

// POST /api/friends/accept/:requestId - Accept request
// Line 23: Define an API route on the Express router.
router.post('/accept/:requestId', friendController.acceptRequest);

// POST /api/friends/decline/:requestId - Decline request
// Line 26: Define an API route on the Express router.
router.post('/decline/:requestId', friendController.declineRequest);

// DELETE /api/friends/:friendId - Remove friend
// Line 29: Define an API route on the Express router.
router.delete('/:friendId', friendController.removeFriend);

// Line 31: Export functions or values for other files to import.
module.exports = router;
