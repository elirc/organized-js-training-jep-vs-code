// Explained copy of: frontend/src/context/GameContext.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { createContext, useContext, useReducer } from 'react';

/**
 * Game Context
 * Global state management for the Jeopardy game
 */

// Initial state
// Line 9: Define a variable or constant for later use.
const initialState = {
    // Current game data (from API)
// Line 11: This line performs part of the file's logic.
    currentGame: null,

    // Active session data
// Line 14: This line performs part of the file's logic.
    session: null,

    // Players in the current session
// Line 17: This line performs part of the file's logic.
    players: [],

    // Current round: 'jeopardy' | 'double_jeopardy' | 'final_jeopardy'
// Line 20: This line performs part of the file's logic.
    currentRound: 'jeopardy',

    // Currently selected/displayed question
// Line 23: This line performs part of the file's logic.
    selectedQuestion: null,

    // Set of answered question IDs
// Line 26: This line performs part of the file's logic.
    answeredQuestions: new Set(),

    // Player whose turn it is (for Daily Double, etc.)
// Line 29: This line performs part of the file's logic.
    activePlayerId: null,

    // Loading states
// Line 32: This line performs part of the file's logic.
    isLoading: false,
// Line 33: This line performs part of the file's logic.
    error: null,
// Line 34: This line performs part of the file's logic.
};

// Action types
// Line 37: Define a variable or constant for later use.
const ActionTypes = {
// Line 38: This line performs part of the file's logic.
    SET_LOADING: 'SET_LOADING',
// Line 39: This line performs part of the file's logic.
    SET_ERROR: 'SET_ERROR',
// Line 40: This line performs part of the file's logic.
    SET_CURRENT_GAME: 'SET_CURRENT_GAME',
// Line 41: This line performs part of the file's logic.
    SET_SESSION: 'SET_SESSION',
// Line 42: This line performs part of the file's logic.
    SET_PLAYERS: 'SET_PLAYERS',
// Line 43: This line performs part of the file's logic.
    ADD_PLAYER: 'ADD_PLAYER',
// Line 44: This line performs part of the file's logic.
    UPDATE_PLAYER: 'UPDATE_PLAYER',
// Line 45: This line performs part of the file's logic.
    REMOVE_PLAYER: 'REMOVE_PLAYER',
// Line 46: This line performs part of the file's logic.
    SET_CURRENT_ROUND: 'SET_CURRENT_ROUND',
// Line 47: This line performs part of the file's logic.
    SELECT_QUESTION: 'SELECT_QUESTION',
// Line 48: This line performs part of the file's logic.
    CLEAR_QUESTION: 'CLEAR_QUESTION',
// Line 49: This line performs part of the file's logic.
    MARK_QUESTION_ANSWERED: 'MARK_QUESTION_ANSWERED',
// Line 50: This line performs part of the file's logic.
    SET_ACTIVE_PLAYER: 'SET_ACTIVE_PLAYER',
// Line 51: This line performs part of the file's logic.
    UPDATE_SCORE: 'UPDATE_SCORE',
// Line 52: This line performs part of the file's logic.
    RESET_GAME: 'RESET_GAME',
// Line 53: This line performs part of the file's logic.
};

