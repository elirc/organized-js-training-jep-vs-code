// Explained copy of: frontend/src/components/game/GameCard.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { Link } from 'react-router-dom';
// Line 2: Import a module or dependency used in this file.
import './GameCard.css';

/**
 * Game Card Component
 * Displays a game in a card format
 */
// Line 8: Define a named function (often a React component or helper).
function GameCard({ game, showEdit, showOwner, onDelete }) {
// Line 9: Define a variable or constant for later use.
    const categoryCount = game._count?.categories || game.categories?.length || 0;

// Line 11: Return a value (often JSX or data) from this function.
    return (
// Line 12: Render a UI element in JSX.
        <div className="game-card">
// Line 13: Render a UI element in JSX.
            <div className="game-card-header">
// Line 14: Render a UI element in JSX.
                <h3 className="game-card-title">{game.title}</h3>
// Line 15: This line performs part of the file's logic.
                {game.isPublic && <span className="public-badge">Public</span>}
// Line 16: Render a UI element in JSX.
            </div>

// Line 18: This line performs part of the file's logic.
            {game.description && (
// Line 19: Render a UI element in JSX.
                <p className="game-card-description">{game.description}</p>
// Line 20: This line performs part of the file's logic.
            )}

// Line 22: Render a UI element in JSX.
            <div className="game-card-meta">
// Line 23: Render a UI element in JSX.
                <span className="meta-item">
// Line 24: This line performs part of the file's logic.
                    {categoryCount} categories
// Line 25: Render a UI element in JSX.
                </span>
// Line 26: This line performs part of the file's logic.
                {showOwner && game.owner && (
// Line 27: Render a UI element in JSX.
                    <span className="meta-item">
// Line 28: This line performs part of the file's logic.
                        @{game.owner.username}
// Line 29: Render a UI element in JSX.
                    </span>
// Line 30: This line performs part of the file's logic.
                )}
// Line 31: This line performs part of the file's logic.
                {game.canEdit !== undefined && (
// Line 32: Render a UI element in JSX.
                    <span className={`meta-item ${game.canEdit ? 'can-edit' : 'view-only'}`}>
// Line 33: This line performs part of the file's logic.
                        {game.canEdit ? 'Can Edit' : 'View Only'}
// Line 34: Render a UI element in JSX.
                    </span>
// Line 35: This line performs part of the file's logic.
                )}
// Line 36: Render a UI element in JSX.
            </div>

// Line 38: Render a UI element in JSX.
            <div className="game-card-actions">
// Line 39: Render a UI element in JSX.
                <Link to={`/setup/${game.id}`} className="btn btn-gold btn-sm">
// Line 40: This line performs part of the file's logic.
                    Play
// Line 41: Render a UI element in JSX.
                </Link>
// Line 42: This line performs part of the file's logic.
                {showEdit && (
// Line 43: Render a UI element in JSX.
                    <Link to={`/games/${game.id}/edit`} className="btn btn-outline btn-sm">
// Line 44: This line performs part of the file's logic.
                        Edit
// Line 45: Render a UI element in JSX.
                    </Link>
// Line 46: This line performs part of the file's logic.
                )}
// Line 47: This line performs part of the file's logic.
                {onDelete && (
// Line 48: Render a UI element in JSX.
                    <button
// Line 49: This line performs part of the file's logic.
                        className="btn btn-outline btn-sm danger"
// Line 50: This line performs part of the file's logic.
                        onClick={onDelete}
// Line 51: This line performs part of the file's logic.
                    >
// Line 52: This line performs part of the file's logic.
                        Delete
// Line 53: Render a UI element in JSX.
                    </button>
// Line 54: This line performs part of the file's logic.
                )}
// Line 55: Render a UI element in JSX.
            </div>
// Line 56: Render a UI element in JSX.
        </div>
// Line 57: This line performs part of the file's logic.
    );
// Line 58: This line performs part of the file's logic.
}

// Line 60: Export the main value so other files can import it.
export default GameCard;
