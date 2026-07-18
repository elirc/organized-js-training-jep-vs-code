// Explained copy of: frontend/src/pages/MyGamesPage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState, useEffect } from 'react';
// Line 2: Import a module or dependency used in this file.
import { Link } from 'react-router-dom';
// Line 3: Import a module or dependency used in this file.
import { gameApi } from '../api';
// Line 4: Import a module or dependency used in this file.
import LoadingSpinner from '../components/common/LoadingSpinner';
// Line 5: Import a module or dependency used in this file.
import GameCard from '../components/game/GameCard';
// Line 6: Import a module or dependency used in this file.
import './MyGamesPage.css';

/**
 * My Games Page
 * List of user's own games
 */
// Line 12: Define a named function (often a React component or helper).
function MyGamesPage() {
// Line 13: Define a variable or constant for later use.
    const [games, setGames] = useState([]);
// Line 14: Define a variable or constant for later use.
    const [isLoading, setIsLoading] = useState(true);
// Line 15: Define a variable or constant for later use.
    const [error, setError] = useState(null);

// Line 17: Set up a side effect that runs after render.
    useEffect(() => {
// Line 18: This line performs part of the file's logic.
        loadGames();
// Line 19: This line performs part of the file's logic.
    }, []);

// Line 21: Define a variable or constant for later use.
    const loadGames = async () => {
// Line 22: This line performs part of the file's logic.
        try {
// Line 23: This line performs part of the file's logic.
            setIsLoading(true);
// Line 24: Define a variable or constant for later use.
            const response = await gameApi.getMyGames();
// Line 25: This line performs part of the file's logic.
            setGames(response.data || []);
// Line 26: This line performs part of the file's logic.
        } catch (err) {
// Line 27: This line performs part of the file's logic.
            setError(err.message);
// Line 28: This line performs part of the file's logic.
        } finally {
// Line 29: This line performs part of the file's logic.
            setIsLoading(false);
// Line 30: This line performs part of the file's logic.
        }
// Line 31: This line performs part of the file's logic.
    };

// Line 33: Define a variable or constant for later use.
    const handleDelete = async (gameId) => {
// Line 34: Start a conditional check to choose different logic.
        if (!confirm('Are you sure you want to delete this game?')) return;

// Line 36: This line performs part of the file's logic.
        try {
// Line 37: This line performs part of the file's logic.
            await gameApi.delete(gameId);
// Line 38: This line performs part of the file's logic.
            setGames(games.filter((g) => g.id !== gameId));
// Line 39: This line performs part of the file's logic.
        } catch (err) {
// Line 40: This line performs part of the file's logic.
            setError(err.message);
// Line 41: This line performs part of the file's logic.
        }
// Line 42: This line performs part of the file's logic.
    };

// Line 44: Start a conditional check to choose different logic.
    if (isLoading) {
// Line 45: Return a value (often JSX or data) from this function.
        return (
// Line 46: Render a UI element in JSX.
            <div className="container">
// Line 47: Render a UI element in JSX.
                <LoadingSpinner message="Loading your games..." />
// Line 48: Render a UI element in JSX.
            </div>
// Line 49: This line performs part of the file's logic.
        );
// Line 50: This line performs part of the file's logic.
    }

// Line 52: Return a value (often JSX or data) from this function.
    return (
// Line 53: Render a UI element in JSX.
        <div className="container">
// Line 54: Render a UI element in JSX.
            <div className="my-games-page animate-fadeIn">
// Line 55: Render a UI element in JSX.
                <header className="page-header">
// Line 56: Render a UI element in JSX.
                    <div>
// Line 57: Render a UI element in JSX.
                        <h1 className="page-title">My Games</h1>
// Line 58: Render a UI element in JSX.
                        <p className="page-subtitle">Games you've created</p>
// Line 59: Render a UI element in JSX.
                    </div>
// Line 60: Render a UI element in JSX.
                    <Link to="/games/new" className="btn btn-gold">
// Line 61: This line performs part of the file's logic.
                        + Create Game
// Line 62: Render a UI element in JSX.
                    </Link>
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

// Line 72: This line performs part of the file's logic.
                {games.length === 0 ? (
// Line 73: Render a UI element in JSX.
                    <div className="empty-state">
// Line 74: Render a UI element in JSX.
                        <h2>No Games Yet</h2>
// Line 75: Render a UI element in JSX.
                        <p>Create your first Jeopardy game to get started!</p>
// Line 76: Render a UI element in JSX.
                        <Link to="/games/new" className="btn btn-gold btn-lg">
// Line 77: This line performs part of the file's logic.
                            Create Game
// Line 78: Render a UI element in JSX.
                        </Link>
// Line 79: Render a UI element in JSX.
                    </div>
// Line 80: This line performs part of the file's logic.
                ) : (
// Line 81: Render a UI element in JSX.
                    <div className="games-grid">
// Line 82: Loop over items to build a list of elements or data.
                        {games.map((game) => (
// Line 83: Render a UI element in JSX.
                            <GameCard
// Line 84: This line performs part of the file's logic.
                                key={game.id}
// Line 85: This line performs part of the file's logic.
                                game={game}
// Line 86: This line performs part of the file's logic.
                                showEdit
// Line 87: This line performs part of the file's logic.
                                onDelete={() => handleDelete(game.id)}
// Line 88: This line performs part of the file's logic.
                            />
// Line 89: This line performs part of the file's logic.
                        ))}
// Line 90: Render a UI element in JSX.
                    </div>
// Line 91: This line performs part of the file's logic.
                )}
// Line 92: Render a UI element in JSX.
            </div>
// Line 93: Render a UI element in JSX.
        </div>
// Line 94: This line performs part of the file's logic.
    );
// Line 95: This line performs part of the file's logic.
}

// Line 97: Export the main value so other files can import it.
export default MyGamesPage;

