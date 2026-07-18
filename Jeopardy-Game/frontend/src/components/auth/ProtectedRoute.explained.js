// Explained copy of: frontend/src/components/auth/ProtectedRoute.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { Navigate, useLocation } from 'react-router-dom';
// Line 2: Import a module or dependency used in this file.
import { useAuth } from '../../context/AuthContext';
// Line 3: Import a module or dependency used in this file.
import LoadingSpinner from '../common/LoadingSpinner';

/**
 * Protected Route Component
 * Redirects to login if not authenticated
 */
// Line 9: Define a named function (often a React component or helper).
function ProtectedRoute({ children }) {
// Line 10: Define a variable or constant for later use.
    const { isAuthenticated, isLoading } = useAuth();
// Line 11: Define a variable or constant for later use.
    const location = useLocation();

// Line 13: Start a conditional check to choose different logic.
    if (isLoading) {
// Line 14: Return a value (often JSX or data) from this function.
        return (
// Line 15: Render a UI element in JSX.
            <div className="container flex items-center justify-center min-h-screen">
// Line 16: Render a UI element in JSX.
                <LoadingSpinner message="Loading..." />
// Line 17: Render a UI element in JSX.
            </div>
// Line 18: This line performs part of the file's logic.
        );
// Line 19: This line performs part of the file's logic.
    }

// Line 21: Start a conditional check to choose different logic.
    if (!isAuthenticated) {
// Line 22: Return a value (often JSX or data) from this function.
        return <Navigate to="/login" state={{ from: location }} replace />;
// Line 23: This line performs part of the file's logic.
    }

// Line 25: Return a value (often JSX or data) from this function.
    return children;
// Line 26: This line performs part of the file's logic.
}

// Line 28: Export the main value so other files can import it.
export default ProtectedRoute;

