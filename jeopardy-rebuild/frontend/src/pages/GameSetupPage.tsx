import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { gameApi, sessionApi } from '../api';
import { useGame } from '../context/GameContext';
import PlayerSetup from '../components/game/PlayerSetup';
import LoadingSpinner from '../components/common/LoadingSpinner';
import type { Game, Player } from '../types';

export default function GameSetupPage() {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const { actions } = useGame();

  const [game, setGame] = useState<Game | null>(null);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isStarting, setIsStarting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (gameId) {
      loadGame();
    }
  }, [gameId]);

  const loadGame = async () => {
    try {
      setIsLoading(true);
      const response = await gameApi.getById(parseInt(gameId!));
      setGame(response.data.data || null);

      // Create a new session for this game
      const sessionResponse = await sessionApi.create(parseInt(gameId!));
      const session = sessionResponse.data.data;
      if (session) {
        setSessionId(session.id);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load game');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddPlayer = async (name: string, color: string) => {
    if (!sessionId) return;

    try {
      const response = await sessionApi.addPlayer(sessionId, { name, color });
      const newPlayer = response.data.data;
      if (newPlayer) {
        setPlayers([...players, newPlayer]);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to add player');
    }
  };

  const handleRemovePlayer = async (playerId: number) => {
    if (!sessionId) return;

    try {
      await sessionApi.removePlayer(sessionId, playerId);
      setPlayers(players.filter(p => p.id !== playerId));
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to remove player');
    }
  };

  const handleStartGame = async () => {
    if (!sessionId || !game) return;

    try {
      setIsStarting(true);
      const response = await sessionApi.start(sessionId);
      const session = response.data.data;

      if (session) {
        actions.setSession(session);
        actions.setCurrentGame(game);
        actions.setPlayers(session.players || []);
        navigate(`/play/${sessionId}`);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to start game');
    } finally {
      setIsStarting(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Setting up game..." />;
  }

  if (!game) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>Game Not Found</h2>
          <p>{error || 'The requested game could not be found.'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="game-setup-page">
      <div className="setup-header">
        <h1>{game.title}</h1>
        {game.description && <p className="game-description">{game.description}</p>}
        <p className="category-count">{game.categories?.length || 0} categories</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <PlayerSetup
        players={players}
        onAddPlayer={handleAddPlayer}
        onRemovePlayer={handleRemovePlayer}
        onStartGame={handleStartGame}
        isLoading={isStarting}
      />
    </div>
  );
}
