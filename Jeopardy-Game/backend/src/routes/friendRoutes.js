/**
 * Friend Routes
 * API endpoints for friends and requests
 */

const express = require('express');
const router = express.Router();
const friendController = require('../controllers/friendController');
const { requireUser } = require('../middleware/requireUser');

router.use(requireUser);

// GET /api/friends - List friends
router.get('/', friendController.getFriends);

// GET /api/friends/requests - Friend requests
router.get('/requests', friendController.getRequests);

// POST /api/friends/request/:userId - Send request
router.post('/request/:userId', friendController.sendRequest);

// POST /api/friends/accept/:requestId - Accept request
router.post('/accept/:requestId', friendController.acceptRequest);

// POST /api/friends/decline/:requestId - Decline request
router.post('/decline/:requestId', friendController.declineRequest);

// DELETE /api/friends/:friendId - Remove friend
router.delete('/:friendId', friendController.removeFriend);

module.exports = router;
