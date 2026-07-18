import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gameApi } from '../api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import type { Game } from '../types';

export default function PublicGamesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadGames();
  }, []);

  const loadGames = async () => {
    try {
      setIsLoading(true);
      const response = await gameApi.getPublicGames();
      setGames(response.data.data || []);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load games');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Loading public games..." />;
  }

  return (
    <div className="public-games-page">
      <h1>Public Games</h1>
      <p className="page-description">
        Browse and play games created by the community
      </p>

      {error && <div className="error-message">{error}</div>}

      {games.length === 0 ? (
        <div className="empty-state">
          <p>No public games available yet.</p>
        </div>
      ) : (
        <div className="games-grid">
          {games.map(game => (
            <div key={game.id} className="game-card">
              <div className="game-card-header">
                <h3>{game.title}</h3>
              </div>
              {game.description && (
                <p className="game-description">{game.description}</p>
              )}
              <div className="game-meta">
                <span>{game._count?.categories || 0} categories</span>
                {game.owner && <span>by {game.owner.displayName}</span>}
              </div>
              <div className="game-actions">
                <Link to={`/games/${game.id}/play`} className="btn btn-primary btn-sm">
                  Play
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
