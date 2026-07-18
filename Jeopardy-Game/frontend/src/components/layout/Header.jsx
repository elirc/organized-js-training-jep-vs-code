import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import './Header.css';

/**
 * Header Component
 * Main navigation header with profile menu
 */
function Header() {
    const { user, clearUser } = useUser();
    const navigate = useNavigate();
    const [showMenu, setShowMenu] = useState(false);
    const hasAdminKey = Boolean(localStorage.getItem('adminKey'));

    const handleClearProfile = () => {
        clearUser();
        navigate('/profile');
        setShowMenu(false);
    };

    return (
        <header className="header">
            <div className="header-container">
                <Link to={user ? '/dashboard' : '/'} className="logo">
                    <span className="logo-text">Jeopardy!</span>
                </Link>

                <nav className="nav-links">
                    <Link to="/games/public" className="nav-link">Browse</Link>
                    {user && (
                        <>
                            <Link to="/dashboard" className="nav-link">Dashboard</Link>
                            <Link to="/games" className="nav-link">My Games</Link>
                            <Link to="/friends" className="nav-link">Friends</Link>
                        </>
                    )}
                </nav>

                <div className="header-actions">
                    {user ? (
                        <div className="user-menu-container">
                            <button
                                className="user-menu-trigger"
                                onClick={() => setShowMenu(!showMenu)}
                            >
                                <span className="user-avatar">
                                    {user?.username?.charAt(0).toUpperCase()}
                                </span>
                                <span className="user-name">@{user?.username}</span>
                                <span className="dropdown-arrow">v</span>
                            </button>

                            {showMenu && (
                                <>
                                    <div
                                        className="menu-backdrop"
                                        onClick={() => setShowMenu(false)}
                                    />
                                    <div className="user-menu">
                                        <div className="menu-header">
                                            <span className="menu-email">Profile</span>
                                        </div>
                                        <Link
                                            to="/profile"
                                            className="menu-item"
                                            onClick={() => setShowMenu(false)}
                                        >
                                            Switch Profile
                                        </Link>
                                        {hasAdminKey && (
                                            <Link
                                                to="/admin"
                                                className="menu-item"
                                                onClick={() => setShowMenu(false)}
                                            >
                                                Admin
                                            </Link>
                                        )}
                                        <div className="menu-divider" />
                                        <button className="menu-item logout" onClick={handleClearProfile}>
                                            Clear Profile
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    ) : (
                        <Link to="/profile" className="btn btn-gold btn-sm">
                            Set Profile
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Header;
