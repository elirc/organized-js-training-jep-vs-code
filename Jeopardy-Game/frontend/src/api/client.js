import axios from 'axios';

/**
 * API Client
 * Configured Axios instance for backend communication
 */

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

// Request interceptor - add user and admin context
api.interceptors.request.use(
    (config) => {
        const userId = localStorage.getItem('userId');
        if (userId) {
            config.headers['X-User-Id'] = userId;
        }
        const adminKey = localStorage.getItem('adminKey');
        if (adminKey) {
            config.headers['X-Admin-Key'] = adminKey;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const message = error.response?.data?.error || error.message || 'An error occurred';

        console.error('API Error:', message);
        return Promise.reject(new Error(message));
    }
);

export default api;
