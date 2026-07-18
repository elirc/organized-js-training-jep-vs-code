import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-page">
      <div className="hero">
        <h1 className="hero-title">Welcome to Jeopardy!</h1>
        <p className="hero-subtitle">
          Create, share, and play custom Jeopardy games with friends and family
        </p>

        <div className="hero-actions">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="btn btn-gold btn-lg">
                Go to Dashboard
              </Link>
              <Link to="/games/public" className="btn btn-outline btn-lg">
                Browse Public Games
              </Link>
            </>
          ) : (
            <>
              <Link to="/register" className="btn btn-gold btn-lg">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-outline btn-lg">
                Sign In
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="features">
        <div className="feature">
          <h3>Create Custom Games</h3>
          <p>Build your own Jeopardy boards with custom categories and questions</p>
        </div>
        <div className="feature">
          <h3>Play with Friends</h3>
          <p>Host game sessions with up to 6 players and track scores in real-time</p>
        </div>
        <div className="feature">
          <h3>Share &amp; Discover</h3>
          <p>Share games with friends or explore public games created by the community</p>
        </div>
      </div>
    </div>
  );
}
