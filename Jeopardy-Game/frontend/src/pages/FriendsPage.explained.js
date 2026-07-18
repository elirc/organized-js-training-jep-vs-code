// Explained copy of: frontend/src/pages/FriendsPage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState, useEffect } from 'react';
// Line 2: Import a module or dependency used in this file.
import { friendApi, userApi } from '../api';
// Line 3: Import a module or dependency used in this file.
import LoadingSpinner from '../components/common/LoadingSpinner';
// Line 4: Import a module or dependency used in this file.
import './FriendsPage.css';

/**
 * Friends Page
 * Manage friends and friend requests
 */
// Line 10: Define a named function (often a React component or helper).
function FriendsPage() {
// Line 11: Define a variable or constant for later use.
    const [friends, setFriends] = useState([]);
// Line 12: Define a variable or constant for later use.
    const [requests, setRequests] = useState({ received: [], sent: [] });
// Line 13: Define a variable or constant for later use.
    const [searchQuery, setSearchQuery] = useState('');
// Line 14: Define a variable or constant for later use.
    const [searchResults, setSearchResults] = useState([]);
// Line 15: Define a variable or constant for later use.
    const [isLoading, setIsLoading] = useState(true);
// Line 16: Define a variable or constant for later use.
    const [isSearching, setIsSearching] = useState(false);
// Line 17: Define a variable or constant for later use.
    const [error, setError] = useState(null);
// Line 18: Define a variable or constant for later use.
    const [successMessage, setSuccessMessage] = useState('');

// Line 20: Set up a side effect that runs after render.
    useEffect(() => {
// Line 21: This line performs part of the file's logic.
        loadData();
// Line 22: This line performs part of the file's logic.
    }, []);

// Line 24: Set up a side effect that runs after render.
    useEffect(() => {
// Line 25: Define a variable or constant for later use.
        const timer = setTimeout(() => {
// Line 26: Start a conditional check to choose different logic.
            if (searchQuery.length >= 2) {
// Line 27: This line performs part of the file's logic.
                searchUsers();
// Line 28: This line performs part of the file's logic.
            } else {
// Line 29: This line performs part of the file's logic.
                setSearchResults([]);
// Line 30: This line performs part of the file's logic.
            }
// Line 31: This line performs part of the file's logic.
        }, 300);

// Line 33: Return a value (often JSX or data) from this function.
        return () => clearTimeout(timer);
// Line 34: This line performs part of the file's logic.
    }, [searchQuery]);

// Line 36: Define a variable or constant for later use.
    const loadData = async () => {
// Line 37: This line performs part of the file's logic.
        try {
// Line 38: This line performs part of the file's logic.
            setIsLoading(true);
// Line 39: Define a variable or constant for later use.
            const [friendsRes, requestsRes] = await Promise.all([
// Line 40: This line performs part of the file's logic.
                friendApi.getFriends(),
// Line 41: This line performs part of the file's logic.
                friendApi.getRequests(),
// Line 42: This line performs part of the file's logic.
            ]);
// Line 43: This line performs part of the file's logic.
            setFriends(friendsRes.data || []);
// Line 44: This line performs part of the file's logic.
            setRequests(requestsRes.data || { received: [], sent: [] });
// Line 45: This line performs part of the file's logic.
        } catch (err) {
// Line 46: This line performs part of the file's logic.
            setError(err.message);
// Line 47: This line performs part of the file's logic.
        } finally {
// Line 48: This line performs part of the file's logic.
            setIsLoading(false);
// Line 49: This line performs part of the file's logic.
        }
// Line 50: This line performs part of the file's logic.
    };

// Line 52: Define a variable or constant for later use.
    const searchUsers = async () => {
// Line 53: This line performs part of the file's logic.
        try {
// Line 54: This line performs part of the file's logic.
            setIsSearching(true);
// Line 55: Define a variable or constant for later use.
            const response = await userApi.search(searchQuery);
// Line 56: This line performs part of the file's logic.
            setSearchResults(response.data || []);
// Line 57: This line performs part of the file's logic.
        } catch (err) {
// Line 58: This line performs part of the file's logic.
            console.error('Search error:', err);
// Line 59: This line performs part of the file's logic.
        } finally {
// Line 60: This line performs part of the file's logic.
            setIsSearching(false);
// Line 61: This line performs part of the file's logic.
        }
// Line 62: This line performs part of the file's logic.
    };

// Line 64: Define a variable or constant for later use.
    const handleSendRequest = async (userId) => {
// Line 65: This line performs part of the file's logic.
        try {
// Line 66: This line performs part of the file's logic.
            await friendApi.sendRequest(userId);
// Line 67: This line performs part of the file's logic.
            setSuccessMessage('Friend request sent!');
// Line 68: This line performs part of the file's logic.
            setSearchQuery('');
// Line 69: This line performs part of the file's logic.
            setSearchResults([]);
// Line 70: This line performs part of the file's logic.
            loadData();
// Line 71: This line performs part of the file's logic.
            setTimeout(() => setSuccessMessage(''), 3000);
// Line 72: This line performs part of the file's logic.
        } catch (err) {
// Line 73: This line performs part of the file's logic.
            setError(err.message);
// Line 74: This line performs part of the file's logic.
        }
// Line 75: This line performs part of the file's logic.
    };

// Line 77: Define a variable or constant for later use.
    const handleAcceptRequest = async (requestId) => {
// Line 78: This line performs part of the file's logic.
        try {
// Line 79: This line performs part of the file's logic.
            await friendApi.acceptRequest(requestId);
// Line 80: This line performs part of the file's logic.
            setSuccessMessage('Friend request accepted!');
// Line 81: This line performs part of the file's logic.
            loadData();
// Line 82: This line performs part of the file's logic.
            setTimeout(() => setSuccessMessage(''), 3000);
// Line 83: This line performs part of the file's logic.
        } catch (err) {
// Line 84: This line performs part of the file's logic.
            setError(err.message);
// Line 85: This line performs part of the file's logic.
        }
// Line 86: This line performs part of the file's logic.
    };

// Line 88: Define a variable or constant for later use.
    const handleDeclineRequest = async (requestId) => {
// Line 89: This line performs part of the file's logic.
        try {
// Line 90: This line performs part of the file's logic.
            await friendApi.declineRequest(requestId);
// Line 91: This line performs part of the file's logic.
            loadData();
// Line 92: This line performs part of the file's logic.
        } catch (err) {
// Line 93: This line performs part of the file's logic.
            setError(err.message);
// Line 94: This line performs part of the file's logic.
        }
// Line 95: This line performs part of the file's logic.
    };

// Line 97: Define a variable or constant for later use.
    const handleRemoveFriend = async (friendId) => {
// Line 98: Start a conditional check to choose different logic.
        if (!confirm('Remove this friend? They will lose access to your shared games.')) {
// Line 99: Return a value (often JSX or data) from this function.
            return;
// Line 100: This line performs part of the file's logic.
        }
// Line 101: This line performs part of the file's logic.
        try {
// Line 102: This line performs part of the file's logic.
            await friendApi.removeFriend(friendId);
// Line 103: This line performs part of the file's logic.
            loadData();
// Line 104: This line performs part of the file's logic.
        } catch (err) {
// Line 105: This line performs part of the file's logic.
            setError(err.message);
// Line 106: This line performs part of the file's logic.
        }
// Line 107: This line performs part of the file's logic.
    };

// Line 109: Define a variable or constant for later use.
    const isFriend = (userId) => friends.some((f) => f.id === userId);
// Line 110: Define a variable or constant for later use.
    const hasPendingRequest = (userId) =>
// Line 111: This line performs part of the file's logic.
        requests.sent.some((r) => r.receiver.id === userId) ||
// Line 112: This line performs part of the file's logic.
        requests.received.some((r) => r.sender.id === userId);

// Line 114: Start a conditional check to choose different logic.
    if (isLoading) {
// Line 115: Return a value (often JSX or data) from this function.
        return (
// Line 116: Render a UI element in JSX.
            <div className="container">
// Line 117: Render a UI element in JSX.
                <LoadingSpinner message="Loading friends..." />
// Line 118: Render a UI element in JSX.
            </div>
// Line 119: This line performs part of the file's logic.
        );
// Line 120: This line performs part of the file's logic.
    }

// Line 122: Return a value (often JSX or data) from this function.
    return (
// Line 123: Render a UI element in JSX.
        <div className="container">
// Line 124: Render a UI element in JSX.
            <div className="friends-page animate-fadeIn">
// Line 125: Render a UI element in JSX.
                <header className="page-header">
// Line 126: Render a UI element in JSX.
                    <h1 className="page-title">Friends</h1>
// Line 127: Render a UI element in JSX.
                    <p className="page-subtitle">Manage your friends and share games</p>
// Line 128: Render a UI element in JSX.
                </header>

// Line 130: This line performs part of the file's logic.
                {error && (
// Line 131: Render a UI element in JSX.
                    <div className="error-banner">
// Line 132: This line performs part of the file's logic.
                        {error}
// Line 133: Render a UI element in JSX.
                        <button onClick={() => setError(null)}>Dismiss</button>
// Line 134: Render a UI element in JSX.
                    </div>
// Line 135: This line performs part of the file's logic.
                )}

// Line 137: This line performs part of the file's logic.
                {successMessage && (
// Line 138: Render a UI element in JSX.
                    <div className="success-banner">
// Line 139: This line performs part of the file's logic.
                        {successMessage}
// Line 140: Render a UI element in JSX.
                    </div>
// Line 141: This line performs part of the file's logic.
                )}

// Line 143: This line performs part of the file's logic.
                {/* Search Section */}
// Line 144: Render a UI element in JSX.
                <section className="search-section">
// Line 145: Render a UI element in JSX.
                    <h2 className="section-title">Add Friends</h2>
// Line 146: Render a UI element in JSX.
                    <div className="search-box">
// Line 147: Render a UI element in JSX.
                        <input
// Line 148: This line performs part of the file's logic.
                            type="text"
// Line 149: This line performs part of the file's logic.
                            className="input"
// Line 150: This line performs part of the file's logic.
                            placeholder="Search users by username..."
// Line 151: This line performs part of the file's logic.
                            value={searchQuery}
// Line 152: This line performs part of the file's logic.
                            onChange={(e) => setSearchQuery(e.target.value)}
// Line 153: This line performs part of the file's logic.
                        />
// Line 154: This line performs part of the file's logic.
                        {isSearching && <span className="search-loading">Searching...</span>}
// Line 155: Render a UI element in JSX.
                    </div>

// Line 157: This line performs part of the file's logic.
                    {searchResults.length > 0 && (
// Line 158: Render a UI element in JSX.
                        <div className="search-results">
// Line 159: Loop over items to build a list of elements or data.
                            {searchResults.map((user) => (
// Line 160: Render a UI element in JSX.
                                <div key={user.id} className="user-card">
// Line 161: Render a UI element in JSX.
                                    <div className="user-avatar">
// Line 162: This line performs part of the file's logic.
                                        {user.avatarUrl ? (
// Line 163: Render a UI element in JSX.
                                            <img src={user.avatarUrl} alt={user.username} />
// Line 164: This line performs part of the file's logic.
                                        ) : (
// Line 165: Render a UI element in JSX.
                                            <span>{user.username.charAt(0).toUpperCase()}</span>
// Line 166: This line performs part of the file's logic.
                                        )}
// Line 167: Render a UI element in JSX.
                                    </div>
// Line 168: Render a UI element in JSX.
                                    <span className="user-name">@{user.username}</span>
// Line 169: This line performs part of the file's logic.
                                    {isFriend(user.id) ? (
// Line 170: Render a UI element in JSX.
                                        <span className="badge badge-success">Friend</span>
// Line 171: This line performs part of the file's logic.
                                    ) : hasPendingRequest(user.id) ? (
// Line 172: Render a UI element in JSX.
                                        <span className="badge badge-pending">Pending</span>
// Line 173: This line performs part of the file's logic.
                                    ) : (
// Line 174: Render a UI element in JSX.
                                        <button
// Line 175: This line performs part of the file's logic.
                                            className="btn btn-sm btn-gold"
// Line 176: This line performs part of the file's logic.
                                            onClick={() => handleSendRequest(user.id)}
// Line 177: This line performs part of the file's logic.
                                        >
// Line 178: This line performs part of the file's logic.
                                            Add Friend
// Line 179: Render a UI element in JSX.
                                        </button>
// Line 180: This line performs part of the file's logic.
                                    )}
// Line 181: Render a UI element in JSX.
                                </div>
// Line 182: This line performs part of the file's logic.
                            ))}
// Line 183: Render a UI element in JSX.
                        </div>
// Line 184: This line performs part of the file's logic.
                    )}
// Line 185: Render a UI element in JSX.
                </section>

// Line 187: This line performs part of the file's logic.
                {/* Pending Requests */}
// Line 188: This line performs part of the file's logic.
                {requests.received.length > 0 && (
// Line 189: Render a UI element in JSX.
                    <section className="requests-section">
// Line 190: Render a UI element in JSX.
                        <h2 className="section-title">
// Line 191: This line performs part of the file's logic.
                            Friend Requests
// Line 192: Render a UI element in JSX.
                            <span className="badge badge-count">{requests.received.length}</span>
// Line 193: Render a UI element in JSX.
                        </h2>
// Line 194: Render a UI element in JSX.
                        <div className="requests-list">
// Line 195: Loop over items to build a list of elements or data.
                            {requests.received.map((request) => (
// Line 196: Render a UI element in JSX.
                                <div key={request.id} className="request-card">
// Line 197: Render a UI element in JSX.
                                    <div className="user-avatar">
// Line 198: This line performs part of the file's logic.
                                        {request.sender.avatarUrl ? (
// Line 199: Render a UI element in JSX.
                                            <img src={request.sender.avatarUrl} alt={request.sender.username} />
// Line 200: This line performs part of the file's logic.
                                        ) : (
// Line 201: Render a UI element in JSX.
                                            <span>{request.sender.username.charAt(0).toUpperCase()}</span>
// Line 202: This line performs part of the file's logic.
                                        )}
// Line 203: Render a UI element in JSX.
                                    </div>
// Line 204: Render a UI element in JSX.
                                    <span className="user-name">@{request.sender.username}</span>
// Line 205: Render a UI element in JSX.
                                    <div className="request-actions">
// Line 206: Render a UI element in JSX.
                                        <button
// Line 207: This line performs part of the file's logic.
                                            className="btn btn-sm btn-gold"
// Line 208: This line performs part of the file's logic.
                                            onClick={() => handleAcceptRequest(request.id)}
// Line 209: This line performs part of the file's logic.
                                        >
// Line 210: This line performs part of the file's logic.
                                            Accept
// Line 211: Render a UI element in JSX.
                                        </button>
// Line 212: Render a UI element in JSX.
                                        <button
// Line 213: This line performs part of the file's logic.
                                            className="btn btn-sm btn-outline"
// Line 214: This line performs part of the file's logic.
                                            onClick={() => handleDeclineRequest(request.id)}
// Line 215: This line performs part of the file's logic.
                                        >
// Line 216: This line performs part of the file's logic.
                                            Decline
// Line 217: Render a UI element in JSX.
                                        </button>
// Line 218: Render a UI element in JSX.
                                    </div>
// Line 219: Render a UI element in JSX.
                                </div>
// Line 220: This line performs part of the file's logic.
                            ))}
// Line 221: Render a UI element in JSX.
                        </div>
// Line 222: Render a UI element in JSX.
                    </section>
// Line 223: This line performs part of the file's logic.
                )}

// Line 225: This line performs part of the file's logic.
                {/* Friends List */}
// Line 226: Render a UI element in JSX.
                <section className="friends-section">
// Line 227: Render a UI element in JSX.
                    <h2 className="section-title">
// Line 228: This line performs part of the file's logic.
                        Your Friends
// Line 229: Render a UI element in JSX.
                        <span className="badge badge-count">{friends.length}</span>
// Line 230: Render a UI element in JSX.
                    </h2>

// Line 232: This line performs part of the file's logic.
                    {friends.length === 0 ? (
// Line 233: Render a UI element in JSX.
                        <div className="empty-state">
// Line 234: Render a UI element in JSX.
                            <p>You haven't added any friends yet.</p>
// Line 235: Render a UI element in JSX.
                            <p className="text-muted">Search for users above to get started!</p>
// Line 236: Render a UI element in JSX.
                        </div>
// Line 237: This line performs part of the file's logic.
                    ) : (
// Line 238: Render a UI element in JSX.
                        <div className="friends-grid">
// Line 239: Loop over items to build a list of elements or data.
                            {friends.map((friend) => (
// Line 240: Render a UI element in JSX.
                                <div key={friend.id} className="friend-card">
// Line 241: Render a UI element in JSX.
                                    <div className="user-avatar large">
// Line 242: This line performs part of the file's logic.
                                        {friend.avatarUrl ? (
// Line 243: Render a UI element in JSX.
                                            <img src={friend.avatarUrl} alt={friend.username} />
// Line 244: This line performs part of the file's logic.
                                        ) : (
// Line 245: Render a UI element in JSX.
                                            <span>{friend.username.charAt(0).toUpperCase()}</span>
// Line 246: This line performs part of the file's logic.
                                        )}
// Line 247: Render a UI element in JSX.
                                    </div>
// Line 248: Render a UI element in JSX.
                                    <span className="user-name">@{friend.username}</span>
// Line 249: Render a UI element in JSX.
                                    <button
// Line 250: This line performs part of the file's logic.
                                        className="btn btn-sm btn-outline danger"
// Line 251: This line performs part of the file's logic.
                                        onClick={() => handleRemoveFriend(friend.id)}
// Line 252: This line performs part of the file's logic.
                                    >
// Line 253: This line performs part of the file's logic.
                                        Remove
// Line 254: Render a UI element in JSX.
                                    </button>
// Line 255: Render a UI element in JSX.
                                </div>
// Line 256: This line performs part of the file's logic.
                            ))}
// Line 257: Render a UI element in JSX.
                        </div>
// Line 258: This line performs part of the file's logic.
                    )}
// Line 259: Render a UI element in JSX.
                </section>
// Line 260: Render a UI element in JSX.
            </div>
// Line 261: Render a UI element in JSX.
        </div>
// Line 262: This line performs part of the file's logic.
    );
// Line 263: This line performs part of the file's logic.
}

// Line 265: Export the main value so other files can import it.
export default FriendsPage;

