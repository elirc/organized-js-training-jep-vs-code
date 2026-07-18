import api from './client';

/**
 * User API Functions
 */

export const userApi = {
    // Create user profile
    create: (data) => api.post('/users', data),

    // Search users
    search: (query) => api.get(`/users/search?q=${encodeURIComponent(query)}`),

    // Get user by ID
    getById: (id) => api.get(`/users/${id}`),
};

