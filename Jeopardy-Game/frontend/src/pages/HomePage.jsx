import { Link } from 'react-router-dom';
import './HomePage.css';

/**
 * Home Page
 * Landing page
 */
function HomePage() {
    return (
        <div className="home-page">
            <div className="hero-section animate-fadeIn">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Create & Play
                        <span className="hero-highlight"> Jeopardy!</span>
                    </h1>
                    <p className="hero-subtitle">
                        Build custom trivia games, share with friends, and host
                        unforgettable game nights.
                    </p>
                    <div className="hero-actions">
                        <Link to="/profile" className="btn btn-gold btn-lg">
                            Set Up Profile
                        </Link>
                        <Link to="/games/public" className="btn btn-outline btn-lg">
                            Browse Games
                        </Link>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="demo-grid">
                        {['Science', 'History', 'Sports', 'Movies', 'Music', 'Food'].map(
                            (cat, i) => (
                                <div key={cat} className="demo-category">
                                    <div className="demo-header">{cat}</div>
                                    {[200, 400, 600].map((val) => (
                                        <div
                                            key={val}
                                            className="demo-cell"
                                            style={{
                                                animationDelay: `${i * 0.1 + val / 1000}s`,
                                            }}
                                        >
                                            ${val}
                                        </div>
                                    ))}
                                </div>
                            )
                        )}
                    </div>
                </div>
            </div>

            <div className="features-section">
                <h2 className="section-title">Why Choose Us?</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <span className="feature-icon">Create</span>
                        <h3>Easy Game Creation</h3>
                        <p>
                            Build custom Jeopardy games with an intuitive grid-based
                            editor. Add categories, questions, and answers in minutes.
                        </p>
                    </div>
                    <div className="feature-card">
                        <span className="feature-icon">Share</span>
                        <h3>Share With Friends</h3>
                        <p>
                            Connect with friends, share your games, and collaborate
                            on creating the perfect trivia night.
                        </p>
                    </div>
                    <div className="feature-card">
                        <span className="feature-icon">Play</span>
                        <h3>Play Anywhere</h3>
                        <p>
                            Host games on any device. The responsive design works great
                            on desktops, tablets, and phones.
                        </p>
                    </div>
                    <div className="feature-card">
                        <span className="feature-icon">Public</span>
                        <h3>Public Library</h3>
                        <p>
                            Browse games created by whitelisted creators or share yours
                            publicly once approved.
                        </p>
                    </div>
                </div>
            </div>

            <div className="cta-section">
                <h2>Ready to Play?</h2>
                <p>Create a profile and start building your first game.</p>
                <Link to="/profile" className="btn btn-gold btn-lg">
                    Create Your First Game
                </Link>
            </div>
        </div>
    );
}

export default HomePage;
