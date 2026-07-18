// Explained copy of: frontend/src/context/AuthContext.jsx
// This file adds beginner-friendly comments above each line.

/**
 * ============================================
 * AUTHENTICATION CONTEXT - The "Global Auth Manager"
 * ============================================
 *
 * This is React's way of sharing authentication state across the entire app!
 * Think of it as a "global variable" that any component can access.
 *
 * WHY DO WE NEED CONTEXT?
 * - Authentication state (user info, login status) is needed by MANY components
 * - Without context, we'd have to pass user data down through 10+ component layers
 * - Context provides a central place to manage and access auth state
 *
 * REACT CONTEXT PATTERN:
 * 1. Create context with createContext()
 * 2. Create Provider component that wraps the app
 * 3. Create custom hook (useAuth) for easy access
 * 4. Any component can use useAuth() to get auth state
 *
 * ALTERNATIVES CONSIDERED:
 * - Redux: More complex, overkill for auth
 * - Props drilling: Messy, error-prone
 * - Local state in each component: Doesn't share data
 */

// Line 26: Import a module or dependency used in this file.
import { createContext, useContext, useState, useEffect } from 'react';
// Line 27: Import a module or dependency used in this file.
import { authApi } from '../api';

/**
 * CREATE THE CONTEXT OBJECT
 *
 * This is like creating an empty "container" for our auth data.
 * null means "no default value" - components MUST use the Provider.
 *
 * WHY NO DEFAULT VALUE?
 * - Forces developers to use AuthProvider wrapper
 * - Prevents bugs from missing provider
 * - Clear error message if used incorrectly
 */
// Line 40: Define a variable or constant for later use.
const AuthContext = createContext(null);

/**
 * THE AUTH PROVIDER COMPONENT - The "Auth Manager"
 *
 * This component provides authentication state to ALL child components.
 * It wraps the entire app in main.jsx, making auth available everywhere.
 *
 * WHAT IT MANAGES:
 * - user: Current user object (null if not logged in)
 * - isLoading: true while checking login status on app start
 * - error: Any authentication errors to display
 *
 * STATE MANAGEMENT PATTERN:
// Line 54: Create component state using React's useState hook.
 * - useState for reactive state (UI updates when these change)
 * - localStorage for persistence (survives browser refresh)
 * - API calls for server validation
 */
