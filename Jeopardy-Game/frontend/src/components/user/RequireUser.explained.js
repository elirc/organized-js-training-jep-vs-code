// Explained copy of: frontend/src/components/user/RequireUser.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { Navigate, useLocation } from 'react-router-dom';
// Line 2: Import a module or dependency used in this file.
import { useUser } from '../../context/UserContext';
// Line 3: Import a module or dependency used in this file.
import LoadingSpinner from '../common/LoadingSpinner';

// Line 5: Define a named function (often a React component or helper).
function RequireUser({ children }) {
// Line 6: Define a variable or constant for later use.
    const { user, isLoading } = useUser();
// Line 7: Define a variable or constant for later use.
    const location = useLocation();

// Line 9: Start a conditional check to choose different logic.
    if (isLoading) {
// Line 10: Return a value (often JSX or data) from this function.
        return (
// Line 11: Render a UI element in JSX.
            <div className="container">
// Line 12: Render a UI element in JSX.
                <LoadingSpinner message="Loading profile..." />
// Line 13: Render a UI element in JSX.
            </div>
// Line 14: This line performs part of the file's logic.
        );
// Line 15: This line performs part of the file's logic.
    }

// Line 17: Start a conditional check to choose different logic.
    if (!user) {
// Line 18: Return a value (often JSX or data) from this function.
        return <Navigate to="/profile" state={{ from: location }} replace />;
// Line 19: This line performs part of the file's logic.
    }

// Line 21: Return a value (often JSX or data) from this function.
    return children;
// Line 22: This line performs part of the file's logic.
}

// Line 24: Export the main value so other files can import it.
export default RequireUser;