// Reducer
// Line 56: Define a named function (often a React component or helper).
function gameReducer(state, action) {
// Line 57: This line performs part of the file's logic.
    switch (action.type) {
// Line 58: This line performs part of the file's logic.
        case ActionTypes.SET_LOADING:
// Line 59: Return a value (often JSX or data) from this function.
            return { ...state, isLoading: action.payload };

// Line 61: This line performs part of the file's logic.
        case ActionTypes.SET_ERROR:
// Line 62: Return a value (often JSX or data) from this function.
            return { ...state, error: action.payload, isLoading: false };

// Line 64: This line performs part of the file's logic.
        case ActionTypes.SET_CURRENT_GAME:
// Line 65: Return a value (often JSX or data) from this function.
            return { ...state, currentGame: action.payload };

// Line 67: This line performs part of the file's logic.
        case ActionTypes.SET_SESSION:
// Line 68: Return a value (often JSX or data) from this function.
            return {
// Line 69: This line performs part of the file's logic.
                ...state,
// Line 70: This line performs part of the file's logic.
                session: action.payload,
// Line 71: This line performs part of the file's logic.
                answeredQuestions: new Set(),
// Line 72: This line performs part of the file's logic.
            };

// Line 74: This line performs part of the file's logic.
        case ActionTypes.SET_PLAYERS:
// Line 75: Return a value (often JSX or data) from this function.
            return { ...state, players: action.payload };

// Line 77: This line performs part of the file's logic.
        case ActionTypes.ADD_PLAYER:
// Line 78: Return a value (often JSX or data) from this function.
            return { ...state, players: [...state.players, action.payload] };

// Line 80: This line performs part of the file's logic.
        case ActionTypes.UPDATE_PLAYER:
// Line 81: Return a value (often JSX or data) from this function.
            return {
// Line 82: This line performs part of the file's logic.
                ...state,
// Line 83: Loop over items to build a list of elements or data.
                players: state.players.map(p =>
// Line 84: This line performs part of the file's logic.
                    p.id === action.payload.id ? { ...p, ...action.payload } : p
// Line 85: This line performs part of the file's logic.
                ),
// Line 86: This line performs part of the file's logic.
            };

// Line 88: This line performs part of the file's logic.
        case ActionTypes.REMOVE_PLAYER:
// Line 89: Return a value (often JSX or data) from this function.
            return {
// Line 90: This line performs part of the file's logic.
                ...state,
// Line 91: This line performs part of the file's logic.
                players: state.players.filter(p => p.id !== action.payload),
// Line 92: This line performs part of the file's logic.
            };

// Line 94: This line performs part of the file's logic.
        case ActionTypes.SET_CURRENT_ROUND:
// Line 95: Return a value (often JSX or data) from this function.
            return { ...state, currentRound: action.payload };

// Line 97: This line performs part of the file's logic.
        case ActionTypes.SELECT_QUESTION:
// Line 98: Return a value (often JSX or data) from this function.
            return { ...state, selectedQuestion: action.payload };

// Line 100: This line performs part of the file's logic.
        case ActionTypes.CLEAR_QUESTION:
// Line 101: Return a value (often JSX or data) from this function.
            return { ...state, selectedQuestion: null };

// Line 103: This line performs part of the file's logic.
        case ActionTypes.MARK_QUESTION_ANSWERED:
// Line 104: Return a value (often JSX or data) from this function.
            return {
// Line 105: This line performs part of the file's logic.
                ...state,
// Line 106: This line performs part of the file's logic.
                answeredQuestions: new Set([...state.answeredQuestions, action.payload]),
// Line 107: This line performs part of the file's logic.
            };

// Line 109: This line performs part of the file's logic.
        case ActionTypes.SET_ACTIVE_PLAYER:
// Line 110: Return a value (often JSX or data) from this function.
            return { ...state, activePlayerId: action.payload };

// Line 112: This line performs part of the file's logic.
        case ActionTypes.UPDATE_SCORE:
// Line 113: Return a value (often JSX or data) from this function.
            return {
// Line 114: This line performs part of the file's logic.
                ...state,
// Line 115: Loop over items to build a list of elements or data.
                players: state.players.map(p =>
// Line 116: This line performs part of the file's logic.
                    p.id === action.payload.playerId
// Line 117: This line performs part of the file's logic.
                        ? { ...p, score: p.score + action.payload.points }
// Line 118: This line performs part of the file's logic.
                        : p
// Line 119: This line performs part of the file's logic.
                ),
// Line 120: This line performs part of the file's logic.
            };

// Line 122: This line performs part of the file's logic.
        case ActionTypes.RESET_GAME:
// Line 123: Return a value (often JSX or data) from this function.
            return { ...initialState };

// Line 125: This line performs part of the file's logic.
        default:
// Line 126: Return a value (often JSX or data) from this function.
            return state;
// Line 127: This line performs part of the file's logic.
    }
// Line 128: This line performs part of the file's logic.
}

