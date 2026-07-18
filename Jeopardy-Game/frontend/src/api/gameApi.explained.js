// Explained copy of: frontend/src/api/gameApi.js
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import api from './client';

/**
 * Game API Functions
 * CRUD operations for games, categories, and questions
 */

// Line 8: Export a value for use in other modules.
export const gameApi = {
    // Get all games (alias of my games for now)
// Line 10: This line performs part of the file's logic.
    getAll: () => api.get('/games'),

    // Get my games
// Line 13: This line performs part of the file's logic.
    getMyGames: () => api.get('/games'),

    // Get shared games
// Line 16: This line performs part of the file's logic.
    getSharedGames: () => api.get('/games/shared'),

    // Get public games
// Line 19: This line performs part of the file's logic.
    getPublicGames: () => api.get('/games/public'),

    // Get single game with categories and questions
// Line 22: This line performs part of the file's logic.
    getById: (id) => api.get(`/games/${id}`),

    // Create new game
// Line 25: This line performs part of the file's logic.
    create: (data) => api.post('/games', data),

    // Update game
// Line 28: This line performs part of the file's logic.
    update: (id, data) => api.put(`/games/${id}`, data),

    // Delete game
// Line 31: This line performs part of the file's logic.
    delete: (id) => api.delete(`/games/${id}`),

    // Update category name
// Line 34: This line performs part of the file's logic.
    updateCategory: (categoryId, data) =>
// Line 35: This line performs part of the file's logic.
        api.put(`/categories/${categoryId}`, data),

    // Add/update question
// Line 38: This line performs part of the file's logic.
    upsertQuestion: (categoryId, data) =>
// Line 39: This line performs part of the file's logic.
        api.post(`/categories/${categoryId}/questions`, data),

    // Delete question
// Line 42: This line performs part of the file's logic.
    deleteQuestion: (questionId) =>
// Line 43: This line performs part of the file's logic.
        api.delete(`/questions/${questionId}`),
// Line 44: This line performs part of the file's logic.
};

// Line 46: Export a value for use in other modules.
export const categoryApi = {
    // Update category
// Line 48: This line performs part of the file's logic.
    update: (categoryId, data) =>
// Line 49: This line performs part of the file's logic.
        api.put(`/categories/${categoryId}`, data),
// Line 50: This line performs part of the file's logic.
};

// Line 52: Export a value for use in other modules.
export const questionApi = {
    // Get question by ID
// Line 54: This line performs part of the file's logic.
    getById: (id) => api.get(`/questions/${id}`),

    // Delete question
// Line 57: This line performs part of the file's logic.
    delete: (id) => api.delete(`/questions/${id}`),
// Line 58: This line performs part of the file's logic.
};
