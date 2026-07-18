// Explained copy of: frontend/src/api/client.js
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import axios from 'axios';

/**
 * API Client
 * Configured Axios instance for backend communication
 */

// Line 8: Define a variable or constant for later use.
const api = axios.create({
// Line 9: This line performs part of the file's logic.
    baseURL: '/api',
// Line 10: This line performs part of the file's logic.
    headers: {
// Line 11: This line performs part of the file's logic.
        'Content-Type': 'application/json',
// Line 12: This line performs part of the file's logic.
    },
// Line 13: This line performs part of the file's logic.
    timeout: 10000,
// Line 14: This line performs part of the file's logic.
});

// Request interceptor - add user and admin context
// Line 17: This line performs part of the file's logic.
api.interceptors.request.use(
// Line 18: This line performs part of the file's logic.
    (config) => {
// Line 19: Define a variable or constant for later use.
        const userId = localStorage.getItem('userId');
// Line 20: Start a conditional check to choose different logic.
        if (userId) {
// Line 21: This line performs part of the file's logic.
            config.headers['X-User-Id'] = userId;
// Line 22: This line performs part of the file's logic.
        }
// Line 23: Define a variable or constant for later use.
        const adminKey = localStorage.getItem('adminKey');
// Line 24: Start a conditional check to choose different logic.
        if (adminKey) {
// Line 25: This line performs part of the file's logic.
            config.headers['X-Admin-Key'] = adminKey;
// Line 26: This line performs part of the file's logic.
        }
// Line 27: Return a value (often JSX or data) from this function.
        return config;
// Line 28: This line performs part of the file's logic.
    },
// Line 29: This line performs part of the file's logic.
    (error) => Promise.reject(error)
// Line 30: This line performs part of the file's logic.
);

// Response interceptor for error handling
// Line 33: This line performs part of the file's logic.
api.interceptors.response.use(
// Line 34: This line performs part of the file's logic.
    (response) => response,
// Line 35: This line performs part of the file's logic.
    (error) => {
// Line 36: Define a variable or constant for later use.
        const message = error.response?.data?.error || error.message || 'An error occurred';
        
// Line 38: This line performs part of the file's logic.
        console.error('API Error:', message);
// Line 39: Return a value (often JSX or data) from this function.
        return Promise.reject(new Error(message));
// Line 40: This line performs part of the file's logic.
    }
// Line 41: This line performs part of the file's logic.
);

// Line 43: Export the main value so other files can import it.
export default api;
