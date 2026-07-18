// Explained copy of: frontend/src/context/UserContext.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { createContext, useContext, useEffect, useState } from 'react';
// Line 2: Import a module or dependency used in this file.
import { userApi } from '../api';

// Line 4: Define a variable or constant for later use.
const UserContext = createContext(null);

// Line 6: Export a value for use in other modules.
export function UserProvider({ children }) {
// Line 7: Define a variable or constant for later use.
    const [user, setUser] = useState(null);
// Line 8: Define a variable or constant for later use.
    const [isLoading, setIsLoading] = useState(true);
// Line 9: Define a variable or constant for later use.
    const [error, setError] = useState(null);

// Line 11: Define a variable or constant for later use.
    const loadUser = async (userId) => {
// Line 12: This line performs part of the file's logic.
        try {
// Line 13: Define a variable or constant for later use.
            const response = await userApi.getById(userId);
// Line 14: This line performs part of the file's logic.
            setUser(response.data);
// Line 15: This line performs part of the file's logic.
        } catch (err) {
// Line 16: This line performs part of the file's logic.
            localStorage.removeItem('userId');
// Line 17: This line performs part of the file's logic.
            setUser(null);
// Line 18: This line performs part of the file's logic.
        }
// Line 19: This line performs part of the file's logic.
    };

// Line 21: Set up a side effect that runs after render.
    useEffect(() => {
// Line 22: Define a variable or constant for later use.
        const storedId = localStorage.getItem('userId');
// Line 23: Start a conditional check to choose different logic.
        if (storedId) {
// Line 24: This line performs part of the file's logic.
            loadUser(storedId).finally(() => setIsLoading(false));
// Line 25: This line performs part of the file's logic.
        } else {
// Line 26: This line performs part of the file's logic.
            setIsLoading(false);
// Line 27: This line performs part of the file's logic.
        }
// Line 28: This line performs part of the file's logic.
    }, []);

// Line 30: Define a variable or constant for later use.
    const createProfile = async (username) => {
// Line 31: This line performs part of the file's logic.
        setError(null);
// Line 32: This line performs part of the file's logic.
        try {
// Line 33: Define a variable or constant for later use.
            const response = await userApi.create({ username });
// Line 34: This line performs part of the file's logic.
            localStorage.setItem('userId', response.data.id);
// Line 35: This line performs part of the file's logic.
            setUser(response.data);
// Line 36: Return a value (often JSX or data) from this function.
            return { success: true };
// Line 37: This line performs part of the file's logic.
        } catch (err) {
// Line 38: This line performs part of the file's logic.
            setError(err.message);
// Line 39: Return a value (often JSX or data) from this function.
            return { success: false, error: err.message };
// Line 40: This line performs part of the file's logic.
        }
// Line 41: This line performs part of the file's logic.
    };

// Line 43: Define a variable or constant for later use.
    const switchUser = async (userId) => {
// Line 44: This line performs part of the file's logic.
        setError(null);
// Line 45: This line performs part of the file's logic.
        try {
// Line 46: This line performs part of the file's logic.
            localStorage.setItem('userId', userId);
// Line 47: This line performs part of the file's logic.
            await loadUser(userId);
// Line 48: Return a value (often JSX or data) from this function.
            return { success: true };
// Line 49: This line performs part of the file's logic.
        } catch (err) {
// Line 50: This line performs part of the file's logic.
            setError(err.message);
// Line 51: Return a value (often JSX or data) from this function.
            return { success: false, error: err.message };
// Line 52: This line performs part of the file's logic.
        }
// Line 53: This line performs part of the file's logic.
    };

// Line 55: Define a variable or constant for later use.
    const clearUser = () => {
// Line 56: This line performs part of the file's logic.
        localStorage.removeItem('userId');
// Line 57: This line performs part of the file's logic.
        setUser(null);
// Line 58: This line performs part of the file's logic.
    };

// Line 60: Define a variable or constant for later use.
    const value = {
// Line 61: This line performs part of the file's logic.
        user,
// Line 62: This line performs part of the file's logic.
        isLoading,
// Line 63: This line performs part of the file's logic.
        error,
// Line 64: This line performs part of the file's logic.
        createProfile,
// Line 65: This line performs part of the file's logic.
        switchUser,
// Line 66: This line performs part of the file's logic.
        clearUser,
// Line 67: This line performs part of the file's logic.
        refreshUser: () => (user ? loadUser(user.id) : Promise.resolve()),
// Line 68: This line performs part of the file's logic.
    };

// Line 70: Return a value (often JSX or data) from this function.
    return (
// Line 71: Render a UI element in JSX.
        <UserContext.Provider value={value}>
// Line 72: This line performs part of the file's logic.
            {children}
// Line 73: Render a UI element in JSX.
        </UserContext.Provider>
// Line 74: This line performs part of the file's logic.
    );
// Line 75: This line performs part of the file's logic.
}

// Line 77: Export a value for use in other modules.
export function useUser() {
// Line 78: Define a variable or constant for later use.
    const context = useContext(UserContext);
// Line 79: Start a conditional check to choose different logic.
    if (!context) {
// Line 80: This line performs part of the file's logic.
        throw new Error('useUser must be used within a UserProvider');
// Line 81: This line performs part of the file's logic.
    }
// Line 82: Return a value (often JSX or data) from this function.
    return context;
// Line 83: This line performs part of the file's logic.
}

// Line 85: Export the main value so other files can import it.
export default UserContext;
