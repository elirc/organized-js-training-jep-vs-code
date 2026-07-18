import type { Player } from '../../types';

interface ScorePanelProps {
  players: Player[];
}

export default function ScorePanel({ players }: ScorePanelProps) {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <div className="score-panel">
      <h3 className="score-title">Scores</h3>
      <div className="player-scores">
        {sortedPlayers.map((player, index) => (
          <div
            key={player.id}
            className={`player-score ${index === 0 && player.score > 0 ? 'leading' : ''}`}
            style={{ borderLeftColor: player.color }}
          >
            <span className="player-name">{player.name}</span>
            <span className={`player-points ${player.score < 0 ? 'negative' : ''}`}>
              ${player.score.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
