// Explained copy of: frontend/src/pages/GameManagementPage.jsx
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
import './GameManagementPage.css';

/**
 * Game Management Page
 * List and manage all games
 */
// Line 11: Define a named function (often a React component or helper).
function GameManagementPage() {
// Line 12: Define a variable or constant for later use.
    const [games, setGames] = useState([]);
// Line 13: Define a variable or constant for later use.
    const [isLoading, setIsLoading] = useState(true);
// Line 14: Define a variable or constant for later use.
    const [error, setError] = useState(null);

// Line 16: Set up a side effect that runs after render.
    useEffect(() => {
// Line 17: This line performs part of the file's logic.
        loadGames();
// Line 18: This line performs part of the file's logic.
    }, []);

// Line 20: Define a variable or constant for later use.
    const loadGames = async () => {
// Line 21: This line performs part of the file's logic.
        try {
// Line 22: This line performs part of the file's logic.
            setIsLoading(true);
// Line 23: Define a variable or constant for later use.
            const response = await gameApi.getAll();
// Line 24: This line performs part of the file's logic.
            setGames(response.data || []);
// Line 25: This line performs part of the file's logic.
        } catch (err) {
// Line 26: This line performs part of the file's logic.
            setError(err.message);
// Line 27: This line performs part of the file's logic.
        } finally {
// Line 28: This line performs part of the file's logic.
            setIsLoading(false);
// Line 29: This line performs part of the file's logic.
        }
// Line 30: This line performs part of the file's logic.
    };

// Line 32: Define a variable or constant for later use.
    const handleDeleteGame = async (gameId) => {
// Line 33: Start a conditional check to choose different logic.
        if (!confirm('Are you sure you want to delete this game?')) return;

// Line 35: This line performs part of the file's logic.
        try {
// Line 36: This line performs part of the file's logic.
            await gameApi.delete(gameId);
// Line 37: This line performs part of the file's logic.
            setGames(games.filter(g => g.id !== gameId));
// Line 38: This line performs part of the file's logic.
        } catch (err) {
// Line 39: This line performs part of the file's logic.
            setError(err.message);
// Line 40: This line performs part of the file's logic.
        }
// Line 41: This line performs part of the file's logic.
    };

// Line 43: Start a conditional check to choose different logic.
    if (isLoading) {
// Line 44: Return a value (often JSX or data) from this function.
        return (
// Line 45: Render a UI element in JSX.
            <div className="container">
// Line 46: Render a UI element in JSX.
                <LoadingSpinner message="Loading games..." />
// Line 47: Render a UI element in JSX.
            </div>
// Line 48: This line performs part of the file's logic.
        );
// Line 49: This line performs part of the file's logic.
    }

// Line 51: Return a value (often JSX or data) from this function.
    return (
// Line 52: Render a UI element in JSX.
        <div className="container">
// Line 53: Render a UI element in JSX.
            <div className="management-page animate-fadeIn">
// Line 54: Render a UI element in JSX.
                <header className="page-header">
// Line 55: Render a UI element in JSX.
                    <div className="header-row">
// Line 56: Render a UI element in JSX.
                        <div>
// Line 57: Render a UI element in JSX.
                            <h1 className="page-title">Manage Games</h1>
// Line 58: Render a UI element in JSX.
                            <p className="page-subtitle">Create, edit, and organize your games</p>
// Line 59: Render a UI element in JSX.
                        </div>
// Line 60: Render a UI element in JSX.
                        <Link to="/manage/new" className="btn btn-gold">
// Line 61: This line performs part of the file's logic.
                            + Create New Game
// Line 62: Render a UI element in JSX.
                        </Link>
// Line 63: Render a UI element in JSX.
                    </div>
// Line 64: Render a UI element in JSX.
                </header>

// Line 66: This line performs part of the file's logic.
                {error && (
// Line 67: Render a UI element in JSX.
                    <div className="error-banner">
// Line 68: This line performs part of the file's logic.
                        {error}
// Line 69: Render a UI element in JSX.
                        <button onClick={() => setError(null)}>Dismiss</button>
// Line 70: Render a UI element in JSX.
                    </div>
// Line 71: This line performs part of the file's logic.
                )}

// Line 73: This line performs part of the file's logic.
                {games.length === 0 ? (
// Line 74: Render a UI element in JSX.
                    <div className="empty-state">
// Line 75: Render a UI element in JSX.
                        <h2>No Games Yet</h2>
// Line 76: Render a UI element in JSX.
                        <p>Create your first Jeopardy game to get started!</p>
// Line 77: Render a UI element in JSX.
                        <Link to="/manage/new" className="btn btn-gold btn-lg">
// Line 78: This line performs part of the file's logic.
                            Create Your First Game
// Line 79: Render a UI element in JSX.
                        </Link>
// Line 80: Render a UI element in JSX.
                    </div>
// Line 81: This line performs part of the file's logic.
                ) : (
// Line 82: Render a UI element in JSX.
                    <div className="games-table">
// Line 83: Render a UI element in JSX.
                        <table>
// Line 84: Render a UI element in JSX.
                            <thead>
// Line 85: Render a UI element in JSX.
                                <tr>
// Line 86: Render a UI element in JSX.
                                    <th>Title</th>
// Line 87: Render a UI element in JSX.
                                    <th>Categories</th>
// Line 88: Render a UI element in JSX.
                                    <th>Created</th>
// Line 89: Render a UI element in JSX.
                                    <th>Actions</th>
// Line 90: Render a UI element in JSX.
                                </tr>
// Line 91: Render a UI element in JSX.
                            </thead>
// Line 92: Render a UI element in JSX.
                            <tbody>
// Line 93: Loop over items to build a list of elements or data.
                                {games.map((game) => (
// Line 94: Render a UI element in JSX.
                                    <tr key={game.id}>
// Line 95: Render a UI element in JSX.
                                        <td>
// Line 96: Render a UI element in JSX.
                                            <strong>{game.title}</strong>
// Line 97: This line performs part of the file's logic.
                                            {game.description && (
// Line 98: Render a UI element in JSX.
                                                <span className="game-description">{game.description}</span>
// Line 99: This line performs part of the file's logic.
                                            )}
// Line 100: Render a UI element in JSX.
                                        </td>
// Line 101: Render a UI element in JSX.
                                        <td>{game._count?.categories || 0}</td>
// Line 102: Render a UI element in JSX.
                                        <td>{new Date(game.createdAt).toLocaleDateString()}</td>
// Line 103: Render a UI element in JSX.
                                        <td>
// Line 104: Render a UI element in JSX.
                                            <div className="action-buttons">
// Line 105: Render a UI element in JSX.
                                                <Link
// Line 106: This line performs part of the file's logic.
                                                    to={`/manage/${game.id}`}
// Line 107: This line performs part of the file's logic.
                                                    className="btn btn-sm btn-outline"
// Line 108: This line performs part of the file's logic.
                                                >
// Line 109: This line performs part of the file's logic.
                                                    Edit
// Line 110: Render a UI element in JSX.
                                                </Link>
// Line 111: Render a UI element in JSX.
                                                <button
// Line 112: This line performs part of the file's logic.
                                                    className="btn btn-sm btn-outline danger"
// Line 113: This line performs part of the file's logic.
                                                    onClick={() => handleDeleteGame(game.id)}
// Line 114: This line performs part of the file's logic.
                                                >
// Line 115: This line performs part of the file's logic.
                                                    Delete
// Line 116: Render a UI element in JSX.
                                                </button>
// Line 117: Render a UI element in JSX.
                                            </div>
// Line 118: Render a UI element in JSX.
                                        </td>
// Line 119: Render a UI element in JSX.
                                    </tr>
// Line 120: This line performs part of the file's logic.
                                ))}
// Line 121: Render a UI element in JSX.
                            </tbody>
// Line 122: Render a UI element in JSX.
                        </table>
// Line 123: Render a UI element in JSX.
                    </div>
// Line 124: This line performs part of the file's logic.
                )}
// Line 125: Render a UI element in JSX.
            </div>
// Line 126: Render a UI element in JSX.
        </div>
// Line 127: This line performs part of the file's logic.
    );
// Line 128: This line performs part of the file's logic.
}

// Line 130: Export the main value so other files can import it.
export default GameManagementPage;
