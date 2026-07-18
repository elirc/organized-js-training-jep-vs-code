import api from './client';

/**
 * Admin API Functions
 */

export const adminApi = {
    updatePublicAccess: (userId, canPublishPublic) =>
        api.put(`/admin/users/${userId}/public-access`, { canPublishPublic }),
};
