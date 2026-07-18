// Explained copy of: frontend/src/pages/auth/LoginPage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState } from 'react';
// Line 2: Import a module or dependency used in this file.
import { Link, useNavigate, useLocation } from 'react-router-dom';
// Line 3: Import a module or dependency used in this file.
import { useAuth } from '../../context/AuthContext';
// Line 4: Import a module or dependency used in this file.
import './AuthPages.css';

/**
 * Login Page
 */
// Line 9: Define a named function (often a React component or helper).
function LoginPage() {
// Line 10: Define a variable or constant for later use.
    const navigate = useNavigate();
// Line 11: Define a variable or constant for later use.
    const location = useLocation();
// Line 12: Define a variable or constant for later use.
    const { login, googleLogin, isLoading } = useAuth();

// Line 14: Define a variable or constant for later use.
    const [formData, setFormData] = useState({
// Line 15: This line performs part of the file's logic.
        emailOrUsername: '',
// Line 16: This line performs part of the file's logic.
        password: '',
// Line 17: This line performs part of the file's logic.
    });
// Line 18: Define a variable or constant for later use.
    const [error, setError] = useState('');
// Line 19: Define a variable or constant for later use.
    const [isSubmitting, setIsSubmitting] = useState(false);

// Line 21: Define a variable or constant for later use.
    const from = location.state?.from?.pathname || '/dashboard';

// Line 23: Define a variable or constant for later use.
    const handleChange = (e) => {
// Line 24: This line performs part of the file's logic.
        setFormData({ ...formData, [e.target.name]: e.target.value });
// Line 25: This line performs part of the file's logic.
        setError('');
// Line 26: This line performs part of the file's logic.
    };

// Line 28: Define a variable or constant for later use.
    const handleSubmit = async (e) => {
// Line 29: This line performs part of the file's logic.
        e.preventDefault();
// Line 30: This line performs part of the file's logic.
        setIsSubmitting(true);
// Line 31: This line performs part of the file's logic.
        setError('');

// Line 33: Define a variable or constant for later use.
        const result = await login(formData.emailOrUsername, formData.password);
        
// Line 35: Start a conditional check to choose different logic.
        if (result.success) {
// Line 36: This line performs part of the file's logic.
            navigate(from, { replace: true });
// Line 37: This line performs part of the file's logic.
        } else {
// Line 38: This line performs part of the file's logic.
            setError(result.error);
// Line 39: This line performs part of the file's logic.
        }
        
// Line 41: This line performs part of the file's logic.
        setIsSubmitting(false);
// Line 42: This line performs part of the file's logic.
    };

// Line 44: Define a variable or constant for later use.
    const handleGoogleLogin = async () => {
        // For demo purposes, simulate Google login
        // In production, use @react-oauth/google
// Line 47: Define a variable or constant for later use.
        const mockGoogleData = {
// Line 48: This line performs part of the file's logic.
            googleId: 'mock-google-id-' + Date.now(),
// Line 49: This line performs part of the file's logic.
            email: 'demo@gmail.com',
// Line 50: This line performs part of the file's logic.
            name: 'Demo User',
// Line 51: This line performs part of the file's logic.
            avatarUrl: null,
// Line 52: This line performs part of the file's logic.
        };

// Line 54: Define a variable or constant for later use.
        const result = await googleLogin(mockGoogleData);
// Line 55: Start a conditional check to choose different logic.
        if (result.success) {
// Line 56: This line performs part of the file's logic.
            navigate(from, { replace: true });
// Line 57: This line performs part of the file's logic.
        } else {
// Line 58: This line performs part of the file's logic.
            setError(result.error);
// Line 59: This line performs part of the file's logic.
        }
// Line 60: This line performs part of the file's logic.
    };

// Line 62: Start a conditional check to choose different logic.
    if (isLoading) {
// Line 63: Return a value (often JSX or data) from this function.
        return <div className="auth-page"><div className="auth-loading">Loading...</div></div>;
// Line 64: This line performs part of the file's logic.
    }

// Line 66: Return a value (often JSX or data) from this function.
    return (
// Line 67: Render a UI element in JSX.
        <div className="auth-page">
// Line 68: Render a UI element in JSX.
            <div className="auth-container animate-fadeIn">
// Line 69: Render a UI element in JSX.
                <div className="auth-header">
// Line 70: Render a UI element in JSX.
                    <h1 className="auth-title">Welcome Back</h1>
// Line 71: Render a UI element in JSX.
                    <p className="auth-subtitle">Sign in to your Jeopardy account</p>
// Line 72: Render a UI element in JSX.
                </div>

// Line 74: This line performs part of the file's logic.
                {error && (
// Line 75: Render a UI element in JSX.
                    <div className="auth-error">
// Line 76: This line performs part of the file's logic.
                        {error}
// Line 77: Render a UI element in JSX.
                    </div>
// Line 78: This line performs part of the file's logic.
                )}

// Line 80: Render a UI element in JSX.
                <form className="auth-form" onSubmit={handleSubmit}>
// Line 81: Render a UI element in JSX.
                    <div className="form-group">
// Line 82: Render a UI element in JSX.
                        <label className="label" htmlFor="emailOrUsername">
// Line 83: This line performs part of the file's logic.
                            Email or Username
// Line 84: Render a UI element in JSX.
                        </label>
// Line 85: Render a UI element in JSX.
                        <input
// Line 86: This line performs part of the file's logic.
                            id="emailOrUsername"
// Line 87: This line performs part of the file's logic.
                            name="emailOrUsername"
// Line 88: This line performs part of the file's logic.
                            type="text"
// Line 89: This line performs part of the file's logic.
                            className="input"
// Line 90: This line performs part of the file's logic.
                            value={formData.emailOrUsername}
// Line 91: This line performs part of the file's logic.
                            onChange={handleChange}
// Line 92: This line performs part of the file's logic.
                            placeholder="Enter email or username"
// Line 93: This line performs part of the file's logic.
                            required
// Line 94: This line performs part of the file's logic.
                            autoComplete="username"
// Line 95: This line performs part of the file's logic.
                        />
// Line 96: Render a UI element in JSX.
                    </div>

// Line 98: Render a UI element in JSX.
                    <div className="form-group">
// Line 99: Render a UI element in JSX.
                        <label className="label" htmlFor="password">
// Line 100: This line performs part of the file's logic.
                            Password
// Line 101: Render a UI element in JSX.
                        </label>
// Line 102: Render a UI element in JSX.
                        <input
// Line 103: This line performs part of the file's logic.
                            id="password"
// Line 104: This line performs part of the file's logic.
                            name="password"
// Line 105: This line performs part of the file's logic.
                            type="password"
// Line 106: This line performs part of the file's logic.
                            className="input"
// Line 107: This line performs part of the file's logic.
                            value={formData.password}
// Line 108: This line performs part of the file's logic.
                            onChange={handleChange}
// Line 109: This line performs part of the file's logic.
                            placeholder="Enter password"
// Line 110: This line performs part of the file's logic.
                            required
// Line 111: This line performs part of the file's logic.
                            autoComplete="current-password"
// Line 112: This line performs part of the file's logic.
                        />
// Line 113: Render a UI element in JSX.
                    </div>

// Line 115: Render a UI element in JSX.
                    <div className="form-footer">
// Line 116: Render a UI element in JSX.
                        <Link to="/forgot-password" className="auth-link">
// Line 117: This line performs part of the file's logic.
                            Forgot password?
// Line 118: Render a UI element in JSX.
                        </Link>
// Line 119: Render a UI element in JSX.
                    </div>

// Line 121: Render a UI element in JSX.
                    <button
// Line 122: This line performs part of the file's logic.
                        type="submit"
// Line 123: This line performs part of the file's logic.
                        className="btn btn-gold w-full"
// Line 124: This line performs part of the file's logic.
                        disabled={isSubmitting}
// Line 125: This line performs part of the file's logic.
                    >
// Line 126: This line performs part of the file's logic.
                        {isSubmitting ? 'Signing in...' : 'Sign In'}
// Line 127: Render a UI element in JSX.
                    </button>
// Line 128: Render a UI element in JSX.
                </form>

// Line 130: Render a UI element in JSX.
                <div className="auth-divider">
// Line 131: Render a UI element in JSX.
                    <span>or</span>
// Line 132: Render a UI element in JSX.
                </div>

// Line 134: Render a UI element in JSX.
                <button
// Line 135: This line performs part of the file's logic.
                    type="button"
// Line 136: This line performs part of the file's logic.
                    className="btn btn-outline w-full google-btn"
// Line 137: This line performs part of the file's logic.
                    onClick={handleGoogleLogin}
// Line 138: This line performs part of the file's logic.
                >
// Line 139: Render a UI element in JSX.
                    <svg className="google-icon" viewBox="0 0 24 24">
// Line 140: Render a UI element in JSX.
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
// Line 141: Render a UI element in JSX.
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
// Line 142: Render a UI element in JSX.
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
// Line 143: Render a UI element in JSX.
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
// Line 144: Render a UI element in JSX.
                    </svg>
// Line 145: This line performs part of the file's logic.
                    Continue with Google
// Line 146: Render a UI element in JSX.
                </button>

// Line 148: Render a UI element in JSX.
                <p className="auth-footer-text">
// Line 149: This line performs part of the file's logic.
                    Don't have an account?{' '}
// Line 150: Render a UI element in JSX.
                    <Link to="/register" className="auth-link">
// Line 151: This line performs part of the file's logic.
                        Sign up
// Line 152: Render a UI element in JSX.
                    </Link>
// Line 153: Render a UI element in JSX.
                </p>
// Line 154: Render a UI element in JSX.
            </div>
// Line 155: Render a UI element in JSX.
        </div>
// Line 156: This line performs part of the file's logic.
    );
// Line 157: This line performs part of the file's logic.
}

// Line 159: Export the main value so other files can import it.
export default LoginPage;

