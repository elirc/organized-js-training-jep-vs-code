// Explained copy of: frontend/src/pages/auth/ForgotPasswordPage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState } from 'react';
// Line 2: Import a module or dependency used in this file.
import { Link } from 'react-router-dom';
// Line 3: Import a module or dependency used in this file.
import { useAuth } from '../../context/AuthContext';
// Line 4: Import a module or dependency used in this file.
import './AuthPages.css';

/**
 * Forgot Password Page
 */
// Line 9: Define a named function (often a React component or helper).
function ForgotPasswordPage() {
// Line 10: Define a variable or constant for later use.
    const { forgotPassword } = useAuth();

// Line 12: Define a variable or constant for later use.
    const [email, setEmail] = useState('');
// Line 13: Define a variable or constant for later use.
    const [error, setError] = useState('');
// Line 14: Define a variable or constant for later use.
    const [success, setSuccess] = useState(false);
// Line 15: Define a variable or constant for later use.
    const [isSubmitting, setIsSubmitting] = useState(false);

// Line 17: Define a variable or constant for later use.
    const handleSubmit = async (e) => {
// Line 18: This line performs part of the file's logic.
        e.preventDefault();
// Line 19: This line performs part of the file's logic.
        setError('');
// Line 20: This line performs part of the file's logic.
        setIsSubmitting(true);

// Line 22: Define a variable or constant for later use.
        const result = await forgotPassword(email);
        
// Line 24: Start a conditional check to choose different logic.
        if (result.success) {
// Line 25: This line performs part of the file's logic.
            setSuccess(true);
// Line 26: This line performs part of the file's logic.
        } else {
// Line 27: This line performs part of the file's logic.
            setError(result.error);
// Line 28: This line performs part of the file's logic.
        }
        
// Line 30: This line performs part of the file's logic.
        setIsSubmitting(false);
// Line 31: This line performs part of the file's logic.
    };

// Line 33: Start a conditional check to choose different logic.
    if (success) {
// Line 34: Return a value (often JSX or data) from this function.
        return (
// Line 35: Render a UI element in JSX.
            <div className="auth-page">
// Line 36: Render a UI element in JSX.
                <div className="auth-container animate-fadeIn">
// Line 37: Render a UI element in JSX.
                    <div className="auth-header">
// Line 38: Render a UI element in JSX.
                        <h1 className="auth-title">Check Your Email</h1>
// Line 39: Render a UI element in JSX.
                        <p className="auth-subtitle">
// Line 40: This line performs part of the file's logic.
                            If an account exists with that email, we've sent password reset instructions.
// Line 41: Render a UI element in JSX.
                        </p>
// Line 42: Render a UI element in JSX.
                    </div>

// Line 44: Render a UI element in JSX.
                    <Link to="/login" className="btn btn-gold w-full">
// Line 45: This line performs part of the file's logic.
                        Back to Login
// Line 46: Render a UI element in JSX.
                    </Link>
// Line 47: Render a UI element in JSX.
                </div>
// Line 48: Render a UI element in JSX.
            </div>
// Line 49: This line performs part of the file's logic.
        );
// Line 50: This line performs part of the file's logic.
    }

// Line 52: Return a value (often JSX or data) from this function.
    return (
// Line 53: Render a UI element in JSX.
        <div className="auth-page">
// Line 54: Render a UI element in JSX.
            <div className="auth-container animate-fadeIn">
// Line 55: Render a UI element in JSX.
                <div className="auth-header">
// Line 56: Render a UI element in JSX.
                    <h1 className="auth-title">Forgot Password</h1>
// Line 57: Render a UI element in JSX.
                    <p className="auth-subtitle">
// Line 58: This line performs part of the file's logic.
                        Enter your email and we'll send you a reset link
// Line 59: Render a UI element in JSX.
                    </p>
// Line 60: Render a UI element in JSX.
                </div>

// Line 62: This line performs part of the file's logic.
                {error && (
// Line 63: Render a UI element in JSX.
                    <div className="auth-error">
// Line 64: This line performs part of the file's logic.
                        {error}
// Line 65: Render a UI element in JSX.
                    </div>
// Line 66: This line performs part of the file's logic.
                )}

// Line 68: Render a UI element in JSX.
                <form className="auth-form" onSubmit={handleSubmit}>
// Line 69: Render a UI element in JSX.
                    <div className="form-group">
// Line 70: Render a UI element in JSX.
                        <label className="label" htmlFor="email">
// Line 71: This line performs part of the file's logic.
                            Email
// Line 72: Render a UI element in JSX.
                        </label>
// Line 73: Render a UI element in JSX.
                        <input
// Line 74: This line performs part of the file's logic.
                            id="email"
// Line 75: This line performs part of the file's logic.
                            type="email"
// Line 76: This line performs part of the file's logic.
                            className="input"
// Line 77: This line performs part of the file's logic.
                            value={email}
// Line 78: This line performs part of the file's logic.
                            onChange={(e) => setEmail(e.target.value)}
// Line 79: This line performs part of the file's logic.
                            placeholder="Enter your email"
// Line 80: This line performs part of the file's logic.
                            required
// Line 81: This line performs part of the file's logic.
                        />
// Line 82: Render a UI element in JSX.
                    </div>

// Line 84: Render a UI element in JSX.
                    <button
// Line 85: This line performs part of the file's logic.
                        type="submit"
// Line 86: This line performs part of the file's logic.
                        className="btn btn-gold w-full"
// Line 87: This line performs part of the file's logic.
                        disabled={isSubmitting}
// Line 88: This line performs part of the file's logic.
                    >
// Line 89: This line performs part of the file's logic.
                        {isSubmitting ? 'Sending...' : 'Send Reset Link'}
// Line 90: Render a UI element in JSX.
                    </button>
// Line 91: Render a UI element in JSX.
                </form>

// Line 93: Render a UI element in JSX.
                <p className="auth-footer-text">
// Line 94: This line performs part of the file's logic.
                    Remember your password?{' '}
// Line 95: Render a UI element in JSX.
                    <Link to="/login" className="auth-link">
// Line 96: This line performs part of the file's logic.
                        Sign in
// Line 97: Render a UI element in JSX.
                    </Link>
// Line 98: Render a UI element in JSX.
                </p>
// Line 99: Render a UI element in JSX.
            </div>
// Line 100: Render a UI element in JSX.
        </div>
// Line 101: This line performs part of the file's logic.
    );
// Line 102: This line performs part of the file's logic.
}

// Line 104: Export the main value so other files can import it.
export default ForgotPasswordPage;

