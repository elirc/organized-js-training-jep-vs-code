// Explained copy of: frontend/src/pages/PublicGamesPage.jsx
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
import './PublicGamesPage.css';

/**
 * Public Games Page
 * Browse publicly available games
 */
// Line 11: Define a named function (often a React component or helper).
function PublicGamesPage() {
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
            const response = await gameApi.getPublicGames();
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
                <LoadingSpinner message="Loading public games..." />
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
            <div className="public-games-page animate-fadeIn">
// Line 43: Render a UI element in JSX.
                <header className="page-header">
// Line 44: Render a UI element in JSX.
                    <h1 className="page-title">Public Games</h1>
// Line 45: Render a UI element in JSX.
                    <p className="page-subtitle">Games shared by approved creators</p>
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
                        <h2>No Public Games</h2>
// Line 58: Render a UI element in JSX.
                        <p>Be the first approved creator to share a game.</p>
// Line 59: Render a UI element in JSX.
                    </div>
// Line 60: This line performs part of the file's logic.
                ) : (
// Line 61: Render a UI element in JSX.
                    <div className="games-grid">
// Line 62: Loop over items to build a list of elements or data.
                        {games.map((game) => (
// Line 63: Render a UI element in JSX.
                            <GameCard key={game.id} game={game} showOwner />
// Line 64: This line performs part of the file's logic.
                        ))}
// Line 65: Render a UI element in JSX.
                    </div>
// Line 66: This line performs part of the file's logic.
                )}
// Line 67: Render a UI element in JSX.
            </div>
// Line 68: Render a UI element in JSX.
        </div>
// Line 69: This line performs part of the file's logic.
    );
// Line 70: This line performs part of the file's logic.
}

// Line 72: Export the main value so other files can import it.
export default PublicGamesPage;

