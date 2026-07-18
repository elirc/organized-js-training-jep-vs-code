import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import RequireUser from './components/user/RequireUser';

import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import FriendsPage from './pages/FriendsPage';
import MyGamesPage from './pages/MyGamesPage';
import SharedGamesPage from './pages/SharedGamesPage';
import PublicGamesPage from './pages/PublicGamesPage';
import GameEditorPage from './pages/GameEditorPage';
import GameSetupPage from './pages/GameSetupPage';
import GameBoardPage from './pages/GameBoardPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="admin" element={<AdminPage />} />

                <Route
                    path="dashboard"
                    element={
                        <RequireUser>
                            <DashboardPage />
                        </RequireUser>
                    }
                />
                <Route
                    path="friends"
                    element={
                        <RequireUser>
                            <FriendsPage />
                        </RequireUser>
                    }
                />
                <Route
                    path="games"
                    element={
                        <RequireUser>
                            <MyGamesPage />
                        </RequireUser>
                    }
                />
                <Route
                    path="games/shared"
                    element={
                        <RequireUser>
                            <SharedGamesPage />
                        </RequireUser>
                    }
                />
                <Route path="games/public" element={<PublicGamesPage />} />
                <Route
                    path="games/new"
                    element={
                        <RequireUser>
                            <GameEditorPage />
                        </RequireUser>
                    }
                />
                <Route
                    path="games/:gameId/edit"
                    element={
                        <RequireUser>
                            <GameEditorPage />
                        </RequireUser>
                    }
                />

                <Route path="setup/:gameId" element={<GameSetupPage />} />
                <Route path="play/:sessionId" element={<GameBoardPage />} />

                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}

export default App;