// Create context
// Line 131: Define a variable or constant for later use.
const GameContext = createContext(null);

// Provider component
// Line 134: Export a value for use in other modules.
export function GameProvider({ children }) {
// Line 135: Define a variable or constant for later use.
    const [state, dispatch] = useReducer(gameReducer, initialState);

    // Action creators
// Line 138: Define a variable or constant for later use.
    const actions = {
// Line 139: This line performs part of the file's logic.
        setLoading: (isLoading) =>
// Line 140: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.SET_LOADING, payload: isLoading }),

// Line 142: This line performs part of the file's logic.
        setError: (error) =>
// Line 143: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.SET_ERROR, payload: error }),

// Line 145: This line performs part of the file's logic.
        setCurrentGame: (game) =>
// Line 146: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.SET_CURRENT_GAME, payload: game }),

// Line 148: This line performs part of the file's logic.
        setSession: (session) =>
// Line 149: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.SET_SESSION, payload: session }),

// Line 151: This line performs part of the file's logic.
        setPlayers: (players) =>
// Line 152: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.SET_PLAYERS, payload: players }),

// Line 154: This line performs part of the file's logic.
        addPlayer: (player) =>
// Line 155: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.ADD_PLAYER, payload: player }),

// Line 157: This line performs part of the file's logic.
        updatePlayer: (player) =>
// Line 158: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.UPDATE_PLAYER, payload: player }),

// Line 160: This line performs part of the file's logic.
        removePlayer: (playerId) =>
// Line 161: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.REMOVE_PLAYER, payload: playerId }),

// Line 163: This line performs part of the file's logic.
        setCurrentRound: (round) =>
// Line 164: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.SET_CURRENT_ROUND, payload: round }),

// Line 166: This line performs part of the file's logic.
        selectQuestion: (question) =>
// Line 167: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.SELECT_QUESTION, payload: question }),

// Line 169: This line performs part of the file's logic.
        clearQuestion: () =>
// Line 170: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.CLEAR_QUESTION }),

// Line 172: This line performs part of the file's logic.
        markQuestionAnswered: (questionId) =>
// Line 173: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.MARK_QUESTION_ANSWERED, payload: questionId }),

// Line 175: This line performs part of the file's logic.
        setActivePlayer: (playerId) =>
// Line 176: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.SET_ACTIVE_PLAYER, payload: playerId }),

// Line 178: This line performs part of the file's logic.
        updateScore: (playerId, points) =>
// Line 179: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.UPDATE_SCORE, payload: { playerId, points } }),

// Line 181: This line performs part of the file's logic.
        resetGame: () =>
// Line 182: This line performs part of the file's logic.
            dispatch({ type: ActionTypes.RESET_GAME }),
// Line 183: This line performs part of the file's logic.
    };

// Line 185: Return a value (often JSX or data) from this function.
    return (
// Line 186: Render a UI element in JSX.
        <GameContext.Provider value={{ state, actions }}>
// Line 187: This line performs part of the file's logic.
            {children}
// Line 188: Render a UI element in JSX.
        </GameContext.Provider>
// Line 189: This line performs part of the file's logic.
    );
// Line 190: This line performs part of the file's logic.
}

// Custom hook to use game context
// Line 193: Export a value for use in other modules.
export function useGame() {
// Line 194: Define a variable or constant for later use.
    const context = useContext(GameContext);
// Line 195: Start a conditional check to choose different logic.
    if (!context) {
// Line 196: This line performs part of the file's logic.
        throw new Error('useGame must be used within a GameProvider');
// Line 197: This line performs part of the file's logic.
    }
// Line 198: Return a value (often JSX or data) from this function.
    return context;
// Line 199: This line performs part of the file's logic.
}

// Line 201: Export the main value so other files can import it.
export default GameContext;
