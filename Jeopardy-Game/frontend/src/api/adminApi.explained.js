// Explained copy of: frontend/src/api/adminApi.js
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import api from './client';

/**
 * Admin API Functions
 */

// Line 7: Export a value for use in other modules.
export const adminApi = {
// Line 8: This line performs part of the file's logic.
    updatePublicAccess: (userId, canPublishPublic) =>
// Line 9: This line performs part of the file's logic.
        api.put(`/admin/users/${userId}/public-access`, { canPublishPublic }),
// Line 10: This line performs part of the file's logic.
};
