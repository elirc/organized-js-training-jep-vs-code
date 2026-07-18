import { useState } from 'react';
import { adminApi, userApi } from '../api';
import './AdminPage.css';

/**
 * Admin Page
 * Manage public game whitelist
 */
function AdminPage() {
    const [adminKey, setAdminKey] = useState(localStorage.getItem('adminKey') || '');
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');

    const handleSaveKey = () => {
        if (adminKey.trim()) {
            localStorage.setItem('adminKey', adminKey.trim());
        } else {
            localStorage.removeItem('adminKey');
        }
        setSuccessMessage('Admin key updated.');
        setTimeout(() => setSuccessMessage(''), 2000);
    };

    const searchUsers = async () => {
        if (searchQuery.trim().length < 2) return;
        try {
            setIsSearching(true);
            const response = await userApi.search(searchQuery.trim());
            setSearchResults(response.data || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsSearching(false);
        }
    };

    const togglePublicAccess = async (userId, canPublishPublic) => {
        try {
            await adminApi.updatePublicAccess(userId, canPublishPublic);
            setSearchResults((prev) =>
                prev.map((user) =>
                    user.id === userId ? { ...user, canPublishPublic } : user
                )
            );
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="container">
            <div className="admin-page animate-fadeIn">
                <header className="page-header">
                    <h1 className="page-title">Admin Tools</h1>
                    <p className="page-subtitle">Manage public publishing access.</p>
                </header>

                {error && (
                    <div className="error-banner">
                        {error}
                        <button onClick={() => setError(null)}>Dismiss</button>
                    </div>
                )}

                {successMessage && (
                    <div className="success-banner">{successMessage}</div>
                )}

                <section className="admin-section">
                    <h2>Admin Key</h2>
                    <div className="admin-key-row">
                        <input
                            type="password"
                            className="input"
                            placeholder="Enter ADMIN_KEY"
                            value={adminKey}
                            onChange={(e) => setAdminKey(e.target.value)}
                        />
                        <button className="btn btn-gold" onClick={handleSaveKey}>
                            Save
                        </button>
                    </div>
                </section>

                <section className="admin-section">
                    <h2>Whitelist Users</h2>
                    <div className="admin-search-row">
                        <input
                            type="text"
                            className="input"
                            placeholder="Search by username"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button className="btn btn-outline" onClick={searchUsers}>
                            {isSearching ? 'Searching...' : 'Search'}
                        </button>
                    </div>

                    {searchResults.length > 0 && (
                        <div className="admin-results">
                            {searchResults.map((user) => (
                                <div key={user.id} className="admin-result-card">
                                    <div>
                                        <div className="admin-username">@{user.username}</div>
                                        <div className="admin-meta">User ID: {user.id}</div>
                                    </div>
                                    <button
                                        className={`btn btn-sm ${user.canPublishPublic ? 'btn-outline' : 'btn-gold'}`}
                                        onClick={() =>
                                            togglePublicAccess(user.id, !user.canPublishPublic)
                                        }
                                    >
                                        {user.canPublishPublic ? 'Revoke' : 'Grant'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}

export default AdminPage;
