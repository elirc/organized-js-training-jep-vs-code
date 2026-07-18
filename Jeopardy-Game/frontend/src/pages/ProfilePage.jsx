import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { userApi } from '../api';
import { useUser } from '../context/UserContext';
import LoadingSpinner from '../components/common/LoadingSpinner';
import './ProfilePage.css';

/**
 * Profile Page
 * Create or switch a local profile
 */
function ProfilePage() {
    const { user, isLoading, error, createProfile, switchUser } = useUser();
    const location = useLocation();
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [localError, setLocalError] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchQuery.trim().length >= 2) {
                searchUsers(searchQuery.trim());
            } else {
                setSearchResults([]);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [searchQuery]);

    const searchUsers = async (query) => {
        try {
            setIsSearching(true);
            const response = await userApi.search(query);
            setSearchResults(response.data || []);
        } catch (err) {
            setLocalError(err.message);
        } finally {
            setIsSearching(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        setLocalError(null);
        const result = await createProfile(username.trim());
        if (result.success) {
            const next = location.state?.from?.pathname || '/dashboard';
            navigate(next);
        }
    };

    const handleSwitch = async (userId) => {
        setLocalError(null);
        const result = await switchUser(userId);
        if (result.success) {
            const next = location.state?.from?.pathname || '/dashboard';
            navigate(next);
        }
    };

    if (isLoading) {
        return (
            <div className="container">
                <LoadingSpinner message="Loading profile..." />
            </div>
        );
    }

    return (
        <div className="container">
            <div className="profile-page animate-fadeIn">
                <header className="page-header">
                    <h1 className="page-title">Profile</h1>
                    <p className="page-subtitle">
                        Create a local profile to manage games, friends, and sharing.
                    </p>
                </header>

                {(error || localError) && (
                    <div className="error-banner">
                        {error || localError}
                        <button onClick={() => setLocalError(null)}>Dismiss</button>
                    </div>
                )}

                {user && (
                    <div className="current-profile">
                        <h2>Current Profile</h2>
                        <div className="profile-card">
                            <div className="profile-avatar">{user.username.charAt(0).toUpperCase()}</div>
                            <div className="profile-info">
                                <div className="profile-username">@{user.username}</div>
                                <div className="profile-meta">User ID: {user.id}</div>
                            </div>
                        </div>
                    </div>
                )}

                <section className="profile-section">
                    <h2>Create Profile</h2>
                    <form className="profile-form" onSubmit={handleCreate}>
                        <input
                            type="text"
                            className="input"
                            placeholder="Choose a username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            maxLength={30}
                        />
                        <button className="btn btn-gold" type="submit" disabled={!username.trim()}>
                            Create
                        </button>
                    </form>
                </section>

                <section className="profile-section">
                    <h2>Switch Profile</h2>
                    <div className="search-box">
                        <input
                            type="text"
                            className="input"
                            placeholder="Search users by username"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {isSearching && <span className="search-loading">Searching...</span>}
                    </div>
                    {searchResults.length > 0 && (
                        <div className="search-results">
                            {searchResults.map((result) => (
                                <button
                                    key={result.id}
                                    className="search-result"
                                    onClick={() => handleSwitch(result.id)}
                                >
                                    @{result.username}
                                </button>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}

export default ProfilePage;
