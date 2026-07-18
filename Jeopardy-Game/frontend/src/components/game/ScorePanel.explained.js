// Explained copy of: frontend/src/components/game/ScorePanel.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import './ScorePanel.css';

/**
 * Score Panel Component
 * Displays all player scores
 */
// Line 7: Define a named function (often a React component or helper).
function ScorePanel({ players }) {
    // Sort players by display order
// Line 9: Define a variable or constant for later use.
    const sortedPlayers = [...players].sort((a, b) => a.displayOrder - b.displayOrder);

// Line 11: Define a variable or constant for later use.
    const formatScore = (score) => {
// Line 12: Define a variable or constant for later use.
        const prefix = score < 0 ? '-$' : '$';
// Line 13: Return a value (often JSX or data) from this function.
        return `${prefix}${Math.abs(score).toLocaleString()}`;
// Line 14: This line performs part of the file's logic.
    };

// Line 16: Return a value (often JSX or data) from this function.
    return (
// Line 17: Render a UI element in JSX.
        <div className="score-panel">
// Line 18: Loop over items to build a list of elements or data.
            {sortedPlayers.map((player) => (
// Line 19: Render a UI element in JSX.
                <div key={player.id} className="player-score-card">
// Line 20: Render a UI element in JSX.
                    <div className="player-name-label">{player.name}</div>
// Line 21: Render a UI element in JSX.
                    <div className={`player-score ${player.score < 0 ? 'negative' : ''}`}>
// Line 22: This line performs part of the file's logic.
                        {formatScore(player.score)}
// Line 23: Render a UI element in JSX.
                    </div>
// Line 24: Render a UI element in JSX.
                </div>
// Line 25: This line performs part of the file's logic.
            ))}
// Line 26: Render a UI element in JSX.
        </div>
// Line 27: This line performs part of the file's logic.
    );
// Line 28: This line performs part of the file's logic.
}

// Line 30: Export the main value so other files can import it.
export default ScorePanel;
