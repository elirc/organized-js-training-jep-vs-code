// Explained copy of: frontend/src/pages/auth/RegisterPage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState } from 'react';
// Line 2: Import a module or dependency used in this file.
import { Link, useNavigate } from 'react-router-dom';
// Line 3: Import a module or dependency used in this file.
import { useAuth } from '../../context/AuthContext';
// Line 4: Import a module or dependency used in this file.
import './AuthPages.css';

/**
 * Register Page
 */
// Line 9: Define a named function (often a React component or helper).
function RegisterPage() {
// Line 10: Define a variable or constant for later use.
    const navigate = useNavigate();
// Line 11: Define a variable or constant for later use.
    const { register } = useAuth();

// Line 13: Define a variable or constant for later use.
    const [formData, setFormData] = useState({
// Line 14: This line performs part of the file's logic.
        email: '',
// Line 15: This line performs part of the file's logic.
        username: '',
// Line 16: This line performs part of the file's logic.
        password: '',
// Line 17: This line performs part of the file's logic.
        confirmPassword: '',
// Line 18: This line performs part of the file's logic.
    });
// Line 19: Define a variable or constant for later use.
    const [error, setError] = useState('');
// Line 20: Define a variable or constant for later use.
    const [isSubmitting, setIsSubmitting] = useState(false);

// Line 22: Define a variable or constant for later use.
    const handleChange = (e) => {
// Line 23: This line performs part of the file's logic.
        setFormData({ ...formData, [e.target.name]: e.target.value });
// Line 24: This line performs part of the file's logic.
        setError('');
// Line 25: This line performs part of the file's logic.
    };

// Line 27: Define a variable or constant for later use.
    const handleSubmit = async (e) => {
// Line 28: This line performs part of the file's logic.
        e.preventDefault();
// Line 29: This line performs part of the file's logic.
        setError('');

        // Validation
// Line 32: Start a conditional check to choose different logic.
        if (formData.password !== formData.confirmPassword) {
// Line 33: This line performs part of the file's logic.
            setError('Passwords do not match');
// Line 34: Return a value (often JSX or data) from this function.
            return;
// Line 35: This line performs part of the file's logic.
        }

// Line 37: Start a conditional check to choose different logic.
        if (formData.password.length < 6) {
// Line 38: This line performs part of the file's logic.
            setError('Password must be at least 6 characters');
// Line 39: Return a value (often JSX or data) from this function.
            return;
// Line 40: This line performs part of the file's logic.
        }

// Line 42: Start a conditional check to choose different logic.
        if (formData.username.length < 3) {
// Line 43: This line performs part of the file's logic.
            setError('Username must be at least 3 characters');
// Line 44: Return a value (often JSX or data) from this function.
            return;
// Line 45: This line performs part of the file's logic.
        }

// Line 47: This line performs part of the file's logic.
        setIsSubmitting(true);

// Line 49: Define a variable or constant for later use.
        const result = await register(formData.email, formData.username, formData.password);
        
// Line 51: Start a conditional check to choose different logic.
        if (result.success) {
// Line 52: This line performs part of the file's logic.
            navigate('/dashboard');
// Line 53: This line performs part of the file's logic.
        } else {
// Line 54: This line performs part of the file's logic.
            setError(result.error);
// Line 55: This line performs part of the file's logic.
        }
        
// Line 57: This line performs part of the file's logic.
        setIsSubmitting(false);
// Line 58: This line performs part of the file's logic.
    };

// Line 60: Return a value (often JSX or data) from this function.
    return (
// Line 61: Render a UI element in JSX.
        <div className="auth-page">
// Line 62: Render a UI element in JSX.
            <div className="auth-container animate-fadeIn">
// Line 63: Render a UI element in JSX.
                <div className="auth-header">
// Line 64: Render a UI element in JSX.
                    <h1 className="auth-title">Create Account</h1>
// Line 65: Render a UI element in JSX.
                    <p className="auth-subtitle">Join Jeopardy and start playing</p>
// Line 66: Render a UI element in JSX.
                </div>

// Line 68: This line performs part of the file's logic.
                {error && (
// Line 69: Render a UI element in JSX.
                    <div className="auth-error">
// Line 70: This line performs part of the file's logic.
                        {error}
// Line 71: Render a UI element in JSX.
                    </div>
// Line 72: This line performs part of the file's logic.
                )}

// Line 74: Render a UI element in JSX.
                <form className="auth-form" onSubmit={handleSubmit}>
// Line 75: Render a UI element in JSX.
                    <div className="form-group">
// Line 76: Render a UI element in JSX.
                        <label className="label" htmlFor="email">
// Line 77: This line performs part of the file's logic.
                            Email
// Line 78: Render a UI element in JSX.
                        </label>
// Line 79: Render a UI element in JSX.
                        <input
// Line 80: This line performs part of the file's logic.
                            id="email"
// Line 81: This line performs part of the file's logic.
                            name="email"
// Line 82: This line performs part of the file's logic.
                            type="email"
// Line 83: This line performs part of the file's logic.
                            className="input"
// Line 84: This line performs part of the file's logic.
                            value={formData.email}
// Line 85: This line performs part of the file's logic.
                            onChange={handleChange}
// Line 86: This line performs part of the file's logic.
                            placeholder="Enter your email"
// Line 87: This line performs part of the file's logic.
                            required
// Line 88: This line performs part of the file's logic.
                            autoComplete="email"
// Line 89: This line performs part of the file's logic.
                        />
// Line 90: Render a UI element in JSX.
                    </div>

// Line 92: Render a UI element in JSX.
                    <div className="form-group">
// Line 93: Render a UI element in JSX.
                        <label className="label" htmlFor="username">
// Line 94: This line performs part of the file's logic.
                            Username
// Line 95: Render a UI element in JSX.
                        </label>
// Line 96: Render a UI element in JSX.
                        <input
// Line 97: This line performs part of the file's logic.
                            id="username"
// Line 98: This line performs part of the file's logic.
                            name="username"
// Line 99: This line performs part of the file's logic.
                            type="text"
// Line 100: This line performs part of the file's logic.
                            className="input"
// Line 101: This line performs part of the file's logic.
                            value={formData.username}
// Line 102: This line performs part of the file's logic.
                            onChange={handleChange}
// Line 103: This line performs part of the file's logic.
                            placeholder="Choose a username"
// Line 104: This line performs part of the file's logic.
                            required
// Line 105: This line performs part of the file's logic.
                            autoComplete="username"
// Line 106: This line performs part of the file's logic.
                        />
// Line 107: Render a UI element in JSX.
                    </div>

// Line 109: Render a UI element in JSX.
                    <div className="form-group">
// Line 110: Render a UI element in JSX.
                        <label className="label" htmlFor="password">
// Line 111: This line performs part of the file's logic.
                            Password
// Line 112: Render a UI element in JSX.
                        </label>
// Line 113: Render a UI element in JSX.
                        <input
// Line 114: This line performs part of the file's logic.
                            id="password"
// Line 115: This line performs part of the file's logic.
                            name="password"
// Line 116: This line performs part of the file's logic.
                            type="password"
// Line 117: This line performs part of the file's logic.
                            className="input"
// Line 118: This line performs part of the file's logic.
                            value={formData.password}
// Line 119: This line performs part of the file's logic.
                            onChange={handleChange}
// Line 120: This line performs part of the file's logic.
                            placeholder="Create a password (min 6 chars)"
// Line 121: This line performs part of the file's logic.
                            required
// Line 122: This line performs part of the file's logic.
                            autoComplete="new-password"
// Line 123: This line performs part of the file's logic.
                        />
// Line 124: Render a UI element in JSX.
                    </div>

// Line 126: Render a UI element in JSX.
                    <div className="form-group">
// Line 127: Render a UI element in JSX.
                        <label className="label" htmlFor="confirmPassword">
// Line 128: This line performs part of the file's logic.
                            Confirm Password
// Line 129: Render a UI element in JSX.
                        </label>
// Line 130: Render a UI element in JSX.
                        <input
// Line 131: This line performs part of the file's logic.
                            id="confirmPassword"
// Line 132: This line performs part of the file's logic.
                            name="confirmPassword"
// Line 133: This line performs part of the file's logic.
                            type="password"
// Line 134: This line performs part of the file's logic.
                            className="input"
// Line 135: This line performs part of the file's logic.
                            value={formData.confirmPassword}
// Line 136: This line performs part of the file's logic.
                            onChange={handleChange}
// Line 137: This line performs part of the file's logic.
                            placeholder="Confirm your password"
// Line 138: This line performs part of the file's logic.
                            required
// Line 139: This line performs part of the file's logic.
                            autoComplete="new-password"
// Line 140: This line performs part of the file's logic.
                        />
// Line 141: Render a UI element in JSX.
                    </div>

// Line 143: Render a UI element in JSX.
                    <button
// Line 144: This line performs part of the file's logic.
                        type="submit"
// Line 145: This line performs part of the file's logic.
                        className="btn btn-gold w-full"
// Line 146: This line performs part of the file's logic.
                        disabled={isSubmitting}
// Line 147: This line performs part of the file's logic.
                    >
// Line 148: This line performs part of the file's logic.
                        {isSubmitting ? 'Creating account...' : 'Create Account'}
// Line 149: Render a UI element in JSX.
                    </button>
// Line 150: Render a UI element in JSX.
                </form>

// Line 152: Render a UI element in JSX.
                <p className="auth-footer-text">
// Line 153: This line performs part of the file's logic.
                    Already have an account?{' '}
// Line 154: Render a UI element in JSX.
                    <Link to="/login" className="auth-link">
// Line 155: This line performs part of the file's logic.
                        Sign in
// Line 156: Render a UI element in JSX.
                    </Link>
// Line 157: Render a UI element in JSX.
                </p>
// Line 158: Render a UI element in JSX.
            </div>
// Line 159: Render a UI element in JSX.
        </div>
// Line 160: This line performs part of the file's logic.
    );
// Line 161: This line performs part of the file's logic.
}

// Line 163: Export the main value so other files can import it.
export default RegisterPage;

