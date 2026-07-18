// Explained copy of: frontend/src/pages/NotFoundPage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { Link } from 'react-router-dom';
// Line 2: Import a module or dependency used in this file.
import './NotFoundPage.css';

/**
 * 404 Not Found Page
 */
// Line 7: Define a named function (often a React component or helper).
function NotFoundPage() {
// Line 8: Return a value (often JSX or data) from this function.
    return (
// Line 9: Render a UI element in JSX.
        <div className="container">
// Line 10: Render a UI element in JSX.
            <div className="not-found-page animate-fadeIn">
// Line 11: Render a UI element in JSX.
                <h1 className="error-code">404</h1>
// Line 12: Render a UI element in JSX.
                <h2>Page Not Found</h2>
// Line 13: Render a UI element in JSX.
                <p>The page you're looking for doesn't exist.</p>
// Line 14: Render a UI element in JSX.
                <Link to="/" className="btn btn-primary">
// Line 15: This line performs part of the file's logic.
                    Return Home
// Line 16: Render a UI element in JSX.
                </Link>
// Line 17: Render a UI element in JSX.
            </div>
// Line 18: Render a UI element in JSX.
        </div>
// Line 19: This line performs part of the file's logic.
    );
// Line 20: This line performs part of the file's logic.
}

// Line 22: Export the main value so other files can import it.
export default NotFoundPage;
