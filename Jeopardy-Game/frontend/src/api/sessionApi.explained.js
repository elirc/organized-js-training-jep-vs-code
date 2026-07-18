// Explained copy of: frontend/src/api/sessionApi.js
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import api from './client';

/**
 * Session API Functions
 * Game session and gameplay operations
 */

// Line 8: Export a value for use in other modules.
export const sessionApi = {
    // Create new session
// Line 10: This line performs part of the file's logic.
    create: (gameId) => api.post('/sessions', { gameId }),

    // Get session by ID
// Line 13: This line performs part of the file's logic.
    getById: (id) => api.get(`/sessions/${id}`),

    // Add player to session
// Line 16: This line performs part of the file's logic.
    addPlayer: (sessionId, data) => api.post(`/sessions/${sessionId}/players`, data),

    // Remove player from session
// Line 19: This line performs part of the file's logic.
    removePlayer: (sessionId, playerId) =>
// Line 20: This line performs part of the file's logic.
        api.delete(`/sessions/${sessionId}/players/${playerId}`),

    // Start the game
// Line 23: This line performs part of the file's logic.
    start: (sessionId) => api.put(`/sessions/${sessionId}/start`),

    // Submit answer
// Line 26: This line performs part of the file's logic.
    submitAnswer: (sessionId, data) =>
// Line 27: This line performs part of the file's logic.
        api.post(`/sessions/${sessionId}/answer`, data),

    // Skip question
// Line 30: This line performs part of the file's logic.
    skipQuestion: (sessionId, questionId) =>
// Line 31: This line performs part of the file's logic.
        api.post(`/sessions/${sessionId}/skip`, { questionId }),

    // Adjust player score
// Line 34: This line performs part of the file's logic.
    adjustScore: (sessionId, playerId, adjustment) =>
// Line 35: This line performs part of the file's logic.
        api.put(`/sessions/${sessionId}/score`, { playerId, adjustment }),

    // End session
// Line 38: This line performs part of the file's logic.
    end: (sessionId) => api.put(`/sessions/${sessionId}/end`),
// Line 39: This line performs part of the file's logic.
};

// Line 41: Export a value for use in other modules.
export const playerApi = {
    // Update player
// Line 43: This line performs part of the file's logic.
    update: (id, data) => api.put(`/players/${id}`, data),

    // Remove player
// Line 46: This line performs part of the file's logic.
    remove: (sessionId, id) => api.delete(`/sessions/${sessionId}/players/${id}`),
// Line 47: This line performs part of the file's logic.
};
