import { useState, useEffect, useMemo } from 'react';
import './QuestionModal.css';

/**
 * Question Modal Component
 * Displays the clue, runs a timer, and handles buzzing/judging.
 */
function QuestionModal({
    question,
    players,
    onClose,
    onCorrect,
    onIncorrect,
    onSkip,
    timerSeconds = 10,
}) {
    const [answerRevealed, setAnswerRevealed] = useState(false);
    const [selectedPlayer, setSelectedPlayer] = useState(null);
    const [incorrectPlayers, setIncorrectPlayers] = useState([]);
    const [timeRemaining, setTimeRemaining] = useState(timerSeconds);
    const [buzzQueue, setBuzzQueue] = useState([]);

    useEffect(() => {
        setTimeRemaining(timerSeconds);
        setAnswerRevealed(false);
        setSelectedPlayer(null);
        setIncorrectPlayers([]);
        setBuzzQueue([]);
    }, [question, timerSeconds]);

    useEffect(() => {
        if (answerRevealed || timeRemaining <= 0) {
            return;
        }

        const timerId = setInterval(() => {
            setTimeRemaining((prev) => {
                if (prev <= 1) {
                    clearInterval(timerId);
                    setAnswerRevealed(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timerId);
    }, [answerRevealed, timeRemaining]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            const index = parseInt(event.key, 10);
            if (Number.isNaN(index) || index < 1 || index > players.length) {
                return;
            }

            const playerId = players[index - 1]?.id;
            if (!playerId) return;
            if (incorrectPlayers.includes(playerId)) return;

            setBuzzQueue((prev) => {
                if (prev.includes(playerId) || selectedPlayer === playerId) {
                    return prev;
                }
                return [...prev, playerId];
            });

            if (!selectedPlayer) {
                setSelectedPlayer(playerId);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [players, incorrectPlayers, selectedPlayer]);

    const handleCorrect = () => {
        if (selectedPlayer) {
            onCorrect(selectedPlayer);
        }
    };

    const handleIncorrect = () => {
        if (selectedPlayer) {
            onIncorrect(selectedPlayer);
            setIncorrectPlayers((prev) => [...prev, selectedPlayer]);
            setBuzzQueue((prev) => {
                const nextQueue = prev.filter((id) => id !== selectedPlayer);
                if (nextQueue.length > 0) {
                    setSelectedPlayer(nextQueue[0]);
                    return nextQueue.slice(1);
                }
                setSelectedPlayer(null);
                return nextQueue;
            });
        }
    };

    const handleRevealEarly = () => {
        setAnswerRevealed(true);
    };

    const handleSelectPlayer = (playerId) => {
        if (incorrectPlayers.includes(playerId)) return;
        setSelectedPlayer(playerId);
        setBuzzQueue((prev) => prev.filter((id) => id !== playerId));
    };

    const handleSkipAndClose = () => {
        if (onSkip) {
            onSkip();
        } else {
            onClose();
        }
    };

    const availablePlayers = players.filter(
        (player) => !incorrectPlayers.includes(player.id)
    );

    const allPlayersExhausted = availablePlayers.length === 0;
    const queuedPlayers = useMemo(
        () => buzzQueue
            .map((id) => players.find((player) => player.id === id))
            .filter(Boolean),
        [buzzQueue, players]
    );

    return (
        <div className="modal-overlay" onClick={handleSkipAndClose}>
            <div className="question-modal animate-scaleIn" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <span className="modal-points">${question.pointValue}</span>
                    <div className="timer-display">
                        <span className={`timer-value ${timeRemaining <= 3 ? 'timer-warning' : ''}`}>
                            {timeRemaining}s
                        </span>
                        <span className="timer-label">Time Left</span>
                    </div>
                    <button className="modal-close-btn" onClick={handleSkipAndClose}>Close</button>
                </div>

                <div className="clue-container">
                    <p className="clue-text">{question.clueText}</p>
                </div>

                {answerRevealed ? (
                    <div className="answer-container animate-fadeIn">
                        <p className="answer-label">Answer:</p>
                        <p className="answer-text">{question.answer}</p>
                    </div>
                ) : (
                    <div className="answer-countdown">
                        <button
                            className="btn btn-outline btn-sm"
                            onClick={handleRevealEarly}
                        >
                            Reveal Answer
                        </button>
                    </div>
                )}

                {!allPlayersExhausted && (
                    <div className="player-selection">
                        <p className="selection-label">Buzz in (keys 1-{players.length})</p>
                        <div className="player-buttons">
                            {availablePlayers.map((player) => (
                                <button
                                    key={player.id}
                                    className={`player-btn ${selectedPlayer === player.id ? 'selected' : ''}`}
                                    onClick={() => handleSelectPlayer(player.id)}
                                    style={{ borderColor: player.color }}
                                >
                                    {player.name}
                                </button>
                            ))}
                        </div>
                        {incorrectPlayers.length > 0 && (
                            <p className="eliminated-notice">
                                {incorrectPlayers.length} player(s) already tried
                            </p>
                        )}
                        {queuedPlayers.length > 0 && (
                            <div className="buzz-queue">
                                <span className="buzz-label">Buzz Order:</span>
                                <span className="buzz-names">
                                    {queuedPlayers.map((player) => player.name).join(', ')}
                                </span>
                            </div>
                        )}
                    </div>
                )}

                {allPlayersExhausted && (
                    <div className="no-winner-notice">
                        <p>No one got it right!</p>
                    </div>
                )}

                <div className="modal-actions">
                    {selectedPlayer && (
                        <>
                            <button className="btn btn-correct" onClick={handleCorrect}>
                                Correct
                            </button>
                            <button className="btn btn-incorrect" onClick={handleIncorrect}>
                                Incorrect
                            </button>
                        </>
                    )}

                    <button className="btn btn-gold" onClick={handleSkipAndClose}>
                        {allPlayersExhausted ? 'Continue (No Winner)' : 'Skip Question'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default QuestionModal;
