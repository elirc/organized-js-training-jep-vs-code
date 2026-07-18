// Explained copy of: frontend/src/api/friendApi.js
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import api from './client';

/**
 * Friend API Functions
 */

// Line 7: Export a value for use in other modules.
export const friendApi = {
    // Get all friends
// Line 9: This line performs part of the file's logic.
    getFriends: () => api.get('/friends'),

    // Get friend requests
// Line 12: This line performs part of the file's logic.
    getRequests: () => api.get('/friends/requests'),

    // Send friend request
// Line 15: This line performs part of the file's logic.
    sendRequest: (userId) => api.post(`/friends/request/${userId}`),

    // Accept friend request
// Line 18: This line performs part of the file's logic.
    acceptRequest: (requestId) => api.post(`/friends/accept/${requestId}`),

    // Decline friend request
// Line 21: This line performs part of the file's logic.
    declineRequest: (requestId) => api.post(`/friends/decline/${requestId}`),

    // Remove friend
// Line 24: This line performs part of the file's logic.
    removeFriend: (friendId) => api.delete(`/friends/${friendId}`),
// Line 25: This line performs part of the file's logic.
};