// Line 58: Export a value for use in other modules.
export function AuthProvider({ children }) {
    /**
     * STATE VARIABLES - The "current auth status"
     *
     * WHY THESE THREE PIECES OF STATE?
     * - user: Who is logged in (null = nobody)
     * - isLoading: Are we still checking login status?
     * - error: Any login/register errors to show user
     *
     * React will re-render components that use these values when they change!
     */
// Line 69: Define a variable or constant for later use.
    const [user, setUser] = useState(null);        // Current user object
// Line 70: Define a variable or constant for later use.
    const [isLoading, setIsLoading] = useState(true); // Checking login on app start
// Line 71: Define a variable or constant for later use.
    const [error, setError] = useState(null);      // Login/register errors

    /**
     * INITIALIZATION EFFECT - Check for existing login on app start
     *
     * PROBLEM: When user refreshes page, React state resets to null
     * SOLUTION: Check localStorage for saved login session
     *
// Line 79: Set up a side effect that runs after render.
     * useEffect WITH EMPTY DEPENDENCY ARRAY:
     * - Runs only once when component mounts (app starts)
     * - Like componentDidMount in class components
     *
     * WHAT THIS DOES:
     * 1. Check if we have saved token + user in localStorage
     * 2. If yes, verify token is still valid with server
     * 3. Update state with fresh user data
     * 4. If token invalid, logout (clear everything)
     */
// Line 89: Set up a side effect that runs after render.
    useEffect(() => {
        /**
         * GET SAVED DATA FROM BROWSER STORAGE
         *
         * localStorage persists across browser sessions.
         * Unlike React state, it survives page refreshes.
         */
// Line 96: Define a variable or constant for later use.
        const token = localStorage.getItem('token');
// Line 97: Define a variable or constant for later use.
        const savedUser = localStorage.getItem('user');

// Line 99: Start a conditional check to choose different logic.
        if (token && savedUser) {
// Line 100: This line performs part of the file's logic.
            try {
                /**
                 * OPTIMISTIC UI UPDATE
                 *
                 * First, show saved user immediately (fast UI)
                 * Then verify with server (prevent showing stale data)
                 */
// Line 107: This line performs part of the file's logic.
                setUser(JSON.parse(savedUser));

                /**
                 * VERIFY TOKEN WITH SERVER
                 *
                 * PROBLEM: Tokens can expire, users can be banned
                 * SOLUTION: Ask server "is this token still valid?"
                 *
                 * WHY ASYNC/AWAIT PATTERN?
                 * - Promises are complex, async/await makes them readable
                 * - .then() = success handler, .catch() = error handler
                 * - .finally() = runs regardless of success/failure
                 */
// Line 120: This line performs part of the file's logic.
                authApi.getMe()
// Line 121: This line performs part of the file's logic.
                    .then((response) => {
                        // Token valid! Update with fresh user data
// Line 123: This line performs part of the file's logic.
                        setUser(response.data.user);
// Line 124: This line performs part of the file's logic.
                        localStorage.setItem('user', JSON.stringify(response.data.user));
// Line 125: This line performs part of the file's logic.
                    })
// Line 126: This line performs part of the file's logic.
                    .catch(() => {
                        // Token invalid or server error - logout
// Line 128: This line performs part of the file's logic.
                        logout();
// Line 129: This line performs part of the file's logic.
                    })
// Line 130: This line performs part of the file's logic.
                    .finally(() => setIsLoading(false)); // Done checking
// Line 131: This line performs part of the file's logic.
            } catch {
                // JSON.parse failed (corrupted data) - logout
// Line 133: This line performs part of the file's logic.
                logout();
// Line 134: This line performs part of the file's logic.
                setIsLoading(false);
// Line 135: This line performs part of the file's logic.
            }
// Line 136: This line performs part of the file's logic.
        } else {
            // No saved session - not logged in
// Line 138: This line performs part of the file's logic.
            setIsLoading(false);
// Line 139: This line performs part of the file's logic.
        }
// Line 140: This line performs part of the file's logic.
    }, []); // Empty array = run only once on mount

    /**
     * LOGIN FUNCTION - Handle user login
     *
     * This is called when user submits the login form.
     * It talks to the server and updates our auth state.
     *
     * ASYNC/AWAIT PATTERN:
     * - async functions can use await (pause until promise resolves)
     * - Makes asynchronous code look synchronous
     * - Much easier to read than .then() chains
     *
     * ERROR HANDLING PATTERN:
     * - Try/catch blocks handle both network errors and server errors
     * - setError() updates state so UI can show error messages
     * - Return success/error objects for form handling
     */
// Line 158: Define a variable or constant for later use.
    const login = async (emailOrUsername, password) => {
// Line 159: This line performs part of the file's logic.
        try {
            // Clear any previous errors
// Line 161: This line performs part of the file's logic.
            setError(null);

            /**
             * CALL API - Send login request to server
             *
             * authApi.login() returns a Promise that resolves to:
             * { data: { user: {...}, token: "jwt-token-string" } }
             *
             * AWAIT pauses execution until server responds
             */
// Line 171: Define a variable or constant for later use.
            const response = await authApi.login({ emailOrUsername, password });

            /**
             * EXTRACT DATA FROM RESPONSE
             *
             * Destructuring assignment - unpack multiple values at once
             * Equivalent to: const userData = response.data.user; const token = response.data.token;
             */
// Line 179: Define a variable or constant for later use.
            const { user: userData, token } = response.data;

            /**
             * PERSIST TO LOCALSTORAGE
             *
             * PROBLEM: Page refresh loses React state
             * SOLUTION: Save to browser's localStorage
             *
             * WHY BOTH TOKEN AND USER?
             * - Token: For API requests (proof of authentication)
             * - User: For immediate UI updates (faster than API call)
             */
// Line 191: This line performs part of the file's logic.
            localStorage.setItem('token', token);
// Line 192: This line performs part of the file's logic.
            localStorage.setItem('user', JSON.stringify(userData));

            /**
             * UPDATE REACT STATE
             *
             * This triggers re-renders in components using useAuth()
             * UI will update to show logged-in state
             */
// Line 200: This line performs part of the file's logic.
            setUser(userData);

            // Return success for form handling
// Line 203: Return a value (often JSX or data) from this function.
            return { success: true };

// Line 205: This line performs part of the file's logic.
        } catch (err) {
            /**
             * ERROR HANDLING
             *
             * Something went wrong (wrong password, network error, etc.)
             * Update state so UI can show error message
             * Return error info for form validation
             */
// Line 213: This line performs part of the file's logic.
            setError(err.message);
// Line 214: Return a value (often JSX or data) from this function.
            return { success: false, error: err.message };
// Line 215: This line performs part of the file's logic.
        }
// Line 216: This line performs part of the file's logic.
    };

// Line 218: Define a variable or constant for later use.
    const register = async (email, username, password) => {
// Line 219: This line performs part of the file's logic.
        try {
// Line 220: This line performs part of the file's logic.
            setError(null);
// Line 221: Define a variable or constant for later use.
            const response = await authApi.register({ email, username, password });
// Line 222: Define a variable or constant for later use.
            const { user: userData, token } = response.data;
            
// Line 224: This line performs part of the file's logic.
            localStorage.setItem('token', token);
// Line 225: This line performs part of the file's logic.
            localStorage.setItem('user', JSON.stringify(userData));
// Line 226: This line performs part of the file's logic.
            setUser(userData);
            
// Line 228: Return a value (often JSX or data) from this function.
            return { success: true };
// Line 229: This line performs part of the file's logic.
        } catch (err) {
// Line 230: This line performs part of the file's logic.
            setError(err.message);
// Line 231: Return a value (often JSX or data) from this function.
            return { success: false, error: err.message };
// Line 232: This line performs part of the file's logic.
        }
// Line 233: This line performs part of the file's logic.
    };

// Line 235: Define a variable or constant for later use.
    const googleLogin = async (googleData) => {
// Line 236: This line performs part of the file's logic.
        try {
// Line 237: This line performs part of the file's logic.
            setError(null);
// Line 238: Define a variable or constant for later use.
            const response = await authApi.googleAuth(googleData);
// Line 239: Define a variable or constant for later use.
            const { user: userData, token } = response.data;
            
// Line 241: This line performs part of the file's logic.
            localStorage.setItem('token', token);
// Line 242: This line performs part of the file's logic.
            localStorage.setItem('user', JSON.stringify(userData));
// Line 243: This line performs part of the file's logic.
            setUser(userData);
            
// Line 245: Return a value (often JSX or data) from this function.
            return { success: true };
// Line 246: This line performs part of the file's logic.
        } catch (err) {
// Line 247: This line performs part of the file's logic.
            setError(err.message);
// Line 248: Return a value (often JSX or data) from this function.
            return { success: false, error: err.message };
// Line 249: This line performs part of the file's logic.
        }
// Line 250: This line performs part of the file's logic.
    };

// Line 252: Define a variable or constant for later use.
    const logout = () => {
// Line 253: This line performs part of the file's logic.
        localStorage.removeItem('token');
// Line 254: This line performs part of the file's logic.
        localStorage.removeItem('user');
// Line 255: This line performs part of the file's logic.
        setUser(null);
// Line 256: This line performs part of the file's logic.
    };

// Line 258: Define a variable or constant for later use.
    const forgotPassword = async (email) => {
// Line 259: This line performs part of the file's logic.
        try {
// Line 260: This line performs part of the file's logic.
            setError(null);
// Line 261: This line performs part of the file's logic.
            await authApi.forgotPassword(email);
// Line 262: Return a value (often JSX or data) from this function.
            return { success: true };
// Line 263: This line performs part of the file's logic.
        } catch (err) {
// Line 264: This line performs part of the file's logic.
            setError(err.message);
// Line 265: Return a value (often JSX or data) from this function.
            return { success: false, error: err.message };
// Line 266: This line performs part of the file's logic.
        }
// Line 267: This line performs part of the file's logic.
    };

// Line 269: Define a variable or constant for later use.
    const resetPassword = async (token, password) => {
// Line 270: This line performs part of the file's logic.
        try {
// Line 271: This line performs part of the file's logic.
            setError(null);
// Line 272: This line performs part of the file's logic.
            await authApi.resetPassword(token, password);
// Line 273: Return a value (often JSX or data) from this function.
            return { success: true };
// Line 274: This line performs part of the file's logic.
        } catch (err) {
// Line 275: This line performs part of the file's logic.
            setError(err.message);
// Line 276: Return a value (often JSX or data) from this function.
            return { success: false, error: err.message };
// Line 277: This line performs part of the file's logic.
        }
// Line 278: This line performs part of the file's logic.
    };

    /**
     * CONTEXT VALUE - What we provide to child components
     *
     * This object contains everything components need for authentication.
     * Any component can access this via useAuth() hook.
     *
     * COMPUTED PROPERTIES:
     * - isAuthenticated: !!user (truthy check - true if user exists)
     * - clearError: Inline function to clear error state
     *
     * WHY INCLUDE FUNCTIONS?
     * - Components need to call login(), logout(), etc.
     * - This is how we expose the "actions" to the rest of the app
     */
// Line 294: Define a variable or constant for later use.
    const value = {
        // STATE - Current auth status
// Line 296: This line performs part of the file's logic.
        user,                           // User object or null
// Line 297: This line performs part of the file's logic.
        isAuthenticated: !!user,        // Boolean: is someone logged in?
// Line 298: This line performs part of the file's logic.
        isLoading,                      // Boolean: still checking login?
// Line 299: This line performs part of the file's logic.
        error,                          // String: current error message

        // ACTIONS - Functions to change auth state
// Line 302: This line performs part of the file's logic.
        login,                          // Login with email/password
// Line 303: This line performs part of the file's logic.
        register,                       // Create new account
// Line 304: This line performs part of the file's logic.
        googleLogin,                    // Login with Google
// Line 305: This line performs part of the file's logic.
        logout,                         // Clear session
// Line 306: This line performs part of the file's logic.
        forgotPassword,                 // Request password reset
// Line 307: This line performs part of the file's logic.
        resetPassword,                  // Complete password reset
// Line 308: This line performs part of the file's logic.
        clearError: () => setError(null), // Clear error messages
// Line 309: This line performs part of the file's logic.
    };

    /**
     * PROVIDE CONTEXT TO CHILDREN
     *
     * AuthContext.Provider makes the 'value' object available to ALL child components.
     * Any component inside this provider can use useAuth() to access auth state.
     *
     * JSX PATTERN: {children}
     * - children is a special prop containing nested JSX
     * - This renders whatever components are wrapped by AuthProvider
     */
// Line 321: Return a value (often JSX or data) from this function.
    return (
// Line 322: Render a UI element in JSX.
        <AuthContext.Provider value={value}>
// Line 323: This line performs part of the file's logic.
            {children}
// Line 324: Render a UI element in JSX.
        </AuthContext.Provider>
// Line 325: This line performs part of the file's logic.
    );
// Line 326: This line performs part of the file's logic.
}

