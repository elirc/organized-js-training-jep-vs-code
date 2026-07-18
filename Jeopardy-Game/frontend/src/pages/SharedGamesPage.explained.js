// Explained copy of: frontend/src/pages/SharedGamesPage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState, useEffect } from 'react';
// Line 2: Import a module or dependency used in this file.
import { gameApi } from '../api';
// Line 3: Import a module or dependency used in this file.
import LoadingSpinner from '../components/common/LoadingSpinner';
// Line 4: Import a module or dependency used in this file.
import GameCard from '../components/game/GameCard';
// Line 5: Import a module or dependency used in this file.
import './SharedGamesPage.css';

/**
 * Shared Games Page
 * Games shared with the current user
 */
// Line 11: Define a named function (often a React component or helper).
function SharedGamesPage() {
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
            const response = await gameApi.getSharedGames();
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

// Line 32: Start a conditional check to choose different logic.
    if (isLoading) {
// Line 33: Return a value (often JSX or data) from this function.
        return (
// Line 34: Render a UI element in JSX.
            <div className="container">
// Line 35: Render a UI element in JSX.
                <LoadingSpinner message="Loading shared games..." />
// Line 36: Render a UI element in JSX.
            </div>
// Line 37: This line performs part of the file's logic.
        );
// Line 38: This line performs part of the file's logic.
    }

// Line 40: Return a value (often JSX or data) from this function.
    return (
// Line 41: Render a UI element in JSX.
        <div className="container">
// Line 42: Render a UI element in JSX.
            <div className="shared-games-page animate-fadeIn">
// Line 43: Render a UI element in JSX.
                <header className="page-header">
// Line 44: Render a UI element in JSX.
                    <h1 className="page-title">Shared With Me</h1>
// Line 45: Render a UI element in JSX.
                    <p className="page-subtitle">Games your friends have shared with you</p>
// Line 46: Render a UI element in JSX.
                </header>

// Line 48: This line performs part of the file's logic.
                {error && (
// Line 49: Render a UI element in JSX.
                    <div className="error-banner">
// Line 50: This line performs part of the file's logic.
                        {error}
// Line 51: Render a UI element in JSX.
                        <button onClick={() => setError(null)}>Dismiss</button>
// Line 52: Render a UI element in JSX.
                    </div>
// Line 53: This line performs part of the file's logic.
                )}

// Line 55: This line performs part of the file's logic.
                {games.length === 0 ? (
// Line 56: Render a UI element in JSX.
                    <div className="empty-state">
// Line 57: Render a UI element in JSX.
                        <h2>No Shared Games</h2>
// Line 58: Render a UI element in JSX.
                        <p>When friends share games with you, they'll appear here.</p>
// Line 59: Render a UI element in JSX.
                    </div>
// Line 60: This line performs part of the file's logic.
                ) : (
// Line 61: Render a UI element in JSX.
                    <div className="games-grid">
// Line 62: Loop over items to build a list of elements or data.
                        {games.map((game) => (
// Line 63: Render a UI element in JSX.
                            <GameCard
// Line 64: This line performs part of the file's logic.
                                key={game.id}
// Line 65: This line performs part of the file's logic.
                                game={game}
// Line 66: This line performs part of the file's logic.
                                showOwner
// Line 67: This line performs part of the file's logic.
                                showEdit={game.canEdit}
// Line 68: This line performs part of the file's logic.
                            />
// Line 69: This line performs part of the file's logic.
                        ))}
// Line 70: Render a UI element in JSX.
                    </div>
// Line 71: This line performs part of the file's logic.
                )}
// Line 72: Render a UI element in JSX.
            </div>
// Line 73: Render a UI element in JSX.
        </div>
// Line 74: This line performs part of the file's logic.
    );
// Line 75: This line performs part of the file's logic.
}

// Line 77: Export the main value so other files can import it.
export default SharedGamesPage;

