// Explained copy of: frontend/src/pages/DashboardPage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState, useEffect } from 'react';
// Line 2: Import a module or dependency used in this file.
import { Link } from 'react-router-dom';
// Line 3: Import a module or dependency used in this file.
import { useUser } from '../context/UserContext';
// Line 4: Import a module or dependency used in this file.
import { gameApi } from '../api';
// Line 5: Import a module or dependency used in this file.
import LoadingSpinner from '../components/common/LoadingSpinner';
// Line 6: Import a module or dependency used in this file.
import GameCard from '../components/game/GameCard';
// Line 7: Import a module or dependency used in this file.
import './DashboardPage.css';

/**
 * Dashboard Page
 * User's main hub
 */
// Line 13: Define a named function (often a React component or helper).
function DashboardPage() {
// Line 14: Define a variable or constant for later use.
    const { user } = useUser();
// Line 15: Define a variable or constant for later use.
    const [myGames, setMyGames] = useState([]);
// Line 16: Define a variable or constant for later use.
    const [sharedGames, setSharedGames] = useState([]);
// Line 17: Define a variable or constant for later use.
    const [isLoading, setIsLoading] = useState(true);
// Line 18: Define a variable or constant for later use.
    const [error, setError] = useState(null);

// Line 20: Set up a side effect that runs after render.
    useEffect(() => {
// Line 21: This line performs part of the file's logic.
        loadGames();
// Line 22: This line performs part of the file's logic.
    }, []);

// Line 24: Define a variable or constant for later use.
    const loadGames = async () => {
// Line 25: This line performs part of the file's logic.
        try {
// Line 26: This line performs part of the file's logic.
            setIsLoading(true);
// Line 27: Define a variable or constant for later use.
            const [myResponse, sharedResponse] = await Promise.all([
// Line 28: This line performs part of the file's logic.
                gameApi.getMyGames(),
// Line 29: This line performs part of the file's logic.
                gameApi.getSharedGames(),
// Line 30: This line performs part of the file's logic.
            ]);
// Line 31: This line performs part of the file's logic.
            setMyGames(myResponse.data || []);
// Line 32: This line performs part of the file's logic.
            setSharedGames(sharedResponse.data || []);
// Line 33: This line performs part of the file's logic.
        } catch (err) {
// Line 34: This line performs part of the file's logic.
            setError(err.message);
// Line 35: This line performs part of the file's logic.
        } finally {
// Line 36: This line performs part of the file's logic.
            setIsLoading(false);
// Line 37: This line performs part of the file's logic.
        }
// Line 38: This line performs part of the file's logic.
    };

// Line 40: Start a conditional check to choose different logic.
    if (isLoading) {
// Line 41: Return a value (often JSX or data) from this function.
        return (
// Line 42: Render a UI element in JSX.
            <div className="container">
// Line 43: Render a UI element in JSX.
                <LoadingSpinner message="Loading your games..." />
// Line 44: Render a UI element in JSX.
            </div>
// Line 45: This line performs part of the file's logic.
        );
// Line 46: This line performs part of the file's logic.
    }

// Line 48: Return a value (often JSX or data) from this function.
    return (
// Line 49: Render a UI element in JSX.
        <div className="container">
// Line 50: Render a UI element in JSX.
            <div className="dashboard-page animate-fadeIn">
// Line 51: Render a UI element in JSX.
                <header className="dashboard-header">
// Line 52: Render a UI element in JSX.
                    <div className="welcome-section">
// Line 53: Render a UI element in JSX.
                        <h1 className="welcome-title">
// Line 54: This line performs part of the file's logic.
                            Welcome back, <span className="text-gold">{user?.username}</span>!
// Line 55: Render a UI element in JSX.
                        </h1>
// Line 56: Render a UI element in JSX.
                        <p className="welcome-subtitle">Ready to play some Jeopardy?</p>
// Line 57: Render a UI element in JSX.
                    </div>
// Line 58: Render a UI element in JSX.
                    <div className="header-actions">
// Line 59: Render a UI element in JSX.
                        <Link to="/games/new" className="btn btn-gold">
// Line 60: This line performs part of the file's logic.
                            + Create Game
// Line 61: Render a UI element in JSX.
                        </Link>
// Line 62: Render a UI element in JSX.
                    </div>
// Line 63: Render a UI element in JSX.
                </header>

// Line 65: This line performs part of the file's logic.
                {error && (
// Line 66: Render a UI element in JSX.
                    <div className="error-banner">
// Line 67: This line performs part of the file's logic.
                        {error}
// Line 68: Render a UI element in JSX.
                        <button onClick={() => setError(null)}>Dismiss</button>
// Line 69: Render a UI element in JSX.
                    </div>
// Line 70: This line performs part of the file's logic.
                )}

// Line 72: Render a UI element in JSX.
                <section className="quick-actions">
// Line 73: Render a UI element in JSX.
                    <Link to="/games/public" className="action-card">
// Line 74: Render a UI element in JSX.
                        <span className="action-icon">Public</span>
// Line 75: Render a UI element in JSX.
                        <span className="action-label">Browse Public Games</span>
// Line 76: Render a UI element in JSX.
                    </Link>
// Line 77: Render a UI element in JSX.
                    <Link to="/friends" className="action-card">
// Line 78: Render a UI element in JSX.
                        <span className="action-icon">Friends</span>
// Line 79: Render a UI element in JSX.
                        <span className="action-label">Manage Friends</span>
// Line 80: Render a UI element in JSX.
                    </Link>
// Line 81: Render a UI element in JSX.
                </section>

// Line 83: Render a UI element in JSX.
                <section className="games-section">
// Line 84: Render a UI element in JSX.
                    <div className="section-header">
// Line 85: Render a UI element in JSX.
                        <h2 className="section-title">My Games</h2>
// Line 86: Render a UI element in JSX.
                        <Link to="/games" className="section-link">View all</Link>
// Line 87: Render a UI element in JSX.
                    </div>

// Line 89: This line performs part of the file's logic.
                    {myGames.length === 0 ? (
// Line 90: Render a UI element in JSX.
                        <div className="empty-state">
// Line 91: Render a UI element in JSX.
                            <p>You haven't created any games yet.</p>
// Line 92: Render a UI element in JSX.
                            <Link to="/games/new" className="btn btn-outline">
// Line 93: This line performs part of the file's logic.
                                Create your first game
// Line 94: Render a UI element in JSX.
                            </Link>
// Line 95: Render a UI element in JSX.
                        </div>
// Line 96: This line performs part of the file's logic.
                    ) : (
// Line 97: Render a UI element in JSX.
                        <div className="games-grid">
// Line 98: Loop over items to build a list of elements or data.
                            {myGames.slice(0, 4).map((game) => (
// Line 99: Render a UI element in JSX.
                                <GameCard key={game.id} game={game} showEdit />
// Line 100: This line performs part of the file's logic.
                            ))}
// Line 101: Render a UI element in JSX.
                        </div>
// Line 102: This line performs part of the file's logic.
                    )}
// Line 103: Render a UI element in JSX.
                </section>

// Line 105: Render a UI element in JSX.
                <section className="games-section">
// Line 106: Render a UI element in JSX.
                    <div className="section-header">
// Line 107: Render a UI element in JSX.
                        <h2 className="section-title">Shared With Me</h2>
// Line 108: Render a UI element in JSX.
                        <Link to="/games/shared" className="section-link">View all</Link>
// Line 109: Render a UI element in JSX.
                    </div>

// Line 111: This line performs part of the file's logic.
                    {sharedGames.length === 0 ? (
// Line 112: Render a UI element in JSX.
                        <div className="empty-state">
// Line 113: Render a UI element in JSX.
                            <p>No games have been shared with you yet.</p>
// Line 114: Render a UI element in JSX.
                            <Link to="/friends" className="btn btn-outline">
// Line 115: This line performs part of the file's logic.
                                Add friends to get started
// Line 116: Render a UI element in JSX.
                            </Link>
// Line 117: Render a UI element in JSX.
                        </div>
// Line 118: This line performs part of the file's logic.
                    ) : (
// Line 119: Render a UI element in JSX.
                        <div className="games-grid">
// Line 120: Loop over items to build a list of elements or data.
                            {sharedGames.slice(0, 4).map((game) => (
// Line 121: Render a UI element in JSX.
                                <GameCard key={game.id} game={game} showOwner />
// Line 122: This line performs part of the file's logic.
                            ))}
// Line 123: Render a UI element in JSX.
                        </div>
// Line 124: This line performs part of the file's logic.
                    )}
// Line 125: Render a UI element in JSX.
                </section>
// Line 126: Render a UI element in JSX.
            </div>
// Line 127: Render a UI element in JSX.
        </div>
// Line 128: This line performs part of the file's logic.
    );
// Line 129: This line performs part of the file's logic.
}

// Line 131: Export the main value so other files can import it.
export default DashboardPage;
