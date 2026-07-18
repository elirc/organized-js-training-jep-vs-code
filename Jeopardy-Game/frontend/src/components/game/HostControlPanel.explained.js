// Explained copy of: frontend/src/components/game/HostControlPanel.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import './HostControlPanel.css';

/**
 * Host Control Panel Component
 * Controls for the game host
 */
// Line 7: Define a named function (often a React component or helper).
function HostControlPanel({ players, onEndGame }) {
// Line 8: Return a value (often JSX or data) from this function.
    return (
// Line 9: Render a UI element in JSX.
        <div className="host-control-panel">
// Line 10: Render a UI element in JSX.
            <div className="control-section">
// Line 11: Render a UI element in JSX.
                <h3>Host Controls</h3>
// Line 12: Render a UI element in JSX.
                <div className="control-buttons">
// Line 13: Render a UI element in JSX.
                    <button
// Line 14: This line performs part of the file's logic.
                        className="btn btn-outline btn-sm"
// Line 15: This line performs part of the file's logic.
                        onClick={() => {
// Line 16: Start a conditional check to choose different logic.
                            if (confirm('Are you sure you want to end the game?')) {
// Line 17: This line performs part of the file's logic.
                                onEndGame();
// Line 18: This line performs part of the file's logic.
                            }
// Line 19: This line performs part of the file's logic.
                        }}
// Line 20: This line performs part of the file's logic.
                    >
// Line 21: This line performs part of the file's logic.
                        End Game
// Line 22: Render a UI element in JSX.
                    </button>
// Line 23: Render a UI element in JSX.
                </div>
// Line 24: Render a UI element in JSX.
            </div>
// Line 25: Render a UI element in JSX.
        </div>
// Line 26: This line performs part of the file's logic.
    );
// Line 27: This line performs part of the file's logic.
}

// Line 29: Export the main value so other files can import it.
export default HostControlPanel;