/**
 * CUSTOM HOOK - Easy access to auth context
 *
 * This is the main way components access authentication.
 * Instead of useContext(AuthContext), they can just useAuth().
 *
 * WHY A CUSTOM HOOK?
 * - Shorter and clearer than useContext(AuthContext)
 * - Can add error checking (see below)
 * - Consistent API across the app
 * - Can be extended with additional logic later
 */
// Line 340: Export a value for use in other modules.
export function useAuth() {
    /**
     * GET CONTEXT VALUE
     *
     * useContext(AuthContext) "subscribes" to context changes.
     * When context value changes, component will re-render.
     */
// Line 347: Define a variable or constant for later use.
    const context = useContext(AuthContext);

    /**
     * ERROR BOUNDARY - Prevent misuse
     *
     * PROBLEM: useAuth() might be called outside AuthProvider
     * SOLUTION: Check if context exists, throw clear error if not
     *
     * WHY THROW ERROR?
     * - Better than returning null/undefined (silent failure)
     * - Clear error message helps developers fix the problem
     * - Prevents confusing bugs
     */
// Line 360: Start a conditional check to choose different logic.
    if (!context) {
// Line 361: This line performs part of the file's logic.
        throw new Error('useAuth must be used within an AuthProvider');
// Line 362: This line performs part of the file's logic.
    }

    // Return the context value (user, login function, etc.)
// Line 365: Return a value (often JSX or data) from this function.
    return context;
// Line 366: This line performs part of the file's logic.
}

// Line 368: Export the main value so other files can import it.
export default AuthContext;

