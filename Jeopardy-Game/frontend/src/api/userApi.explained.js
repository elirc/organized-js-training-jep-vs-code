// Explained copy of: frontend/src/api/userApi.js
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import api from './client';

/**
 * User API Functions
 */

// Line 7: Export a value for use in other modules.
export const userApi = {
    // Create user profile
// Line 9: This line performs part of the file's logic.
    create: (data) => api.post('/users', data),

    // Search users
// Line 12: This line performs part of the file's logic.
    search: (query) => api.get(`/users/search?q=${encodeURIComponent(query)}`),

    // Get user by ID
// Line 15: This line performs part of the file's logic.
    getById: (id) => api.get(`/users/${id}`),
// Line 16: This line performs part of the file's logic.
};

