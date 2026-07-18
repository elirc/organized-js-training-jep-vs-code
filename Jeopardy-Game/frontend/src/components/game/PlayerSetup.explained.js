// Explained copy of: frontend/src/components/game/PlayerSetup.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState } from 'react';
// Line 2: Import a module or dependency used in this file.
import './PlayerSetup.css';

/**
 * Player Setup Component
 * Add and manage players before starting a game
 */
// Line 8: Define a named function (often a React component or helper).
function PlayerSetup({ players, onAddPlayer, onRemovePlayer }) {
// Line 9: Define a variable or constant for later use.
    const [newPlayerName, setNewPlayerName] = useState('');

// Line 11: Define a variable or constant for later use.
    const handleSubmit = (e) => {
// Line 12: This line performs part of the file's logic.
        e.preventDefault();
// Line 13: Start a conditional check to choose different logic.
        if (newPlayerName.trim()) {
// Line 14: This line performs part of the file's logic.
            onAddPlayer(newPlayerName.trim());
// Line 15: This line performs part of the file's logic.
            setNewPlayerName('');
// Line 16: This line performs part of the file's logic.
        }
// Line 17: This line performs part of the file's logic.
    };

// Line 19: Return a value (often JSX or data) from this function.
    return (
// Line 20: Render a UI element in JSX.
        <div className="player-setup">
// Line 21: Render a UI element in JSX.
            <h2 className="section-title">Players</h2>

// Line 23: Render a UI element in JSX.
            <form onSubmit={handleSubmit} className="add-player-form">
// Line 24: Render a UI element in JSX.
                <input
// Line 25: This line performs part of the file's logic.
                    type="text"
// Line 26: This line performs part of the file's logic.
                    className="input"
// Line 27: This line performs part of the file's logic.
                    value={newPlayerName}
// Line 28: This line performs part of the file's logic.
                    onChange={(e) => setNewPlayerName(e.target.value)}
// Line 29: This line performs part of the file's logic.
                    placeholder="Enter player name"
// Line 30: This line performs part of the file's logic.
                    maxLength={50}
// Line 31: This line performs part of the file's logic.
                />
// Line 32: Render a UI element in JSX.
                <button type="submit" className="btn btn-primary" disabled={!newPlayerName.trim()}>
// Line 33: This line performs part of the file's logic.
                    Add Player
// Line 34: Render a UI element in JSX.
                </button>
// Line 35: Render a UI element in JSX.
            </form>

// Line 37: This line performs part of the file's logic.
            {players.length === 0 ? (
// Line 38: Render a UI element in JSX.
                <p className="text-muted text-center">No players added yet</p>
// Line 39: This line performs part of the file's logic.
            ) : (
// Line 40: Render a UI element in JSX.
                <ul className="player-list">
// Line 41: Loop over items to build a list of elements or data.
                    {players.map((player, index) => (
// Line 42: Render a UI element in JSX.
                        <li key={player.id} className="player-item">
// Line 43: Render a UI element in JSX.
                            <div className="player-info">
// Line 44: Render a UI element in JSX.
                                <span className="player-number">{index + 1}</span>
// Line 45: Render a UI element in JSX.
                                <span className="player-name">{player.name}</span>
// Line 46: Render a UI element in JSX.
                            </div>
// Line 47: Render a UI element in JSX.
                            <button
// Line 48: This line performs part of the file's logic.
                                className="btn-remove"
// Line 49: This line performs part of the file's logic.
                                onClick={() => onRemovePlayer(player.id)}
// Line 50: This line performs part of the file's logic.
                                aria-label={`Remove ${player.name}`}
// Line 51: This line performs part of the file's logic.
                            >
// Line 52: This line performs part of the file's logic.
                                Remove
// Line 53: Render a UI element in JSX.
                            </button>
// Line 54: Render a UI element in JSX.
                        </li>
// Line 55: This line performs part of the file's logic.
                    ))}
// Line 56: Render a UI element in JSX.
                </ul>
// Line 57: This line performs part of the file's logic.
            )}

// Line 59: Render a UI element in JSX.
            <p className="player-count">
// Line 60: This line performs part of the file's logic.
                {players.length} player{players.length !== 1 ? 's' : ''} added
// Line 61: Render a UI element in JSX.
            </p>
// Line 62: Render a UI element in JSX.
        </div>
// Line 63: This line performs part of the file's logic.
    );
// Line 64: This line performs part of the file's logic.
}

// Line 66: Export the main value so other files can import it.
export default PlayerSetup;
