// Explained copy of: frontend/src/pages/GameSetupPage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState, useEffect } from 'react';
// Line 2: Import a module or dependency used in this file.
import { useParams, useNavigate, Link } from 'react-router-dom';
// Line 3: Import a module or dependency used in this file.
import { gameApi, sessionApi } from '../api';
// Line 4: Import a module or dependency used in this file.
import { useGame } from '../context/GameContext';
// Line 5: Import a module or dependency used in this file.
import LoadingSpinner from '../components/common/LoadingSpinner';
// Line 6: Import a module or dependency used in this file.
import './GameSetupPage.css';

/**
 * Game Setup Page
 * Add players before starting the game
 */
// Line 12: Define a named function (often a React component or helper).
function GameSetupPage() {
// Line 13: Define a variable or constant for later use.
    const { gameId } = useParams();
// Line 14: Define a variable or constant for later use.
    const navigate = useNavigate();
// Line 15: Define a variable or constant for later use.
    const { actions } = useGame();

// Line 17: Define a variable or constant for later use.
    const [game, setGame] = useState(null);
// Line 18: Define a variable or constant for later use.
    const [session, setSession] = useState(null);
// Line 19: Define a variable or constant for later use.
    const [players, setPlayers] = useState([]);
// Line 20: Define a variable or constant for later use.
    const [newPlayerName, setNewPlayerName] = useState('');
// Line 21: Define a variable or constant for later use.
    const [isLoading, setIsLoading] = useState(true);
// Line 22: Define a variable or constant for later use.
    const [isStarting, setIsStarting] = useState(false);
// Line 23: Define a variable or constant for later use.
    const [error, setError] = useState(null);

// Line 25: Set up a side effect that runs after render.
    useEffect(() => {
// Line 26: This line performs part of the file's logic.
        loadGame();
// Line 27: This line performs part of the file's logic.
    }, [gameId]);

// Line 29: Define a variable or constant for later use.
    const loadGame = async () => {
// Line 30: This line performs part of the file's logic.
        try {
// Line 31: This line performs part of the file's logic.
            setIsLoading(true);
// Line 32: Define a variable or constant for later use.
            const response = await gameApi.getById(gameId);
// Line 33: This line performs part of the file's logic.
            setGame(response.data);
// Line 34: This line performs part of the file's logic.
        } catch (err) {
// Line 35: This line performs part of the file's logic.
            setError(err.message);
// Line 36: This line performs part of the file's logic.
        } finally {
// Line 37: This line performs part of the file's logic.
            setIsLoading(false);
// Line 38: This line performs part of the file's logic.
        }
// Line 39: This line performs part of the file's logic.
    };

// Line 41: Define a variable or constant for later use.
    const handleAddPlayer = async () => {
// Line 42: Define a variable or constant for later use.
        const name = newPlayerName.trim();
// Line 43: Start a conditional check to choose different logic.
        if (!name) return;

// Line 45: This line performs part of the file's logic.
        try {
// Line 46: Start a conditional check to choose different logic.
            if (!session) {
// Line 47: Define a variable or constant for later use.
                const sessionResponse = await sessionApi.create(gameId);
// Line 48: This line performs part of the file's logic.
                setSession(sessionResponse.data);

// Line 50: Define a variable or constant for later use.
                const playerResponse = await sessionApi.addPlayer(
// Line 51: This line performs part of the file's logic.
                    sessionResponse.data.id,
// Line 52: This line performs part of the file's logic.
                    { name }
// Line 53: This line performs part of the file's logic.
                );
// Line 54: This line performs part of the file's logic.
                setPlayers([playerResponse.data]);
// Line 55: This line performs part of the file's logic.
            } else {
// Line 56: Define a variable or constant for later use.
                const playerResponse = await sessionApi.addPlayer(session.id, { name });
// Line 57: This line performs part of the file's logic.
                setPlayers([...players, playerResponse.data]);
// Line 58: This line performs part of the file's logic.
            }

// Line 60: This line performs part of the file's logic.
            setNewPlayerName('');
// Line 61: This line performs part of the file's logic.
        } catch (err) {
// Line 62: This line performs part of the file's logic.
            setError(err.message);
// Line 63: This line performs part of the file's logic.
        }
// Line 64: This line performs part of the file's logic.
    };

// Line 66: Define a variable or constant for later use.
    const handleRemovePlayer = async (playerId) => {
// Line 67: This line performs part of the file's logic.
        try {
// Line 68: This line performs part of the file's logic.
            await sessionApi.removePlayer(session.id, playerId);
// Line 69: This line performs part of the file's logic.
            setPlayers(players.filter((p) => p.id !== playerId));
// Line 70: This line performs part of the file's logic.
        } catch (err) {
// Line 71: This line performs part of the file's logic.
            setError(err.message);
// Line 72: This line performs part of the file's logic.
        }
// Line 73: This line performs part of the file's logic.
    };

// Line 75: Define a variable or constant for later use.
    const handleKeyPress = (e) => {
// Line 76: Start a conditional check to choose different logic.
        if (e.key === 'Enter') {
// Line 77: This line performs part of the file's logic.
            handleAddPlayer();
// Line 78: This line performs part of the file's logic.
        }
// Line 79: This line performs part of the file's logic.
    };

// Line 81: Define a variable or constant for later use.
    const handleStartGame = async () => {
// Line 82: Start a conditional check to choose different logic.
        if (players.length < 1) {
// Line 83: This line performs part of the file's logic.
            setError('Add at least one player to start');
// Line 84: Return a value (often JSX or data) from this function.
            return;
// Line 85: This line performs part of the file's logic.
        }

// Line 87: This line performs part of the file's logic.
        try {
// Line 88: This line performs part of the file's logic.
            setIsStarting(true);
// Line 89: This line performs part of the file's logic.
            await sessionApi.start(session.id);
// Line 90: This line performs part of the file's logic.
            actions.setCurrentGame(game);
// Line 91: This line performs part of the file's logic.
            actions.setSession(session);
// Line 92: This line performs part of the file's logic.
            actions.setPlayers(players);
// Line 93: This line performs part of the file's logic.
            navigate(`/play/${session.id}`);
// Line 94: This line performs part of the file's logic.
        } catch (err) {
// Line 95: This line performs part of the file's logic.
            setError(err.message);
// Line 96: This line performs part of the file's logic.
            setIsStarting(false);
// Line 97: This line performs part of the file's logic.
        }
// Line 98: This line performs part of the file's logic.
    };

// Line 100: Start a conditional check to choose different logic.
    if (isLoading) {
// Line 101: Return a value (often JSX or data) from this function.
        return (
// Line 102: Render a UI element in JSX.
            <div className="container">
// Line 103: Render a UI element in JSX.
                <LoadingSpinner message="Loading game..." />
// Line 104: Render a UI element in JSX.
            </div>
// Line 105: This line performs part of the file's logic.
        );
// Line 106: This line performs part of the file's logic.
    }

// Line 108: Start a conditional check to choose different logic.
    if (!game) {
// Line 109: Return a value (often JSX or data) from this function.
        return (
// Line 110: Render a UI element in JSX.
            <div className="container">
// Line 111: Render a UI element in JSX.
                <div className="error-state">
// Line 112: Render a UI element in JSX.
                    <h2>{error ? 'Unable to Load Game' : 'Game Not Found'}</h2>
// Line 113: Render a UI element in JSX.
                    <p>{error || 'The requested game could not be found.'}</p>
// Line 114: Render a UI element in JSX.
                    <Link to="/dashboard" className="btn btn-primary">
// Line 115: This line performs part of the file's logic.
                        Go to Dashboard
// Line 116: Render a UI element in JSX.
                    </Link>
// Line 117: Render a UI element in JSX.
                </div>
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
            <div className="setup-page animate-fadeIn">
// Line 125: Render a UI element in JSX.
                <header className="page-header">
// Line 126: Render a UI element in JSX.
                    <h1 className="page-title">{game.title}</h1>
// Line 127: Render a UI element in JSX.
                    <p className="page-subtitle">Add players to begin</p>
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

// Line 137: Render a UI element in JSX.
                <div className="setup-content">
// Line 138: Render a UI element in JSX.
                    <div className="add-player-section">
// Line 139: Render a UI element in JSX.
                        <h2>Add Players</h2>
// Line 140: Render a UI element in JSX.
                        <div className="add-player-form">
// Line 141: Render a UI element in JSX.
                            <input
// Line 142: This line performs part of the file's logic.
                                type="text"
// Line 143: This line performs part of the file's logic.
                                className="input"
// Line 144: This line performs part of the file's logic.
                                placeholder="Enter player name"
// Line 145: This line performs part of the file's logic.
                                value={newPlayerName}
// Line 146: This line performs part of the file's logic.
                                onChange={(e) => setNewPlayerName(e.target.value)}
// Line 147: This line performs part of the file's logic.
                                onKeyPress={handleKeyPress}
// Line 148: This line performs part of the file's logic.
                                maxLength={20}
// Line 149: This line performs part of the file's logic.
                            />
// Line 150: Render a UI element in JSX.
                            <button
// Line 151: This line performs part of the file's logic.
                                className="btn btn-gold"
// Line 152: This line performs part of the file's logic.
                                onClick={handleAddPlayer}
// Line 153: This line performs part of the file's logic.
                                disabled={!newPlayerName.trim()}
// Line 154: This line performs part of the file's logic.
                            >
// Line 155: This line performs part of the file's logic.
                                Add
// Line 156: Render a UI element in JSX.
                            </button>
// Line 157: Render a UI element in JSX.
                        </div>
// Line 158: Render a UI element in JSX.
                    </div>

// Line 160: Render a UI element in JSX.
                    <div className="players-section">
// Line 161: Render a UI element in JSX.
                        <h2>Players ({players.length})</h2>
// Line 162: This line performs part of the file's logic.
                        {players.length === 0 ? (
// Line 163: Render a UI element in JSX.
                            <div className="empty-players">
// Line 164: Render a UI element in JSX.
                                <p>No players added yet</p>
// Line 165: Render a UI element in JSX.
                            </div>
// Line 166: This line performs part of the file's logic.
                        ) : (
// Line 167: Render a UI element in JSX.
                            <div className="players-list">
// Line 168: Loop over items to build a list of elements or data.
                                {players.map((player, index) => (
// Line 169: Render a UI element in JSX.
                                    <div
// Line 170: This line performs part of the file's logic.
                                        key={player.id}
// Line 171: This line performs part of the file's logic.
                                        className="player-card"
// Line 172: This line performs part of the file's logic.
                                        style={{ borderLeftColor: player.color }}
// Line 173: This line performs part of the file's logic.
                                    >
// Line 174: Render a UI element in JSX.
                                        <span className="player-number">{index + 1}</span>
// Line 175: Render a UI element in JSX.
                                        <span className="player-name">{player.name}</span>
// Line 176: Render a UI element in JSX.
                                        <button
// Line 177: This line performs part of the file's logic.
                                            className="remove-btn"
// Line 178: This line performs part of the file's logic.
                                            onClick={() => handleRemovePlayer(player.id)}
// Line 179: This line performs part of the file's logic.
                                        >
// Line 180: This line performs part of the file's logic.
                                            Remove
// Line 181: Render a UI element in JSX.
                                        </button>
// Line 182: Render a UI element in JSX.
                                    </div>
// Line 183: This line performs part of the file's logic.
                                ))}
// Line 184: Render a UI element in JSX.
                            </div>
// Line 185: This line performs part of the file's logic.
                        )}
// Line 186: Render a UI element in JSX.
                    </div>

// Line 188: Render a UI element in JSX.
                    <div className="setup-actions">
// Line 189: Render a UI element in JSX.
                        <Link to="/dashboard" className="btn btn-outline">
// Line 190: This line performs part of the file's logic.
                            Cancel
// Line 191: Render a UI element in JSX.
                        </Link>
// Line 192: Render a UI element in JSX.
                        <button
// Line 193: This line performs part of the file's logic.
                            className="btn btn-gold btn-lg"
// Line 194: This line performs part of the file's logic.
                            onClick={handleStartGame}
// Line 195: This line performs part of the file's logic.
                            disabled={players.length === 0 || isStarting}
// Line 196: This line performs part of the file's logic.
                        >
// Line 197: This line performs part of the file's logic.
                            {isStarting ? 'Starting...' : `Start Game (${players.length} players)`}
// Line 198: Render a UI element in JSX.
                        </button>
// Line 199: Render a UI element in JSX.
                    </div>
// Line 200: Render a UI element in JSX.
                </div>
// Line 201: Render a UI element in JSX.
            </div>
// Line 202: Render a UI element in JSX.
        </div>
// Line 203: This line performs part of the file's logic.
    );
// Line 204: This line performs part of the file's logic.
}

// Line 206: Export the main value so other files can import it.
export default GameSetupPage;
