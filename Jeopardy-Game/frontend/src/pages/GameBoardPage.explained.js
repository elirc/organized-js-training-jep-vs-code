// Explained copy of: frontend/src/pages/GameBoardPage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState, useEffect } from 'react';
// Line 2: Import a module or dependency used in this file.
import { useParams, useNavigate, Link } from 'react-router-dom';
// Line 3: Import a module or dependency used in this file.
import { sessionApi } from '../api';
// Line 4: Import a module or dependency used in this file.
import { useGame } from '../context/GameContext';
// Line 5: Import a module or dependency used in this file.
import GameBoard from '../components/game/GameBoard';
// Line 6: Import a module or dependency used in this file.
import ScorePanel from '../components/game/ScorePanel';
// Line 7: Import a module or dependency used in this file.
import QuestionModal from '../components/game/QuestionModal';
// Line 8: Import a module or dependency used in this file.
import HostControlPanel from '../components/game/HostControlPanel';
// Line 9: Import a module or dependency used in this file.
import LoadingSpinner from '../components/common/LoadingSpinner';
// Line 10: Import a module or dependency used in this file.
import './GameBoardPage.css';

/**
 * Game Board Page
 * Main gameplay interface
 */
// Line 16: Define a named function (often a React component or helper).
function GameBoardPage() {
// Line 17: Define a variable or constant for later use.
    const { sessionId } = useParams();
// Line 18: Define a variable or constant for later use.
    const navigate = useNavigate();
// Line 19: Define a variable or constant for later use.
    const { state, actions } = useGame();

// Line 21: Define a variable or constant for later use.
    const [isLoading, setIsLoading] = useState(true);
// Line 22: Define a variable or constant for later use.
    const [error, setError] = useState(null);
// Line 23: Define a variable or constant for later use.
    const [localAnswered, setLocalAnswered] = useState(new Set());

// Line 25: Set up a side effect that runs after render.
    useEffect(() => {
// Line 26: This line performs part of the file's logic.
        loadSession();
// Line 27: This line performs part of the file's logic.
    }, [sessionId]);

// Line 29: Define a variable or constant for later use.
    const loadSession = async () => {
// Line 30: This line performs part of the file's logic.
        try {
// Line 31: This line performs part of the file's logic.
            setIsLoading(true);
// Line 32: Define a variable or constant for later use.
            const response = await sessionApi.getById(sessionId);
// Line 33: Define a variable or constant for later use.
            const session = response.data;

// Line 35: This line performs part of the file's logic.
            actions.setSession(session);
// Line 36: This line performs part of the file's logic.
            actions.setCurrentGame(session.game);
// Line 37: This line performs part of the file's logic.
            actions.setPlayers(session.players);

// Line 39: Start a conditional check to choose different logic.
            if (session.answeredQuestionIds) {
// Line 40: This line performs part of the file's logic.
                setLocalAnswered(new Set(session.answeredQuestionIds));
// Line 41: This line performs part of the file's logic.
            }
// Line 42: This line performs part of the file's logic.
        } catch (err) {
// Line 43: This line performs part of the file's logic.
            setError(err.message);
// Line 44: This line performs part of the file's logic.
        } finally {
// Line 45: This line performs part of the file's logic.
            setIsLoading(false);
// Line 46: This line performs part of the file's logic.
        }
// Line 47: This line performs part of the file's logic.
    };

// Line 49: Define a variable or constant for later use.
    const handleQuestionSelect = (question) => {
// Line 50: This line performs part of the file's logic.
        actions.selectQuestion(question);
// Line 51: This line performs part of the file's logic.
    };

// Line 53: Define a variable or constant for later use.
    const handleCloseQuestion = async () => {
// Line 54: Define a variable or constant for later use.
        const question = state.selectedQuestion;
// Line 55: Start a conditional check to choose different logic.
        if (question) {
// Line 56: This line performs part of the file's logic.
            setLocalAnswered((prev) => new Set([...prev, question.id]));
// Line 57: This line performs part of the file's logic.
            actions.markQuestionAnswered(question.id);
// Line 58: This line performs part of the file's logic.
        }
// Line 59: This line performs part of the file's logic.
        actions.clearQuestion();
// Line 60: This line performs part of the file's logic.
    };

// Line 62: Define a variable or constant for later use.
    const handleCorrectAnswer = async (playerId) => {
// Line 63: Define a variable or constant for later use.
        const question = state.selectedQuestion;
// Line 64: Start a conditional check to choose different logic.
        if (!question) return;

// Line 66: This line performs part of the file's logic.
        try {
// Line 67: This line performs part of the file's logic.
            await sessionApi.submitAnswer(sessionId, {
// Line 68: This line performs part of the file's logic.
                playerId,
// Line 69: This line performs part of the file's logic.
                questionId: question.id,
// Line 70: This line performs part of the file's logic.
                isCorrect: true,
// Line 71: This line performs part of the file's logic.
            });

// Line 73: This line performs part of the file's logic.
            actions.updateScore(playerId, question.pointValue);
// Line 74: This line performs part of the file's logic.
            handleCloseQuestion();
// Line 75: This line performs part of the file's logic.
        } catch (err) {
// Line 76: This line performs part of the file's logic.
            setError(err.message);
// Line 77: This line performs part of the file's logic.
        }
// Line 78: This line performs part of the file's logic.
    };

// Line 80: Define a variable or constant for later use.
    const handleIncorrectAnswer = async (playerId) => {
// Line 81: Define a variable or constant for later use.
        const question = state.selectedQuestion;
// Line 82: Start a conditional check to choose different logic.
        if (!question) return;

// Line 84: This line performs part of the file's logic.
        try {
// Line 85: This line performs part of the file's logic.
            await sessionApi.submitAnswer(sessionId, {
// Line 86: This line performs part of the file's logic.
                playerId,
// Line 87: This line performs part of the file's logic.
                questionId: question.id,
// Line 88: This line performs part of the file's logic.
                isCorrect: false,
// Line 89: This line performs part of the file's logic.
            });

// Line 91: This line performs part of the file's logic.
            actions.updateScore(playerId, -question.pointValue);
// Line 92: This line performs part of the file's logic.
        } catch (err) {
// Line 93: This line performs part of the file's logic.
            setError(err.message);
// Line 94: This line performs part of the file's logic.
        }
// Line 95: This line performs part of the file's logic.
    };

// Line 97: Define a variable or constant for later use.
    const handleSkipQuestion = async () => {
// Line 98: Define a variable or constant for later use.
        const question = state.selectedQuestion;
// Line 99: Start a conditional check to choose different logic.
        if (!question) return;

// Line 101: This line performs part of the file's logic.
        try {
// Line 102: This line performs part of the file's logic.
            await sessionApi.skipQuestion(sessionId, question.id);
// Line 103: This line performs part of the file's logic.
            handleCloseQuestion();
// Line 104: This line performs part of the file's logic.
        } catch (err) {
// Line 105: This line performs part of the file's logic.
            setError(err.message);
// Line 106: This line performs part of the file's logic.
        }
// Line 107: This line performs part of the file's logic.
    };

// Line 109: Define a variable or constant for later use.
    const handleEndGame = async () => {
// Line 110: Start a conditional check to choose different logic.
        if (!confirm('End the game? Final scores will be shown.')) return;

// Line 112: This line performs part of the file's logic.
        try {
// Line 113: Define a variable or constant for later use.
            const result = await sessionApi.end(sessionId);
// Line 114: This line performs part of the file's logic.
            actions.setPlayers(result.data.players);
// Line 115: This line performs part of the file's logic.
        } catch (err) {
// Line 116: This line performs part of the file's logic.
            setError(err.message);
// Line 117: This line performs part of the file's logic.
        }
// Line 118: This line performs part of the file's logic.
    };

// Line 120: Define a variable or constant for later use.
    const handleReturnHome = () => {
// Line 121: This line performs part of the file's logic.
        actions.resetGame();
// Line 122: This line performs part of the file's logic.
        navigate('/dashboard');
// Line 123: This line performs part of the file's logic.
    };

// Line 125: Define a variable or constant for later use.
    const answeredQuestions = new Set([
// Line 126: This line performs part of the file's logic.
        ...localAnswered,
// Line 127: This line performs part of the file's logic.
        ...state.answeredQuestions,
// Line 128: This line performs part of the file's logic.
    ]);

// Line 130: Start a conditional check to choose different logic.
    if (isLoading) {
// Line 131: Return a value (often JSX or data) from this function.
        return (
// Line 132: Render a UI element in JSX.
            <div className="game-loading">
// Line 133: Render a UI element in JSX.
                <LoadingSpinner message="Loading game..." />
// Line 134: Render a UI element in JSX.
            </div>
// Line 135: This line performs part of the file's logic.
        );
// Line 136: This line performs part of the file's logic.
    }

// Line 138: Start a conditional check to choose different logic.
    if (error || !state.currentGame) {
// Line 139: Return a value (often JSX or data) from this function.
        return (
// Line 140: Render a UI element in JSX.
            <div className="container">
// Line 141: Render a UI element in JSX.
                <div className="error-state">
// Line 142: Render a UI element in JSX.
                    <h2>Error Loading Game</h2>
// Line 143: Render a UI element in JSX.
                    <p>{error || 'Game not found'}</p>
// Line 144: Render a UI element in JSX.
                    <Link to="/dashboard" className="btn btn-primary">
// Line 145: This line performs part of the file's logic.
                        Return to Dashboard
// Line 146: Render a UI element in JSX.
                    </Link>
// Line 147: Render a UI element in JSX.
                </div>
// Line 148: Render a UI element in JSX.
            </div>
// Line 149: This line performs part of the file's logic.
        );
// Line 150: This line performs part of the file's logic.
    }

// Line 152: Define a variable or constant for later use.
    const isGameComplete = state.session?.status === 'COMPLETED';

// Line 154: Return a value (often JSX or data) from this function.
    return (
// Line 155: Render a UI element in JSX.
        <div className="game-board-page">
// Line 156: This line performs part of the file's logic.
            {isGameComplete ? (
// Line 157: Render a UI element in JSX.
                <div className="game-complete-overlay">
// Line 158: Render a UI element in JSX.
                    <div className="game-complete-modal animate-scaleIn">
// Line 159: Render a UI element in JSX.
                        <h2 className="complete-title">Game Over!</h2>
// Line 160: Render a UI element in JSX.
                        <div className="final-scores">
// Line 161: This line performs part of the file's logic.
                            {state.players
// Line 162: This line performs part of the file's logic.
                                .sort((a, b) => b.score - a.score)
// Line 163: Loop over items to build a list of elements or data.
                                .map((player, index) => (
// Line 164: Render a UI element in JSX.
                                    <div
// Line 165: This line performs part of the file's logic.
                                        key={player.id}
// Line 166: This line performs part of the file's logic.
                                        className={`final-score-row ${index === 0 ? 'winner' : ''}`}
// Line 167: This line performs part of the file's logic.
                                    >
// Line 168: Render a UI element in JSX.
                                        <span className="rank">
// Line 169: This line performs part of the file's logic.
                                            {index === 0 ? 'Winner' : `#${index + 1}`}
// Line 170: Render a UI element in JSX.
                                        </span>
// Line 171: Render a UI element in JSX.
                                        <span className="name">{player.name}</span>
// Line 172: Render a UI element in JSX.
                                        <span className="score">${player.score.toLocaleString()}</span>
// Line 173: Render a UI element in JSX.
                                    </div>
// Line 174: This line performs part of the file's logic.
                                ))}
// Line 175: Render a UI element in JSX.
                        </div>
// Line 176: Render a UI element in JSX.
                        <button className="btn btn-gold btn-lg" onClick={handleReturnHome}>
// Line 177: This line performs part of the file's logic.
                            Return to Dashboard
// Line 178: Render a UI element in JSX.
                        </button>
// Line 179: Render a UI element in JSX.
                    </div>
// Line 180: Render a UI element in JSX.
                </div>
// Line 181: This line performs part of the file's logic.
            ) : (
// Line 182: Render a UI element in JSX.
                <>
// Line 183: Render a UI element in JSX.
                    <div className="game-layout">
// Line 184: Render a UI element in JSX.
                        <GameBoard
// Line 185: This line performs part of the file's logic.
                            categories={state.currentGame.categories}
// Line 186: This line performs part of the file's logic.
                            answeredQuestions={answeredQuestions}
// Line 187: This line performs part of the file's logic.
                            onQuestionSelect={handleQuestionSelect}
// Line 188: This line performs part of the file's logic.
                        />

// Line 190: Render a UI element in JSX.
                        <ScorePanel players={state.players} />
// Line 191: Render a UI element in JSX.
                    </div>

// Line 193: Render a UI element in JSX.
                    <HostControlPanel
// Line 194: This line performs part of the file's logic.
                        players={state.players}
// Line 195: This line performs part of the file's logic.
                        onEndGame={handleEndGame}
// Line 196: This line performs part of the file's logic.
                    />

// Line 198: This line performs part of the file's logic.
                    {state.selectedQuestion && (
// Line 199: Render a UI element in JSX.
                        <QuestionModal
// Line 200: This line performs part of the file's logic.
                            question={state.selectedQuestion}
// Line 201: This line performs part of the file's logic.
                            players={state.players}
// Line 202: This line performs part of the file's logic.
                            onClose={handleCloseQuestion}
// Line 203: This line performs part of the file's logic.
                            onCorrect={handleCorrectAnswer}
// Line 204: This line performs part of the file's logic.
                            onIncorrect={handleIncorrectAnswer}
// Line 205: This line performs part of the file's logic.
                            onSkip={handleSkipQuestion}
// Line 206: This line performs part of the file's logic.
                        />
// Line 207: This line performs part of the file's logic.
                    )}
// Line 208: Render a UI element in JSX.
                </>
// Line 209: This line performs part of the file's logic.
            )}
// Line 210: Render a UI element in JSX.
        </div>
// Line 211: This line performs part of the file's logic.
    );
// Line 212: This line performs part of the file's logic.
}

// Line 214: Export the main value so other files can import it.
export default GameBoardPage;
