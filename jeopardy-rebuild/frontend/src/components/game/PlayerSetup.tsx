import { useState } from 'react';
import type { Player } from '../../types';

interface PlayerSetupProps {
  players: Player[];
  onAddPlayer: (name: string, color: string) => void;
  onRemovePlayer: (playerId: number) => void;
  onStartGame: () => void;
  isLoading?: boolean;
}

const PLAYER_COLORS = [
  '#FF5733', // Red-orange
  '#33A1FF', // Blue
  '#33FF57', // Green
  '#FF33F5', // Pink
  '#FFD700', // Gold
  '#9933FF', // Purple
];

export default function PlayerSetup({
  players,
  onAddPlayer,
  onRemovePlayer,
  onStartGame,
  isLoading,
}: PlayerSetupProps) {
  const [newPlayerName, setNewPlayerName] = useState('');

  const getNextColor = () => {
    const usedColors = players.map(p => p.color);
    return PLAYER_COLORS.find(c => !usedColors.includes(c)) || PLAYER_COLORS[0];
  };

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPlayerName.trim()) {
      onAddPlayer(newPlayerName.trim(), getNextColor());
      setNewPlayerName('');
    }
  };

  const canStart = players.length >= 1;

  return (
    <div className="player-setup">
      <h2>Player Setup</h2>

      <form onSubmit={handleAddPlayer} className="add-player-form">
        <input
          type="text"
          value={newPlayerName}
          onChange={e => setNewPlayerName(e.target.value)}
          placeholder="Enter player name"
          className="player-input"
          maxLength={30}
          disabled={players.length >= 6}
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={!newPlayerName.trim() || players.length >= 6}
        >
          Add Player
        </button>
      </form>

      {players.length >= 6 && (
        <p className="max-players-notice">Maximum 6 players</p>
      )}

      <div className="players-list">
        {players.map(player => (
          <div
            key={player.id}
            className="player-item"
            style={{ borderLeftColor: player.color }}
          >
            <span className="player-color" style={{ backgroundColor: player.color }} />
            <span className="player-name">{player.name}</span>
            <button
              onClick={() => onRemovePlayer(player.id)}
              className="remove-btn"
              disabled={isLoading}
            >
              &times;
            </button>
          </div>
        ))}
      </div>

      {players.length === 0 && (
        <p className="no-players-notice">Add at least one player to start</p>
      )}

      <button
        onClick={onStartGame}
        className="btn btn-gold btn-lg start-btn"
        disabled={!canStart || isLoading}
      >
        {isLoading ? 'Starting...' : 'Start Game'}
      </button>
    </div>
  );
}
