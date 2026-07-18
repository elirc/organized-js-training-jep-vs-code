// Explained copy of: frontend/src/api/shareApi.js
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import api from './client';

/**
 * Share API Functions
 */

// Line 7: Export a value for use in other modules.
export const shareApi = {
    // Get shares for a game
// Line 9: This line performs part of the file's logic.
    getShares: (gameId) => api.get(`/games/${gameId}/shares`),

    // Share game with user
// Line 12: This line performs part of the file's logic.
    shareGame: (gameId, userId, canEdit = false) =>
// Line 13: This line performs part of the file's logic.
        api.post(`/games/${gameId}/shares`, { userId, canEdit }),

    // Update share permissions
// Line 16: This line performs part of the file's logic.
    updateShare: (gameId, shareId, canEdit) =>
// Line 17: This line performs part of the file's logic.
        api.put(`/games/${gameId}/shares/${shareId}`, { canEdit }),
// Line 18: This line performs part of the file's logic.
};

