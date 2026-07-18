// Explained copy of: frontend/src/components/common/LoadingSpinner.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import './LoadingSpinner.css';

/**
 * Loading Spinner Component
 */
// Line 6: Define a named function (often a React component or helper).
function LoadingSpinner({ message = 'Loading...' }) {
// Line 7: Return a value (often JSX or data) from this function.
    return (
// Line 8: Render a UI element in JSX.
        <div className="loading-spinner">
// Line 9: Render a UI element in JSX.
            <div className="spinner"></div>
// Line 10: Render a UI element in JSX.
            <p className="loading-message">{message}</p>
// Line 11: Render a UI element in JSX.
        </div>
// Line 12: This line performs part of the file's logic.
    );
// Line 13: This line performs part of the file's logic.
}

// Line 15: Export the main value so other files can import it.
export default LoadingSpinner;
