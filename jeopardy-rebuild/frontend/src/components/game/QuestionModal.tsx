import { useState, useEffect } from 'react';
import type { Question, Player } from '../../types';

interface QuestionModalProps {
  question: Question;
  players: Player[];
  onClose: () => void;
  onCorrect: (playerId: number) => void;
  onIncorrect: (playerId: number) => void;
  onSkip: () => void;
}

export default function QuestionModal({
  question,
  players,
  onClose,
  onCorrect,
  onIncorrect,
  onSkip,
}: QuestionModalProps) {
  const [answerRevealed, setAnswerRevealed] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<number | null>(null);
  const [incorrectPlayers, setIncorrectPlayers] = useState<number[]>([]);

  // Auto-reveal answer after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnswerRevealed(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleCorrect = () => {
    if (selectedPlayer) {
      onCorrect(selectedPlayer);
    }
  };

  const handleIncorrect = () => {
    if (selectedPlayer) {
      onIncorrect(selectedPlayer);
      setIncorrectPlayers([...incorrectPlayers, selectedPlayer]);
      setSelectedPlayer(null);
    }
  };

  const handleRevealEarly = () => {
    setAnswerRevealed(true);
  };

  const handleSkipAndClose = () => {
    onSkip();
  };

  const availablePlayers = players.filter(p => !incorrectPlayers.includes(p.id));
  const allPlayersExhausted = availablePlayers.length === 0;

  return (
    <div className="modal-overlay" onClick={handleSkipAndClose}>
      <div className="question-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-points">${question.pointValue}</span>
          {question.isDailyDouble && (
            <span className="daily-double-badge">DAILY DOUBLE!</span>
          )}
          <button className="modal-close-btn" onClick={handleSkipAndClose}>
            Close
          </button>
        </div>

        <div className="clue-container">
          <p className="clue-text">{question.clueText}</p>
        </div>

        {answerRevealed ? (
          <div className="answer-container">
            <p className="answer-label">Answer:</p>
            <p className="answer-text">{question.answer}</p>
          </div>
        ) : (
          <div className="answer-countdown">
            <button className="btn btn-outline btn-sm" onClick={handleRevealEarly}>
              Reveal Answer
            </button>
          </div>
        )}

        {!allPlayersExhausted && (
          <div className="player-selection">
            <p className="selection-label">Who buzzed in?</p>
            <div className="player-buttons">
              {availablePlayers.map(player => (
                <button
                  key={player.id}
                  className={`player-btn ${selectedPlayer === player.id ? 'selected' : ''}`}
                  onClick={() => setSelectedPlayer(player.id)}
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
