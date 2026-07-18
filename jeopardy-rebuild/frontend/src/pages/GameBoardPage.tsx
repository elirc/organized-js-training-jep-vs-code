import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { sessionApi } from '../api';
import { useGame } from '../context/GameContext';
import GameBoard from '../components/game/GameBoard';
import ScorePanel from '../components/game/ScorePanel';
import QuestionModal from '../components/game/QuestionModal';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function GameBoardPage() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const { state, actions } = useGame();

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [localAnswered, setLocalAnswered] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (sessionId) {
      loadSession();
    }
  }, [sessionId]);

  const loadSession = async () => {
    try {
      setIsLoading(true);
      const response = await sessionApi.getById(parseInt(sessionId!));
      const session = response.data.data!;

      actions.setSession(session);
      actions.setCurrentGame(session.game || null);
      actions.setPlayers(session.players || []);

      if (session.answeredQuestionIds) {
        setLocalAnswered(new Set(session.answeredQuestionIds));
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load game');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuestionSelect = (question: any) => {
    actions.selectQuestion(question);
  };

  const handleCloseQuestion = async () => {
    const question = state.selectedQuestion;
    if (question) {
      setLocalAnswered(prev => new Set([...prev, question.id]));
      actions.markQuestionAnswered(question.id);
    }
    actions.clearQuestion();
  };

  const handleCorrectAnswer = async (playerId: number) => {
    const question = state.selectedQuestion;
    if (!question) return;

    try {
      await sessionApi.submitAnswer(parseInt(sessionId!), {
        playerId,
        questionId: question.id,
        isCorrect: true,
      });

      actions.updateScore(playerId, question.pointValue);
      handleCloseQuestion();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to submit answer');
    }
  };

  const handleIncorrectAnswer = async (playerId: number) => {
    const question = state.selectedQuestion;
    if (!question) return;

    try {
      await sessionApi.submitAnswer(parseInt(sessionId!), {
        playerId,
        questionId: question.id,
        isCorrect: false,
      });

      actions.updateScore(playerId, -question.pointValue);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to submit answer');
    }
  };

  const handleSkipQuestion = async () => {
    const question = state.selectedQuestion;
    if (!question) return;

    try {
      await sessionApi.skipQuestion(parseInt(sessionId!), question.id);
      handleCloseQuestion();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to skip question');
    }
  };

  const handleEndGame = async () => {
    if (!confirm('End the game? Final scores will be shown.')) return;

    try {
      const result = await sessionApi.end(parseInt(sessionId!));
      actions.setPlayers(result.data.data?.players || []);
      actions.setSession(result.data.data || null);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to end game');
    }
  };

  const handleReturnHome = () => {
    actions.resetGame();
    navigate('/dashboard');
  };

  const answeredQuestions = new Set([
    ...localAnswered,
    ...state.answeredQuestions,
  ]);

  if (isLoading) {
    return <LoadingSpinner message="Loading game..." />;
  }

  if (error || !state.currentGame) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>Error Loading Game</h2>
          <p>{error || 'Game not found'}</p>
          <Link to="/dashboard" className="btn btn-primary">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const isGameComplete = state.session?.status === 'COMPLETED';

  return (
    <div className="game-board-page">
      {isGameComplete ? (
        <div className="game-complete-overlay">
          <div className="game-complete-modal">
            <h2>Game Over!</h2>
            <div className="final-scores">
              {state.players
                .sort((a, b) => b.score - a.score)
                .map((player, index) => (
                  <div
                    key={player.id}
                    className={`final-score-row ${index === 0 ? 'winner' : ''}`}
                  >
                    <span className="rank">
                      {index === 0 ? 'Winner' : `#${index + 1}`}
                    </span>
                    <span className="name">{player.name}</span>
                    <span className="score">${player.score.toLocaleString()}</span>
                  </div>
                ))}
            </div>
            <button className="btn btn-gold btn-lg" onClick={handleReturnHome}>
              Return to Dashboard
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="game-layout">
            <GameBoard
              categories={state.currentGame.categories || []}
              answeredQuestions={answeredQuestions}
              onQuestionSelect={handleQuestionSelect}
            />
            <ScorePanel players={state.players} />
          </div>

          <div className="host-controls">
            <button className="btn btn-outline" onClick={handleEndGame}>
              End Game
            </button>
          </div>

          {state.selectedQuestion && (
            <QuestionModal
              question={state.selectedQuestion}
              players={state.players}
              onClose={handleCloseQuestion}
              onCorrect={handleCorrectAnswer}
              onIncorrect={handleIncorrectAnswer}
              onSkip={handleSkipQuestion}
            />
          )}
        </>
      )}
    </div>
  );
}
