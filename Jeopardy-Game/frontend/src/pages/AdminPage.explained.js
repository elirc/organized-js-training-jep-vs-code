// Explained copy of: frontend/src/pages/AdminPage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState } from 'react';
// Line 2: Import a module or dependency used in this file.
import { adminApi, userApi } from '../api';
// Line 3: Import a module or dependency used in this file.
import './AdminPage.css';

/**
 * Admin Page
 * Manage public game whitelist
 */
// Line 9: Define a named function (often a React component or helper).
function AdminPage() {
// Line 10: Define a variable or constant for later use.
    const [adminKey, setAdminKey] = useState(localStorage.getItem('adminKey') || '');
// Line 11: Define a variable or constant for later use.
    const [searchQuery, setSearchQuery] = useState('');
// Line 12: Define a variable or constant for later use.
    const [searchResults, setSearchResults] = useState([]);
// Line 13: Define a variable or constant for later use.
    const [isSearching, setIsSearching] = useState(false);
// Line 14: Define a variable or constant for later use.
    const [error, setError] = useState(null);
// Line 15: Define a variable or constant for later use.
    const [successMessage, setSuccessMessage] = useState('');

// Line 17: Define a variable or constant for later use.
    const handleSaveKey = () => {
// Line 18: Start a conditional check to choose different logic.
        if (adminKey.trim()) {
// Line 19: This line performs part of the file's logic.
            localStorage.setItem('adminKey', adminKey.trim());
// Line 20: This line performs part of the file's logic.
        } else {
// Line 21: This line performs part of the file's logic.
            localStorage.removeItem('adminKey');
// Line 22: This line performs part of the file's logic.
        }
// Line 23: This line performs part of the file's logic.
        setSuccessMessage('Admin key updated.');
// Line 24: This line performs part of the file's logic.
        setTimeout(() => setSuccessMessage(''), 2000);
// Line 25: This line performs part of the file's logic.
    };

// Line 27: Define a variable or constant for later use.
    const searchUsers = async () => {
// Line 28: Start a conditional check to choose different logic.
        if (searchQuery.trim().length < 2) return;
// Line 29: This line performs part of the file's logic.
        try {
// Line 30: This line performs part of the file's logic.
            setIsSearching(true);
// Line 31: Define a variable or constant for later use.
            const response = await userApi.search(searchQuery.trim());
// Line 32: This line performs part of the file's logic.
            setSearchResults(response.data || []);
// Line 33: This line performs part of the file's logic.
        } catch (err) {
// Line 34: This line performs part of the file's logic.
            setError(err.message);
// Line 35: This line performs part of the file's logic.
        } finally {
// Line 36: This line performs part of the file's logic.
            setIsSearching(false);
// Line 37: This line performs part of the file's logic.
        }
// Line 38: This line performs part of the file's logic.
    };

// Line 40: Define a variable or constant for later use.
    const togglePublicAccess = async (userId, canPublishPublic) => {
// Line 41: This line performs part of the file's logic.
        try {
// Line 42: This line performs part of the file's logic.
            await adminApi.updatePublicAccess(userId, canPublishPublic);
// Line 43: This line performs part of the file's logic.
            setSearchResults((prev) =>
// Line 44: Loop over items to build a list of elements or data.
                prev.map((user) =>
// Line 45: This line performs part of the file's logic.
                    user.id === userId ? { ...user, canPublishPublic } : user
// Line 46: This line performs part of the file's logic.
                )
// Line 47: This line performs part of the file's logic.
            );
// Line 48: This line performs part of the file's logic.
        } catch (err) {
// Line 49: This line performs part of the file's logic.
            setError(err.message);
// Line 50: This line performs part of the file's logic.
        }
// Line 51: This line performs part of the file's logic.
    };

// Line 53: Return a value (often JSX or data) from this function.
    return (
// Line 54: Render a UI element in JSX.
        <div className="container">
// Line 55: Render a UI element in JSX.
            <div className="admin-page animate-fadeIn">
// Line 56: Render a UI element in JSX.
                <header className="page-header">
// Line 57: Render a UI element in JSX.
                    <h1 className="page-title">Admin Tools</h1>
// Line 58: Render a UI element in JSX.
                    <p className="page-subtitle">Manage public publishing access.</p>
// Line 59: Render a UI element in JSX.
                </header>

// Line 61: This line performs part of the file's logic.
                {error && (
// Line 62: Render a UI element in JSX.
                    <div className="error-banner">
// Line 63: This line performs part of the file's logic.
                        {error}
// Line 64: Render a UI element in JSX.
                        <button onClick={() => setError(null)}>Dismiss</button>
// Line 65: Render a UI element in JSX.
                    </div>
// Line 66: This line performs part of the file's logic.
                )}

// Line 68: This line performs part of the file's logic.
                {successMessage && (
// Line 69: Render a UI element in JSX.
                    <div className="success-banner">{successMessage}</div>
// Line 70: This line performs part of the file's logic.
                )}

// Line 72: Render a UI element in JSX.
                <section className="admin-section">
// Line 73: Render a UI element in JSX.
                    <h2>Admin Key</h2>
// Line 74: Render a UI element in JSX.
                    <div className="admin-key-row">
// Line 75: Render a UI element in JSX.
                        <input
// Line 76: This line performs part of the file's logic.
                            type="password"
// Line 77: This line performs part of the file's logic.
                            className="input"
// Line 78: This line performs part of the file's logic.
                            placeholder="Enter ADMIN_KEY"
// Line 79: This line performs part of the file's logic.
                            value={adminKey}
// Line 80: This line performs part of the file's logic.
                            onChange={(e) => setAdminKey(e.target.value)}
// Line 81: This line performs part of the file's logic.
                        />
// Line 82: Render a UI element in JSX.
                        <button className="btn btn-gold" onClick={handleSaveKey}>
// Line 83: This line performs part of the file's logic.
                            Save
// Line 84: Render a UI element in JSX.
                        </button>
// Line 85: Render a UI element in JSX.
                    </div>
// Line 86: Render a UI element in JSX.
                </section>

// Line 88: Render a UI element in JSX.
                <section className="admin-section">
// Line 89: Render a UI element in JSX.
                    <h2>Whitelist Users</h2>
// Line 90: Render a UI element in JSX.
                    <div className="admin-search-row">
// Line 91: Render a UI element in JSX.
                        <input
// Line 92: This line performs part of the file's logic.
                            type="text"
// Line 93: This line performs part of the file's logic.
                            className="input"
// Line 94: This line performs part of the file's logic.
                            placeholder="Search by username"
// Line 95: This line performs part of the file's logic.
                            value={searchQuery}
// Line 96: This line performs part of the file's logic.
                            onChange={(e) => setSearchQuery(e.target.value)}
// Line 97: This line performs part of the file's logic.
                        />
// Line 98: Render a UI element in JSX.
                        <button className="btn btn-outline" onClick={searchUsers}>
// Line 99: This line performs part of the file's logic.
                            {isSearching ? 'Searching...' : 'Search'}
// Line 100: Render a UI element in JSX.
                        </button>
// Line 101: Render a UI element in JSX.
                    </div>

// Line 103: This line performs part of the file's logic.
                    {searchResults.length > 0 && (
// Line 104: Render a UI element in JSX.
                        <div className="admin-results">
// Line 105: Loop over items to build a list of elements or data.
                            {searchResults.map((user) => (
// Line 106: Render a UI element in JSX.
                                <div key={user.id} className="admin-result-card">
// Line 107: Render a UI element in JSX.
                                    <div>
// Line 108: Render a UI element in JSX.
                                        <div className="admin-username">@{user.username}</div>
// Line 109: Render a UI element in JSX.
                                        <div className="admin-meta">User ID: {user.id}</div>
// Line 110: Render a UI element in JSX.
                                    </div>
// Line 111: Render a UI element in JSX.
                                    <button
// Line 112: This line performs part of the file's logic.
                                        className={`btn btn-sm ${user.canPublishPublic ? 'btn-outline' : 'btn-gold'}`}
// Line 113: This line performs part of the file's logic.
                                        onClick={() =>
// Line 114: This line performs part of the file's logic.
                                            togglePublicAccess(user.id, !user.canPublishPublic)
// Line 115: This line performs part of the file's logic.
                                        }
// Line 116: This line performs part of the file's logic.
                                    >
// Line 117: This line performs part of the file's logic.
                                        {user.canPublishPublic ? 'Revoke' : 'Grant'}
// Line 118: Render a UI element in JSX.
                                    </button>
// Line 119: Render a UI element in JSX.
                                </div>
// Line 120: This line performs part of the file's logic.
                            ))}
// Line 121: Render a UI element in JSX.
                        </div>
// Line 122: This line performs part of the file's logic.
                    )}
// Line 123: Render a UI element in JSX.
                </section>
// Line 124: Render a UI element in JSX.
            </div>
// Line 125: Render a UI element in JSX.
        </div>
// Line 126: This line performs part of the file's logic.
    );
// Line 127: This line performs part of the file's logic.
}

// Line 129: Export the main value so other files can import it.
export default AdminPage;
