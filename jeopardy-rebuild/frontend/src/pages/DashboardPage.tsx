import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gameApi } from '../api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/common/LoadingSpinner';
import type { Game } from '../types';

export default function DashboardPage() {
  const [myGames, setMyGames] = useState<Game[]>([]);
  const [sharedGames, setSharedGames] = useState<Game[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadGames();
  }, []);

  const loadGames = async () => {
    try {
      setIsLoading(true);
      const [myResponse, sharedResponse] = await Promise.all([
        gameApi.getMyGames(),
        gameApi.getSharedGames(),
      ]);
      setMyGames(myResponse.data.data || []);
      setSharedGames(sharedResponse.data.data || []);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load games');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateGame = async () => {
    try {
      const response = await gameApi.create({ title: 'New Game' });
      const newGame = response.data.data;
      if (newGame) {
        navigate(`/games/${newGame.id}/edit`);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create game');
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Loading your games..." />;
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Welcome, {user?.displayName}!</h1>
        <button onClick={handleCreateGame} className="btn btn-gold">
          Create New Game
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <section className="games-section">
        <h2>My Games</h2>
        {myGames.length === 0 ? (
          <p className="empty-state">You haven't created any games yet.</p>
        ) : (
          <div className="games-grid">
            {myGames.map(game => (
              <GameCard key={game.id} game={game} isOwner />
            ))}
          </div>
        )}
      </section>

      {sharedGames.length > 0 && (
        <section className="games-section">
          <h2>Shared with Me</h2>
          <div className="games-grid">
            {sharedGames.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function GameCard({ game, isOwner }: { game: Game; isOwner?: boolean }) {
  return (
    <div className="game-card">
      <div className="game-card-header">
        <h3>{game.title}</h3>
        {game.isPublic && <span className="public-badge">Public</span>}
      </div>
      {game.description && <p className="game-description">{game.description}</p>}
      <div className="game-meta">
        <span>{game._count?.categories || 0} categories</span>
        {!isOwner && game.owner && (
          <span>by {game.owner.displayName}</span>
        )}
      </div>
      <div className="game-actions">
        <Link to={`/games/${game.id}/play`} className="btn btn-primary btn-sm">
          Play
        </Link>
        {(isOwner || game.canEdit) && (
          <Link to={`/games/${game.id}/edit`} className="btn btn-outline btn-sm">
            Edit
          </Link>
        )}
      </div>
    </div>
  );
}
