import { createContext, useContext, useEffect, useState } from 'react';
import { userApi } from '../api';

const UserContext = createContext(null);

export function UserProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadUser = async (userId) => {
        try {
            const response = await userApi.getById(userId);
            setUser(response.data);
        } catch (err) {
            localStorage.removeItem('userId');
            setUser(null);
        }
    };

    useEffect(() => {
        const storedId = localStorage.getItem('userId');
        if (storedId) {
            loadUser(storedId).finally(() => setIsLoading(false));
        } else {
            setIsLoading(false);
        }
    }, []);

    const createProfile = async (username) => {
        setError(null);
        try {
            const response = await userApi.create({ username });
            localStorage.setItem('userId', response.data.id);
            setUser(response.data);
            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        }
    };

    const switchUser = async (userId) => {
        setError(null);
        try {
            localStorage.setItem('userId', userId);
            await loadUser(userId);
            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        }
    };

    const clearUser = () => {
        localStorage.removeItem('userId');
        setUser(null);
    };

    const value = {
        user,
        isLoading,
        error,
        createProfile,
        switchUser,
        clearUser,
        refreshUser: () => (user ? loadUser(user.id) : Promise.resolve()),
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
}

export default UserContext;
