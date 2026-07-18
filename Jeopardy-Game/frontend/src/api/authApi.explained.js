// Explained copy of: frontend/src/api/authApi.js
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import api from './client';

/**
 * Auth API Functions
 */

// Line 7: Export a value for use in other modules.
export const authApi = {
    // Register new user
// Line 9: This line performs part of the file's logic.
    register: (data) => api.post('/auth/register', data),

    // Login
// Line 12: This line performs part of the file's logic.
    login: (data) => api.post('/auth/login', data),

    // Google OAuth
// Line 15: This line performs part of the file's logic.
    googleAuth: (data) => api.post('/auth/google', data),

    // Forgot password
// Line 18: This line performs part of the file's logic.
    forgotPassword: (email) => api.post('/auth/forgot-password', { email }),

    // Reset password
// Line 21: This line performs part of the file's logic.
    resetPassword: (token, password) => api.post('/auth/reset-password', { token, password }),

    // Get current user
// Line 24: This line performs part of the file's logic.
    getMe: () => api.get('/auth/me'),
// Line 25: This line performs part of the file's logic.
};

