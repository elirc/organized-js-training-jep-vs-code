// Explained copy of: frontend/src/App.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { Routes, Route } from 'react-router-dom';
// Line 2: Import a module or dependency used in this file.
import Layout from './components/layout/Layout';
// Line 3: Import a module or dependency used in this file.
import RequireUser from './components/user/RequireUser';

// Line 5: Import a module or dependency used in this file.
import HomePage from './pages/HomePage';
// Line 6: Import a module or dependency used in this file.
import DashboardPage from './pages/DashboardPage';
// Line 7: Import a module or dependency used in this file.
import FriendsPage from './pages/FriendsPage';
// Line 8: Import a module or dependency used in this file.
import MyGamesPage from './pages/MyGamesPage';
// Line 9: Import a module or dependency used in this file.
import SharedGamesPage from './pages/SharedGamesPage';
// Line 10: Import a module or dependency used in this file.
import PublicGamesPage from './pages/PublicGamesPage';
// Line 11: Import a module or dependency used in this file.
import GameEditorPage from './pages/GameEditorPage';
// Line 12: Import a module or dependency used in this file.
import GameSetupPage from './pages/GameSetupPage';
// Line 13: Import a module or dependency used in this file.
import GameBoardPage from './pages/GameBoardPage';
// Line 14: Import a module or dependency used in this file.
import ProfilePage from './pages/ProfilePage';
// Line 15: Import a module or dependency used in this file.
import AdminPage from './pages/AdminPage';
// Line 16: Import a module or dependency used in this file.
import NotFoundPage from './pages/NotFoundPage';

// Line 18: Define a named function (often a React component or helper).
function App() {
// Line 19: Return a value (often JSX or data) from this function.
    return (
// Line 20: Render a UI element in JSX.
        <Routes>
// Line 21: Render a UI element in JSX.
            <Route path="/" element={<Layout />}>
// Line 22: Render a UI element in JSX.
                <Route index element={<HomePage />} />
// Line 23: Render a UI element in JSX.
                <Route path="profile" element={<ProfilePage />} />
// Line 24: Render a UI element in JSX.
                <Route path="admin" element={<AdminPage />} />

// Line 26: Render a UI element in JSX.
                <Route
// Line 27: This line performs part of the file's logic.
                    path="dashboard"
// Line 28: This line performs part of the file's logic.
                    element={
// Line 29: Render a UI element in JSX.
                        <RequireUser>
// Line 30: Render a UI element in JSX.
                            <DashboardPage />
// Line 31: Render a UI element in JSX.
                        </RequireUser>
// Line 32: This line performs part of the file's logic.
                    }
// Line 33: This line performs part of the file's logic.
                />
// Line 34: Render a UI element in JSX.
                <Route
// Line 35: This line performs part of the file's logic.
                    path="friends"
// Line 36: This line performs part of the file's logic.
                    element={
// Line 37: Render a UI element in JSX.
                        <RequireUser>
// Line 38: Render a UI element in JSX.
                            <FriendsPage />
// Line 39: Render a UI element in JSX.
                        </RequireUser>
// Line 40: This line performs part of the file's logic.
                    }
// Line 41: This line performs part of the file's logic.
                />
// Line 42: Render a UI element in JSX.
                <Route
// Line 43: This line performs part of the file's logic.
                    path="games"
// Line 44: This line performs part of the file's logic.
                    element={
// Line 45: Render a UI element in JSX.
                        <RequireUser>
// Line 46: Render a UI element in JSX.
                            <MyGamesPage />
// Line 47: Render a UI element in JSX.
                        </RequireUser>
// Line 48: This line performs part of the file's logic.
                    }
// Line 49: This line performs part of the file's logic.
                />
// Line 50: Render a UI element in JSX.
                <Route
// Line 51: This line performs part of the file's logic.
                    path="games/shared"
// Line 52: This line performs part of the file's logic.
                    element={
// Line 53: Render a UI element in JSX.
                        <RequireUser>
// Line 54: Render a UI element in JSX.
                            <SharedGamesPage />
// Line 55: Render a UI element in JSX.
                        </RequireUser>
// Line 56: This line performs part of the file's logic.
                    }
// Line 57: This line performs part of the file's logic.
                />
// Line 58: Render a UI element in JSX.
                <Route path="games/public" element={<PublicGamesPage />} />
// Line 59: Render a UI element in JSX.
                <Route
// Line 60: This line performs part of the file's logic.
                    path="games/new"
// Line 61: This line performs part of the file's logic.
                    element={
// Line 62: Render a UI element in JSX.
                        <RequireUser>
// Line 63: Render a UI element in JSX.
                            <GameEditorPage />
// Line 64: Render a UI element in JSX.
                        </RequireUser>
// Line 65: This line performs part of the file's logic.
                    }
// Line 66: This line performs part of the file's logic.
                />
// Line 67: Render a UI element in JSX.
                <Route
// Line 68: This line performs part of the file's logic.
                    path="games/:gameId/edit"
// Line 69: This line performs part of the file's logic.
                    element={
// Line 70: Render a UI element in JSX.
                        <RequireUser>
// Line 71: Render a UI element in JSX.
                            <GameEditorPage />
// Line 72: Render a UI element in JSX.
                        </RequireUser>
// Line 73: This line performs part of the file's logic.
                    }
// Line 74: This line performs part of the file's logic.
                />

// Line 76: Render a UI element in JSX.
                <Route path="setup/:gameId" element={<GameSetupPage />} />
// Line 77: Render a UI element in JSX.
                <Route path="play/:sessionId" element={<GameBoardPage />} />

// Line 79: Render a UI element in JSX.
                <Route path="*" element={<NotFoundPage />} />
// Line 80: Render a UI element in JSX.
            </Route>
// Line 81: Render a UI element in JSX.
        </Routes>
// Line 82: This line performs part of the file's logic.
    );
// Line 83: This line performs part of the file's logic.
}

// Line 85: Export the main value so other files can import it.
export default App;
