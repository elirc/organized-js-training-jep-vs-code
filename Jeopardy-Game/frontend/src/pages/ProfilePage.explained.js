// Explained copy of: frontend/src/pages/ProfilePage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useEffect, useState } from 'react';
// Line 2: Import a module or dependency used in this file.
import { useLocation, useNavigate } from 'react-router-dom';
// Line 3: Import a module or dependency used in this file.
import { userApi } from '../api';
// Line 4: Import a module or dependency used in this file.
import { useUser } from '../context/UserContext';
// Line 5: Import a module or dependency used in this file.
import LoadingSpinner from '../components/common/LoadingSpinner';
// Line 6: Import a module or dependency used in this file.
import './ProfilePage.css';

/**
 * Profile Page
 * Create or switch a local profile
 */
// Line 12: Define a named function (often a React component or helper).
function ProfilePage() {
// Line 13: Define a variable or constant for later use.
    const { user, isLoading, error, createProfile, switchUser } = useUser();
// Line 14: Define a variable or constant for later use.
    const location = useLocation();
// Line 15: Define a variable or constant for later use.
    const navigate = useNavigate();
// Line 16: Define a variable or constant for later use.
    const [username, setUsername] = useState('');
// Line 17: Define a variable or constant for later use.
    const [searchQuery, setSearchQuery] = useState('');
// Line 18: Define a variable or constant for later use.
    const [searchResults, setSearchResults] = useState([]);
// Line 19: Define a variable or constant for later use.
    const [isSearching, setIsSearching] = useState(false);
// Line 20: Define a variable or constant for later use.
    const [localError, setLocalError] = useState(null);

// Line 22: Set up a side effect that runs after render.
    useEffect(() => {
// Line 23: Define a variable or constant for later use.
        const timer = setTimeout(() => {
// Line 24: Start a conditional check to choose different logic.
            if (searchQuery.trim().length >= 2) {
// Line 25: This line performs part of the file's logic.
                searchUsers(searchQuery.trim());
// Line 26: This line performs part of the file's logic.
            } else {
// Line 27: This line performs part of the file's logic.
                setSearchResults([]);
// Line 28: This line performs part of the file's logic.
            }
// Line 29: This line performs part of the file's logic.
        }, 300);

// Line 31: Return a value (often JSX or data) from this function.
        return () => clearTimeout(timer);
// Line 32: This line performs part of the file's logic.
    }, [searchQuery]);

// Line 34: Define a variable or constant for later use.
    const searchUsers = async (query) => {
// Line 35: This line performs part of the file's logic.
        try {
// Line 36: This line performs part of the file's logic.
            setIsSearching(true);
// Line 37: Define a variable or constant for later use.
            const response = await userApi.search(query);
// Line 38: This line performs part of the file's logic.
            setSearchResults(response.data || []);
// Line 39: This line performs part of the file's logic.
        } catch (err) {
// Line 40: This line performs part of the file's logic.
            setLocalError(err.message);
// Line 41: This line performs part of the file's logic.
        } finally {
// Line 42: This line performs part of the file's logic.
            setIsSearching(false);
// Line 43: This line performs part of the file's logic.
        }
// Line 44: This line performs part of the file's logic.
    };

// Line 46: Define a variable or constant for later use.
    const handleCreate = async (e) => {
// Line 47: This line performs part of the file's logic.
        e.preventDefault();
// Line 48: This line performs part of the file's logic.
        setLocalError(null);
// Line 49: Define a variable or constant for later use.
        const result = await createProfile(username.trim());
// Line 50: Start a conditional check to choose different logic.
        if (result.success) {
// Line 51: Define a variable or constant for later use.
            const next = location.state?.from?.pathname || '/dashboard';
// Line 52: This line performs part of the file's logic.
            navigate(next);
// Line 53: This line performs part of the file's logic.
        }
// Line 54: This line performs part of the file's logic.
    };

// Line 56: Define a variable or constant for later use.
    const handleSwitch = async (userId) => {
// Line 57: This line performs part of the file's logic.
        setLocalError(null);
// Line 58: Define a variable or constant for later use.
        const result = await switchUser(userId);
// Line 59: Start a conditional check to choose different logic.
        if (result.success) {
// Line 60: Define a variable or constant for later use.
            const next = location.state?.from?.pathname || '/dashboard';
// Line 61: This line performs part of the file's logic.
            navigate(next);
// Line 62: This line performs part of the file's logic.
        }
// Line 63: This line performs part of the file's logic.
    };

// Line 65: Start a conditional check to choose different logic.
    if (isLoading) {
// Line 66: Return a value (often JSX or data) from this function.
        return (
// Line 67: Render a UI element in JSX.
            <div className="container">
// Line 68: Render a UI element in JSX.
                <LoadingSpinner message="Loading profile..." />
// Line 69: Render a UI element in JSX.
            </div>
// Line 70: This line performs part of the file's logic.
        );
// Line 71: This line performs part of the file's logic.
    }

// Line 73: Return a value (often JSX or data) from this function.
    return (
// Line 74: Render a UI element in JSX.
        <div className="container">
// Line 75: Render a UI element in JSX.
            <div className="profile-page animate-fadeIn">
// Line 76: Render a UI element in JSX.
                <header className="page-header">
// Line 77: Render a UI element in JSX.
                    <h1 className="page-title">Profile</h1>
// Line 78: Render a UI element in JSX.
                    <p className="page-subtitle">
// Line 79: This line performs part of the file's logic.
                        Create a local profile to manage games, friends, and sharing.
// Line 80: Render a UI element in JSX.
                    </p>
// Line 81: Render a UI element in JSX.
                </header>

// Line 83: This line performs part of the file's logic.
                {(error || localError) && (
// Line 84: Render a UI element in JSX.
                    <div className="error-banner">
// Line 85: This line performs part of the file's logic.
                        {error || localError}
// Line 86: Render a UI element in JSX.
                        <button onClick={() => setLocalError(null)}>Dismiss</button>
// Line 87: Render a UI element in JSX.
                    </div>
// Line 88: This line performs part of the file's logic.
                )}

// Line 90: This line performs part of the file's logic.
                {user && (
// Line 91: Render a UI element in JSX.
                    <div className="current-profile">
// Line 92: Render a UI element in JSX.
                        <h2>Current Profile</h2>
// Line 93: Render a UI element in JSX.
                        <div className="profile-card">
// Line 94: Render a UI element in JSX.
                            <div className="profile-avatar">{user.username.charAt(0).toUpperCase()}</div>
// Line 95: Render a UI element in JSX.
                            <div className="profile-info">
// Line 96: Render a UI element in JSX.
                                <div className="profile-username">@{user.username}</div>
// Line 97: Render a UI element in JSX.
                                <div className="profile-meta">User ID: {user.id}</div>
// Line 98: Render a UI element in JSX.
                            </div>
// Line 99: Render a UI element in JSX.
                        </div>
// Line 100: Render a UI element in JSX.
                    </div>
// Line 101: This line performs part of the file's logic.
                )}

// Line 103: Render a UI element in JSX.
                <section className="profile-section">
// Line 104: Render a UI element in JSX.
                    <h2>Create Profile</h2>
// Line 105: Render a UI element in JSX.
                    <form className="profile-form" onSubmit={handleCreate}>
// Line 106: Render a UI element in JSX.
                        <input
// Line 107: This line performs part of the file's logic.
                            type="text"
// Line 108: This line performs part of the file's logic.
                            className="input"
// Line 109: This line performs part of the file's logic.
                            placeholder="Choose a username"
// Line 110: This line performs part of the file's logic.
                            value={username}
// Line 111: This line performs part of the file's logic.
                            onChange={(e) => setUsername(e.target.value)}
// Line 112: This line performs part of the file's logic.
                            maxLength={30}
// Line 113: This line performs part of the file's logic.
                        />
// Line 114: Render a UI element in JSX.
                        <button className="btn btn-gold" type="submit" disabled={!username.trim()}>
// Line 115: This line performs part of the file's logic.
                            Create
// Line 116: Render a UI element in JSX.
                        </button>
// Line 117: Render a UI element in JSX.
                    </form>
// Line 118: Render a UI element in JSX.
                </section>

// Line 120: Render a UI element in JSX.
                <section className="profile-section">
// Line 121: Render a UI element in JSX.
                    <h2>Switch Profile</h2>
// Line 122: Render a UI element in JSX.
                    <div className="search-box">
// Line 123: Render a UI element in JSX.
                        <input
// Line 124: This line performs part of the file's logic.
                            type="text"
// Line 125: This line performs part of the file's logic.
                            className="input"
// Line 126: This line performs part of the file's logic.
                            placeholder="Search users by username"
// Line 127: This line performs part of the file's logic.
                            value={searchQuery}
// Line 128: This line performs part of the file's logic.
                            onChange={(e) => setSearchQuery(e.target.value)}
// Line 129: This line performs part of the file's logic.
                        />
// Line 130: This line performs part of the file's logic.
                        {isSearching && <span className="search-loading">Searching...</span>}
// Line 131: Render a UI element in JSX.
                    </div>
// Line 132: This line performs part of the file's logic.
                    {searchResults.length > 0 && (
// Line 133: Render a UI element in JSX.
                        <div className="search-results">
// Line 134: Loop over items to build a list of elements or data.
                            {searchResults.map((result) => (
// Line 135: Render a UI element in JSX.
                                <button
// Line 136: This line performs part of the file's logic.
                                    key={result.id}
// Line 137: This line performs part of the file's logic.
                                    className="search-result"
// Line 138: This line performs part of the file's logic.
                                    onClick={() => handleSwitch(result.id)}
// Line 139: This line performs part of the file's logic.
                                >
// Line 140: This line performs part of the file's logic.
                                    @{result.username}
// Line 141: Render a UI element in JSX.
                                </button>
// Line 142: This line performs part of the file's logic.
                            ))}
// Line 143: Render a UI element in JSX.
                        </div>
// Line 144: This line performs part of the file's logic.
                    )}
// Line 145: Render a UI element in JSX.
                </section>
// Line 146: Render a UI element in JSX.
            </div>
// Line 147: Render a UI element in JSX.
        </div>
// Line 148: This line performs part of the file's logic.
    );
// Line 149: This line performs part of the file's logic.
}

// Line 151: Export the main value so other files can import it.
export default ProfilePage;
