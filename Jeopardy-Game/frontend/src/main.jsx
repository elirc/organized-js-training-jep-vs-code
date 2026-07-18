import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { UserProvider } from './context/UserContext';
import { GameProvider } from './context/GameContext';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <UserProvider>
                <GameProvider>
                    <App />
                </GameProvider>
            </UserProvider>
        </BrowserRouter>
    </React.StrictMode>
);
