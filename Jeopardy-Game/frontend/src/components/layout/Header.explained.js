// Explained copy of: frontend/src/components/layout/Header.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState } from 'react';
// Line 2: Import a module or dependency used in this file.
import { Link, useNavigate } from 'react-router-dom';
// Line 3: Import a module or dependency used in this file.
import { useUser } from '../../context/UserContext';
// Line 4: Import a module or dependency used in this file.
import './Header.css';

/**
 * Header Component
 * Main navigation header with profile menu
 */
// Line 10: Define a named function (often a React component or helper).
function Header() {
// Line 11: Define a variable or constant for later use.
    const { user, clearUser } = useUser();
// Line 12: Define a variable or constant for later use.
    const navigate = useNavigate();
// Line 13: Define a variable or constant for later use.
    const [showMenu, setShowMenu] = useState(false);
// Line 14: Define a variable or constant for later use.
    const hasAdminKey = Boolean(localStorage.getItem('adminKey'));

// Line 16: Define a variable or constant for later use.
    const handleClearProfile = () => {
// Line 17: This line performs part of the file's logic.
        clearUser();
// Line 18: This line performs part of the file's logic.
        navigate('/profile');
// Line 19: This line performs part of the file's logic.
        setShowMenu(false);
// Line 20: This line performs part of the file's logic.
    };

// Line 22: Return a value (often JSX or data) from this function.
    return (
// Line 23: Render a UI element in JSX.
        <header className="header">
// Line 24: Render a UI element in JSX.
            <div className="header-container">
// Line 25: Render a UI element in JSX.
                <Link to={user ? '/dashboard' : '/'} className="logo">
// Line 26: Render a UI element in JSX.
                    <span className="logo-text">Jeopardy!</span>
// Line 27: Render a UI element in JSX.
                </Link>

// Line 29: Render a UI element in JSX.
                <nav className="nav-links">
// Line 30: Render a UI element in JSX.
                    <Link to="/games/public" className="nav-link">Browse</Link>
// Line 31: This line performs part of the file's logic.
                    {user && (
// Line 32: Render a UI element in JSX.
                        <>
// Line 33: Render a UI element in JSX.
                            <Link to="/dashboard" className="nav-link">Dashboard</Link>
// Line 34: Render a UI element in JSX.
                            <Link to="/games" className="nav-link">My Games</Link>
// Line 35: Render a UI element in JSX.
                            <Link to="/friends" className="nav-link">Friends</Link>
// Line 36: Render a UI element in JSX.
                        </>
// Line 37: This line performs part of the file's logic.
                    )}
// Line 38: Render a UI element in JSX.
                </nav>

// Line 40: Render a UI element in JSX.
                <div className="header-actions">
// Line 41: This line performs part of the file's logic.
                    {user ? (
// Line 42: Render a UI element in JSX.
                        <div className="user-menu-container">
// Line 43: Render a UI element in JSX.
                            <button
// Line 44: This line performs part of the file's logic.
                                className="user-menu-trigger"
// Line 45: This line performs part of the file's logic.
                                onClick={() => setShowMenu(!showMenu)}
// Line 46: This line performs part of the file's logic.
                            >
// Line 47: Render a UI element in JSX.
                                <span className="user-avatar">
// Line 48: This line performs part of the file's logic.
                                    {user?.username?.charAt(0).toUpperCase()}
// Line 49: Render a UI element in JSX.
                                </span>
// Line 50: Render a UI element in JSX.
                                <span className="user-name">@{user?.username}</span>
// Line 51: Render a UI element in JSX.
                                <span className="dropdown-arrow">v</span>
// Line 52: Render a UI element in JSX.
                            </button>

// Line 54: This line performs part of the file's logic.
                            {showMenu && (
// Line 55: Render a UI element in JSX.
                                <>
// Line 56: Render a UI element in JSX.
                                    <div
// Line 57: This line performs part of the file's logic.
                                        className="menu-backdrop"
// Line 58: This line performs part of the file's logic.
                                        onClick={() => setShowMenu(false)}
// Line 59: This line performs part of the file's logic.
                                    />
// Line 60: Render a UI element in JSX.
                                    <div className="user-menu">
// Line 61: Render a UI element in JSX.
                                        <div className="menu-header">
// Line 62: Render a UI element in JSX.
                                            <span className="menu-email">Profile</span>
// Line 63: Render a UI element in JSX.
                                        </div>
// Line 64: Render a UI element in JSX.
                                        <Link
// Line 65: This line performs part of the file's logic.
                                            to="/profile"
// Line 66: This line performs part of the file's logic.
                                            className="menu-item"
// Line 67: This line performs part of the file's logic.
                                            onClick={() => setShowMenu(false)}
// Line 68: This line performs part of the file's logic.
                                        >
// Line 69: This line performs part of the file's logic.
                                            Switch Profile
// Line 70: Render a UI element in JSX.
                                        </Link>
// Line 71: This line performs part of the file's logic.
                                        {hasAdminKey && (
// Line 72: Render a UI element in JSX.
                                            <Link
// Line 73: This line performs part of the file's logic.
                                                to="/admin"
// Line 74: This line performs part of the file's logic.
                                                className="menu-item"
// Line 75: This line performs part of the file's logic.
                                                onClick={() => setShowMenu(false)}
// Line 76: This line performs part of the file's logic.
                                            >
// Line 77: This line performs part of the file's logic.
                                                Admin
// Line 78: Render a UI element in JSX.
                                            </Link>
// Line 79: This line performs part of the file's logic.
                                        )}
// Line 80: Render a UI element in JSX.
                                        <div className="menu-divider" />
// Line 81: Render a UI element in JSX.
                                        <button className="menu-item logout" onClick={handleClearProfile}>
// Line 82: This line performs part of the file's logic.
                                            Clear Profile
// Line 83: Render a UI element in JSX.
                                        </button>
// Line 84: Render a UI element in JSX.
                                    </div>
// Line 85: Render a UI element in JSX.
                                </>
// Line 86: This line performs part of the file's logic.
                            )}
// Line 87: Render a UI element in JSX.
                        </div>
// Line 88: This line performs part of the file's logic.
                    ) : (
// Line 89: Render a UI element in JSX.
                        <Link to="/profile" className="btn btn-gold btn-sm">
// Line 90: This line performs part of the file's logic.
                            Set Profile
// Line 91: Render a UI element in JSX.
                        </Link>
// Line 92: This line performs part of the file's logic.
                    )}
// Line 93: Render a UI element in JSX.
                </div>
// Line 94: Render a UI element in JSX.
            </div>
// Line 95: Render a UI element in JSX.
        </header>
// Line 96: This line performs part of the file's logic.
    );
// Line 97: This line performs part of the file's logic.
}

// Line 99: Export the main value so other files can import it.
export default Header;
