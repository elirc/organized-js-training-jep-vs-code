// Explained copy of: frontend/src/main.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import React from 'react';
// Line 2: Import a module or dependency used in this file.
import ReactDOM from 'react-dom/client';
// Line 3: Import a module or dependency used in this file.
import { BrowserRouter } from 'react-router-dom';
// Line 4: Import a module or dependency used in this file.
import App from './App';
// Line 5: Import a module or dependency used in this file.
import { UserProvider } from './context/UserContext';
// Line 6: Import a module or dependency used in this file.
import { GameProvider } from './context/GameContext';
// Line 7: Import a module or dependency used in this file.
import './styles/index.css';

// Line 9: This line performs part of the file's logic.
ReactDOM.createRoot(document.getElementById('root')).render(
// Line 10: Render a UI element in JSX.
    <React.StrictMode>
// Line 11: Render a UI element in JSX.
        <BrowserRouter>
// Line 12: Render a UI element in JSX.
            <UserProvider>
// Line 13: Render a UI element in JSX.
                <GameProvider>
// Line 14: Render a UI element in JSX.
                    <App />
// Line 15: Render a UI element in JSX.
                </GameProvider>
// Line 16: Render a UI element in JSX.
            </UserProvider>
// Line 17: Render a UI element in JSX.
        </BrowserRouter>
// Line 18: Render a UI element in JSX.
    </React.StrictMode>
// Line 19: This line performs part of the file's logic.
);
