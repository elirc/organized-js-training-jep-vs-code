// Explained copy of: frontend/src/components/layout/Layout.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { Outlet } from 'react-router-dom';
// Line 2: Import a module or dependency used in this file.
import Header from './Header';
// Line 3: Import a module or dependency used in this file.
import './Layout.css';

/**
 * Layout Component
 * Main layout wrapper with header
 */
// Line 9: Define a named function (often a React component or helper).
function Layout() {
// Line 10: Return a value (often JSX or data) from this function.
    return (
// Line 11: Render a UI element in JSX.
        <div className="layout">
// Line 12: Render a UI element in JSX.
            <Header />
// Line 13: Render a UI element in JSX.
            <main className="main-content">
// Line 14: Render a UI element in JSX.
                <Outlet />
// Line 15: Render a UI element in JSX.
            </main>
// Line 16: Render a UI element in JSX.
        </div>
// Line 17: This line performs part of the file's logic.
    );
// Line 18: This line performs part of the file's logic.
}

// Line 20: Export the main value so other files can import it.
export default Layout;
