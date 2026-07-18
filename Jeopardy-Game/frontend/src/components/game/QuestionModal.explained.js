// Explained copy of: frontend/src/components/game/QuestionModal.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState, useEffect } from 'react';
// Line 2: Import a module or dependency used in this file.
import './QuestionModal.css';

/**
 * Question Modal Component
 * Displays the clue, reveals the answer after a delay, and handles judging.
 */
// Line 8: Define a named function (often a React component or helper).
function QuestionModal({ question, players, onClose, onCorrect, onIncorrect, onSkip }) {
// Line 9: Define a variable or constant for later use.
    const [answerRevealed, setAnswerRevealed] = useState(false);
// Line 10: Define a variable or constant for later use.
    const [selectedPlayer, setSelectedPlayer] = useState(null);
// Line 11: Define a variable or constant for later use.
    const [incorrectPlayers, setIncorrectPlayers] = useState([]);

// Line 13: Set up a side effect that runs after render.
    useEffect(() => {
// Line 14: Define a variable or constant for later use.
        const timer = setTimeout(() => {
// Line 15: This line performs part of the file's logic.
            setAnswerRevealed(true);
// Line 16: This line performs part of the file's logic.
        }, 3000);

// Line 18: Return a value (often JSX or data) from this function.
        return () => clearTimeout(timer);
// Line 19: This line performs part of the file's logic.
    }, []);

// Line 21: Define a variable or constant for later use.
    const handleCorrect = () => {
// Line 22: Start a conditional check to choose different logic.
        if (selectedPlayer) {
// Line 23: This line performs part of the file's logic.
            onCorrect(selectedPlayer);
// Line 24: This line performs part of the file's logic.
        }
// Line 25: This line performs part of the file's logic.
    };

// Line 27: Define a variable or constant for later use.
    const handleIncorrect = () => {
// Line 28: Start a conditional check to choose different logic.
        if (selectedPlayer) {
// Line 29: This line performs part of the file's logic.
            onIncorrect(selectedPlayer);
// Line 30: This line performs part of the file's logic.
            setIncorrectPlayers([...incorrectPlayers, selectedPlayer]);
// Line 31: This line performs part of the file's logic.
            setSelectedPlayer(null);
// Line 32: This line performs part of the file's logic.
        }
// Line 33: This line performs part of the file's logic.
    };

// Line 35: Define a variable or constant for later use.
    const handleRevealEarly = () => {
// Line 36: This line performs part of the file's logic.
        setAnswerRevealed(true);
// Line 37: This line performs part of the file's logic.
    };

// Line 39: Define a variable or constant for later use.
    const handleSkipAndClose = () => {
// Line 40: Start a conditional check to choose different logic.
        if (onSkip) {
// Line 41: This line performs part of the file's logic.
            onSkip();
// Line 42: This line performs part of the file's logic.
        } else {
// Line 43: This line performs part of the file's logic.
            onClose();
// Line 44: This line performs part of the file's logic.
        }
// Line 45: This line performs part of the file's logic.
    };

// Line 47: Define a variable or constant for later use.
    const availablePlayers = players.filter(
// Line 48: This line performs part of the file's logic.
        (player) => !incorrectPlayers.includes(player.id)
// Line 49: This line performs part of the file's logic.
    );

// Line 51: Define a variable or constant for later use.
    const allPlayersExhausted = availablePlayers.length === 0;

// Line 53: Return a value (often JSX or data) from this function.
    return (
// Line 54: Render a UI element in JSX.
        <div className="modal-overlay" onClick={handleSkipAndClose}>
// Line 55: Render a UI element in JSX.
            <div className="question-modal animate-scaleIn" onClick={(e) => e.stopPropagation()}>
// Line 56: Render a UI element in JSX.
                <div className="modal-header">
// Line 57: Render a UI element in JSX.
                    <span className="modal-points">${question.pointValue}</span>
// Line 58: This line performs part of the file's logic.
                    {question.isDailyDouble && (
// Line 59: Render a UI element in JSX.
                        <span className="daily-double-badge">DAILY DOUBLE!</span>
// Line 60: This line performs part of the file's logic.
                    )}
// Line 61: Render a UI element in JSX.
                    <button className="modal-close-btn" onClick={handleSkipAndClose}>Close</button>
// Line 62: Render a UI element in JSX.
                </div>

// Line 64: Render a UI element in JSX.
                <div className="clue-container">
// Line 65: Render a UI element in JSX.
                    <p className="clue-text">{question.clueText}</p>
// Line 66: Render a UI element in JSX.
                </div>

// Line 68: This line performs part of the file's logic.
                {answerRevealed ? (
// Line 69: Render a UI element in JSX.
                    <div className="answer-container animate-fadeIn">
// Line 70: Render a UI element in JSX.
                        <p className="answer-label">Answer:</p>
// Line 71: Render a UI element in JSX.
                        <p className="answer-text">{question.answer}</p>
// Line 72: Render a UI element in JSX.
                    </div>
// Line 73: This line performs part of the file's logic.
                ) : (
// Line 74: Render a UI element in JSX.
                    <div className="answer-countdown">
// Line 75: Render a UI element in JSX.
                        <button
// Line 76: This line performs part of the file's logic.
                            className="btn btn-outline btn-sm"
// Line 77: This line performs part of the file's logic.
                            onClick={handleRevealEarly}
// Line 78: This line performs part of the file's logic.
                        >
// Line 79: This line performs part of the file's logic.
                            Reveal Answer
// Line 80: Render a UI element in JSX.
                        </button>
// Line 81: Render a UI element in JSX.
                    </div>
// Line 82: This line performs part of the file's logic.
                )}

// Line 84: This line performs part of the file's logic.
                {!allPlayersExhausted && (
// Line 85: Render a UI element in JSX.
                    <div className="player-selection">
// Line 86: Render a UI element in JSX.
                        <p className="selection-label">Who buzzed in?</p>
// Line 87: Render a UI element in JSX.
                        <div className="player-buttons">
// Line 88: Loop over items to build a list of elements or data.
                            {availablePlayers.map((player) => (
// Line 89: Render a UI element in JSX.
                                <button
// Line 90: This line performs part of the file's logic.
                                    key={player.id}
// Line 91: This line performs part of the file's logic.
                                    className={`player-btn ${selectedPlayer === player.id ? 'selected' : ''}`}
// Line 92: This line performs part of the file's logic.
                                    onClick={() => setSelectedPlayer(player.id)}
// Line 93: This line performs part of the file's logic.
                                    style={{ borderColor: player.color }}
// Line 94: This line performs part of the file's logic.
                                >
// Line 95: This line performs part of the file's logic.
                                    {player.name}
// Line 96: Render a UI element in JSX.
                                </button>
// Line 97: This line performs part of the file's logic.
                            ))}
// Line 98: Render a UI element in JSX.
                        </div>
// Line 99: This line performs part of the file's logic.
                        {incorrectPlayers.length > 0 && (
// Line 100: Render a UI element in JSX.
                            <p className="eliminated-notice">
// Line 101: This line performs part of the file's logic.
                                {incorrectPlayers.length} player(s) already tried
// Line 102: Render a UI element in JSX.
                            </p>
// Line 103: This line performs part of the file's logic.
                        )}
// Line 104: Render a UI element in JSX.
                    </div>
// Line 105: This line performs part of the file's logic.
                )}

// Line 107: This line performs part of the file's logic.
                {allPlayersExhausted && (
// Line 108: Render a UI element in JSX.
                    <div className="no-winner-notice">
// Line 109: Render a UI element in JSX.
                        <p>No one got it right!</p>
// Line 110: Render a UI element in JSX.
                    </div>
// Line 111: This line performs part of the file's logic.
                )}

// Line 113: Render a UI element in JSX.
                <div className="modal-actions">
// Line 114: This line performs part of the file's logic.
                    {selectedPlayer && (
// Line 115: Render a UI element in JSX.
                        <>
// Line 116: Render a UI element in JSX.
                            <button className="btn btn-correct" onClick={handleCorrect}>
// Line 117: This line performs part of the file's logic.
                                Correct
// Line 118: Render a UI element in JSX.
                            </button>
// Line 119: Render a UI element in JSX.
                            <button className="btn btn-incorrect" onClick={handleIncorrect}>
// Line 120: This line performs part of the file's logic.
                                Incorrect
// Line 121: Render a UI element in JSX.
                            </button>
// Line 122: Render a UI element in JSX.
                        </>
// Line 123: This line performs part of the file's logic.
                    )}

// Line 125: Render a UI element in JSX.
                    <button className="btn btn-gold" onClick={handleSkipAndClose}>
// Line 126: This line performs part of the file's logic.
                        {allPlayersExhausted ? 'Continue (No Winner)' : 'Skip Question'}
// Line 127: Render a UI element in JSX.
                    </button>
// Line 128: Render a UI element in JSX.
                </div>
// Line 129: Render a UI element in JSX.
            </div>
// Line 130: Render a UI element in JSX.
        </div>
// Line 131: This line performs part of the file's logic.
    );
// Line 132: This line performs part of the file's logic.
}

// Line 134: Export the main value so other files can import it.
export default QuestionModal;
