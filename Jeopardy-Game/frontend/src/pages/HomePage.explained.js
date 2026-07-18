// Explained copy of: frontend/src/pages/HomePage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { Link } from 'react-router-dom';
// Line 2: Import a module or dependency used in this file.
import './HomePage.css';

/**
 * Home Page
 * Landing page
 */
// Line 8: Define a named function (often a React component or helper).
function HomePage() {
// Line 9: Return a value (often JSX or data) from this function.
    return (
// Line 10: Render a UI element in JSX.
        <div className="home-page">
// Line 11: Render a UI element in JSX.
            <div className="hero-section animate-fadeIn">
// Line 12: Render a UI element in JSX.
                <div className="hero-content">
// Line 13: Render a UI element in JSX.
                    <h1 className="hero-title">
// Line 14: This line performs part of the file's logic.
                        Create & Play
// Line 15: Render a UI element in JSX.
                        <span className="hero-highlight"> Jeopardy!</span>
// Line 16: Render a UI element in JSX.
                    </h1>
// Line 17: Render a UI element in JSX.
                    <p className="hero-subtitle">
// Line 18: This line performs part of the file's logic.
                        Build custom trivia games, share with friends, and host
// Line 19: This line performs part of the file's logic.
                        unforgettable game nights.
// Line 20: Render a UI element in JSX.
                    </p>
// Line 21: Render a UI element in JSX.
                    <div className="hero-actions">
// Line 22: Render a UI element in JSX.
                        <Link to="/profile" className="btn btn-gold btn-lg">
// Line 23: This line performs part of the file's logic.
                            Set Up Profile
// Line 24: Render a UI element in JSX.
                        </Link>
// Line 25: Render a UI element in JSX.
                        <Link to="/games/public" className="btn btn-outline btn-lg">
// Line 26: This line performs part of the file's logic.
                            Browse Games
// Line 27: Render a UI element in JSX.
                        </Link>
// Line 28: Render a UI element in JSX.
                    </div>
// Line 29: Render a UI element in JSX.
                </div>

// Line 31: Render a UI element in JSX.
                <div className="hero-visual">
// Line 32: Render a UI element in JSX.
                    <div className="demo-grid">
// Line 33: Loop over items to build a list of elements or data.
                        {['Science', 'History', 'Sports', 'Movies', 'Music', 'Food'].map(
// Line 34: This line performs part of the file's logic.
                            (cat, i) => (
// Line 35: Render a UI element in JSX.
                                <div key={cat} className="demo-category">
// Line 36: Render a UI element in JSX.
                                    <div className="demo-header">{cat}</div>
// Line 37: Loop over items to build a list of elements or data.
                                    {[200, 400, 600].map((val) => (
// Line 38: Render a UI element in JSX.
                                        <div
// Line 39: This line performs part of the file's logic.
                                            key={val}
// Line 40: This line performs part of the file's logic.
                                            className="demo-cell"
// Line 41: This line performs part of the file's logic.
                                            style={{
// Line 42: This line performs part of the file's logic.
                                                animationDelay: `${i * 0.1 + val / 1000}s`,
// Line 43: This line performs part of the file's logic.
                                            }}
// Line 44: This line performs part of the file's logic.
                                        >
// Line 45: This line performs part of the file's logic.
                                            ${val}
// Line 46: Render a UI element in JSX.
                                        </div>
// Line 47: This line performs part of the file's logic.
                                    ))}
// Line 48: Render a UI element in JSX.
                                </div>
// Line 49: This line performs part of the file's logic.
                            )
// Line 50: This line performs part of the file's logic.
                        )}
// Line 51: Render a UI element in JSX.
                    </div>
// Line 52: Render a UI element in JSX.
                </div>
// Line 53: Render a UI element in JSX.
            </div>

// Line 55: Render a UI element in JSX.
            <div className="features-section">
// Line 56: Render a UI element in JSX.
                <h2 className="section-title">Why Choose Us?</h2>
// Line 57: Render a UI element in JSX.
                <div className="features-grid">
// Line 58: Render a UI element in JSX.
                    <div className="feature-card">
// Line 59: Render a UI element in JSX.
                        <span className="feature-icon">Create</span>
// Line 60: Render a UI element in JSX.
                        <h3>Easy Game Creation</h3>
// Line 61: Render a UI element in JSX.
                        <p>
// Line 62: This line performs part of the file's logic.
                            Build custom Jeopardy games with an intuitive grid-based
// Line 63: This line performs part of the file's logic.
                            editor. Add categories, questions, and answers in minutes.
// Line 64: Render a UI element in JSX.
                        </p>
// Line 65: Render a UI element in JSX.
                    </div>
// Line 66: Render a UI element in JSX.
                    <div className="feature-card">
// Line 67: Render a UI element in JSX.
                        <span className="feature-icon">Share</span>
// Line 68: Render a UI element in JSX.
                        <h3>Share With Friends</h3>
// Line 69: Render a UI element in JSX.
                        <p>
// Line 70: This line performs part of the file's logic.
                            Connect with friends, share your games, and collaborate
// Line 71: This line performs part of the file's logic.
                            on creating the perfect trivia night.
// Line 72: Render a UI element in JSX.
                        </p>
// Line 73: Render a UI element in JSX.
                    </div>
// Line 74: Render a UI element in JSX.
                    <div className="feature-card">
// Line 75: Render a UI element in JSX.
                        <span className="feature-icon">Play</span>
// Line 76: Render a UI element in JSX.
                        <h3>Play Anywhere</h3>
// Line 77: Render a UI element in JSX.
                        <p>
// Line 78: This line performs part of the file's logic.
                            Host games on any device. The responsive design works great
// Line 79: This line performs part of the file's logic.
                            on desktops, tablets, and phones.
// Line 80: Render a UI element in JSX.
                        </p>
// Line 81: Render a UI element in JSX.
                    </div>
// Line 82: Render a UI element in JSX.
                    <div className="feature-card">
// Line 83: Render a UI element in JSX.
                        <span className="feature-icon">Public</span>
// Line 84: Render a UI element in JSX.
                        <h3>Public Library</h3>
// Line 85: Render a UI element in JSX.
                        <p>
// Line 86: This line performs part of the file's logic.
                            Browse games created by whitelisted creators or share yours
// Line 87: This line performs part of the file's logic.
                            publicly once approved.
// Line 88: Render a UI element in JSX.
                        </p>
// Line 89: Render a UI element in JSX.
                    </div>
// Line 90: Render a UI element in JSX.
                </div>
// Line 91: Render a UI element in JSX.
            </div>

// Line 93: Render a UI element in JSX.
            <div className="cta-section">
// Line 94: Render a UI element in JSX.
                <h2>Ready to Play?</h2>
// Line 95: Render a UI element in JSX.
                <p>Create a profile and start building your first game.</p>
// Line 96: Render a UI element in JSX.
                <Link to="/profile" className="btn btn-gold btn-lg">
// Line 97: This line performs part of the file's logic.
                    Create Your First Game
// Line 98: Render a UI element in JSX.
                </Link>
// Line 99: Render a UI element in JSX.
            </div>
// Line 100: Render a UI element in JSX.
        </div>
// Line 101: This line performs part of the file's logic.
    );
// Line 102: This line performs part of the file's logic.
}

// Line 104: Export the main value so other files can import it.
export default HomePage;
