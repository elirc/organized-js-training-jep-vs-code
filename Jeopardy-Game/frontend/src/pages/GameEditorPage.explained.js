// Explained copy of: frontend/src/pages/GameEditorPage.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { useState, useEffect, useRef, useCallback } from 'react';
// Line 2: Import a module or dependency used in this file.
import { useParams, useNavigate } from 'react-router-dom';
// Line 3: Import a module or dependency used in this file.
import { gameApi, shareApi, friendApi } from '../api';
// Line 4: Import a module or dependency used in this file.
import LoadingSpinner from '../components/common/LoadingSpinner';
// Line 5: Import a module or dependency used in this file.
import './GameEditorPage.css';

// Line 7: Define a variable or constant for later use.
const POINT_VALUES = [200, 400, 600, 800, 1000];

/**
 * Auto-save delay in milliseconds
 * 
 * LEARNING NOTE: DEBOUNCING
 * --------------------------
 * Debouncing is a technique to limit how often a function is called.
 * Instead of saving on every keystroke (which would overwhelm the server),
 * we wait until the user stops typing for 1.5 seconds before saving.
 * 
 * This improves:
 * - Performance (fewer API calls)
 * - User experience (no lag while typing)
 * - Server load (not spammed with requests)
 */
// Line 23: Define a variable or constant for later use.
const AUTO_SAVE_DELAY = 1500;

/**
 * Game Editor Page
 * Create or edit a game with grid-based cell selection
 * 
 * LEARNING NOTES - KEY CONCEPTS IN THIS COMPONENT:
 * ------------------------------------------------
 * 
// Line 32: Create component state using React's useState hook.
 * 1. useRef vs useState:
// Line 33: Create component state using React's useState hook.
 *    - useState triggers re-renders when changed
 *    - useRef persists values WITHOUT re-rendering
 *    - We use useRef for the auto-save timer because we don't need
 *      the UI to update when the timer changes
 * 
 * 2. useCallback:
 *    - Memoizes a function so it's not recreated on every render
 *    - Important when passing functions to child components
// Line 41: Set up a side effect that runs after render.
 *    - Required for proper useEffect dependency handling
 * 
 * 3. Auto-Save Pattern:
 *    - Track if there are unsaved changes (hasUnsavedChanges)
 *    - Show save status to user (saveStatus)
 *    - Use debounced timer to batch saves
 *    - Clear timer on new changes (restart the wait)
 */
// Line 49: Define a named function (often a React component or helper).
function GameEditorPage() {
// Line 50: Define a variable or constant for later use.
    const { gameId } = useParams();
// Line 51: Define a variable or constant for later use.
    const navigate = useNavigate();
// Line 52: Define a variable or constant for later use.
    const isEditing = Boolean(gameId);

    // Core game state
// Line 55: Define a variable or constant for later use.
    const [game, setGame] = useState(null);
// Line 56: Define a variable or constant for later use.
    const [selectedCell, setSelectedCell] = useState(null);
// Line 57: Define a variable or constant for later use.
    const [questionForm, setQuestionForm] = useState({
// Line 58: This line performs part of the file's logic.
        clueText: '',
// Line 59: This line performs part of the file's logic.
        answer: '',
// Line 60: This line performs part of the file's logic.
        isDailyDouble: false,
// Line 61: This line performs part of the file's logic.
    });
    
    // UI state
// Line 64: Define a variable or constant for later use.
    const [isLoading, setIsLoading] = useState(isEditing);
// Line 65: Define a variable or constant for later use.
    const [isSaving, setIsSaving] = useState(false);
// Line 66: Define a variable or constant for later use.
    const [error, setError] = useState(null);
// Line 67: Define a variable or constant for later use.
    const [showShareModal, setShowShareModal] = useState(false);
    
    /**
     * AUTO-SAVE STATE
     * 
     * saveStatus can be:
     * - 'saved': All changes are saved to the server
     * - 'saving': Currently saving to server
     * - 'unsaved': Has changes that haven't been saved yet
     * - null: Initial state, no game loaded
     * 
     * This gives the user clear feedback about their work's status
     */
// Line 80: Define a variable or constant for later use.
    const [saveStatus, setSaveStatus] = useState(null);
    
    /**
     * useRef for the auto-save timer
     * 
// Line 85: Create component state using React's useState hook.
     * WHY useRef INSTEAD OF useState?
     * - We need to track the timer ID to cancel it later
     * - We DON'T want changing the timer to cause a re-render
     * - useRef gives us a mutable "box" that persists across renders
     * 
     * Think of useRef like a class instance variable in traditional OOP
     */
// Line 92: Define a variable or constant for later use.
    const autoSaveTimer = useRef(null);
    
    /**
     * Track the "last saved" version of the game
     * We compare against this to know if there are unsaved changes
     */
// Line 98: Define a variable or constant for later use.
    const lastSavedGame = useRef(null);

// Line 100: Set up a side effect that runs after render.
    useEffect(() => {
// Line 101: Start a conditional check to choose different logic.
        if (isEditing) {
// Line 102: This line performs part of the file's logic.
            loadGame();
// Line 103: This line performs part of the file's logic.
        }
// Line 104: This line performs part of the file's logic.
    }, [gameId]);
    
    /**
     * AUTO-SAVE EFFECT
     * 
     * This effect runs whenever the 'game' state changes.
     * It implements the debounced auto-save pattern.
     * 
     * FLOW:
     * 1. User makes a change -> game state updates
     * 2. This effect detects the change
     * 3. Clears any existing save timer (resets the countdown)
     * 4. Sets a new timer for AUTO_SAVE_DELAY ms
     * 5. When timer fires, saves to server
     * 
     * The cleanup function is CRUCIAL:
     * - If the component unmounts, we cancel the pending save
     * - If game changes again, we cancel the old timer
     */
// Line 123: Set up a side effect that runs after render.
    useEffect(() => {
        // Don't auto-save if:
        // - No game loaded yet
        // - This is the initial load (lastSavedGame not set)
        // - No actual changes detected
// Line 128: Start a conditional check to choose different logic.
        if (!game || !lastSavedGame.current) {
// Line 129: Return a value (often JSX or data) from this function.
            return;
// Line 130: This line performs part of the file's logic.
        }
        
        // Compare current game to last saved version
        // JSON.stringify is a simple way to do deep comparison
// Line 134: Define a variable or constant for later use.
        const hasChanges = JSON.stringify(game) !== JSON.stringify(lastSavedGame.current);
        
// Line 136: Start a conditional check to choose different logic.
        if (!hasChanges) {
// Line 137: This line performs part of the file's logic.
            setSaveStatus('saved');
// Line 138: Return a value (often JSX or data) from this function.
            return;
// Line 139: This line performs part of the file's logic.
        }
        
        // We have unsaved changes!
// Line 142: This line performs part of the file's logic.
        setSaveStatus('unsaved');
        
        // Clear existing timer (cancel previous pending save)
// Line 145: Start a conditional check to choose different logic.
        if (autoSaveTimer.current) {
// Line 146: This line performs part of the file's logic.
            clearTimeout(autoSaveTimer.current);
// Line 147: This line performs part of the file's logic.
        }
        
        // Set new timer for auto-save
// Line 150: This line performs part of the file's logic.
        autoSaveTimer.current = setTimeout(() => {
// Line 151: This line performs part of the file's logic.
            performAutoSave();
// Line 152: This line performs part of the file's logic.
        }, AUTO_SAVE_DELAY);
        
        // Cleanup function - cancel timer if effect re-runs or component unmounts
// Line 155: Return a value (often JSX or data) from this function.
        return () => {
// Line 156: Start a conditional check to choose different logic.
            if (autoSaveTimer.current) {
// Line 157: This line performs part of the file's logic.
                clearTimeout(autoSaveTimer.current);
// Line 158: This line performs part of the file's logic.
            }
// Line 159: This line performs part of the file's logic.
        };
// Line 160: This line performs part of the file's logic.
    }, [game]);
    
    /**
     * Perform the actual auto-save to the server
     * 
     * useCallback EXPLANATION:
     * - Without useCallback, this function would be recreated on every render
     * - useCallback memoizes the function, only recreating when dependencies change
// Line 168: Set up a side effect that runs after render.
     * - This is important for performance and for useEffect dependency arrays
     * 
     * Note: We read 'game' from the ref's current state when saving,
     * not from the closure, to ensure we save the latest version
     */
// Line 173: Define a variable or constant for later use.
    const performAutoSave = useCallback(async () => {
// Line 174: Start a conditional check to choose different logic.
        if (!game) return;
// Line 175: Start a conditional check to choose different logic.
        if (!game.canEdit) return;
        
// Line 177: This line performs part of the file's logic.
        setSaveStatus('saving');
        
// Line 179: This line performs part of the file's logic.
        try {
            // Save game title and description
// Line 181: This line performs part of the file's logic.
            await gameApi.update(game.id, {
// Line 182: This line performs part of the file's logic.
                title: game.title,
// Line 183: This line performs part of the file's logic.
                description: game.description,
// Line 184: This line performs part of the file's logic.
                isPublic: game.isPublic,
// Line 185: This line performs part of the file's logic.
            });
            
            // Update the "last saved" reference
// Line 188: This line performs part of the file's logic.
            lastSavedGame.current = { ...game };
// Line 189: This line performs part of the file's logic.
            setSaveStatus('saved');
// Line 190: This line performs part of the file's logic.
        } catch (err) {
// Line 191: This line performs part of the file's logic.
            console.error('Auto-save failed:', err);
// Line 192: This line performs part of the file's logic.
            setError('Auto-save failed. Your changes may not be saved.');
// Line 193: This line performs part of the file's logic.
            setSaveStatus('unsaved');
// Line 194: This line performs part of the file's logic.
        }
// Line 195: This line performs part of the file's logic.
    }, [game]);

    /**
     * Load game from the server
     * 
     * Also initializes the lastSavedGame ref so auto-save
     * knows what the "clean" state looks like
     */
// Line 203: Define a variable or constant for later use.
    const loadGame = async () => {
// Line 204: This line performs part of the file's logic.
        try {
// Line 205: This line performs part of the file's logic.
            setIsLoading(true);
// Line 206: Define a variable or constant for later use.
            const response = await gameApi.getById(gameId);
// Line 207: This line performs part of the file's logic.
            setGame(response.data);
            // Store the loaded state as "last saved" for comparison
// Line 209: This line performs part of the file's logic.
            lastSavedGame.current = response.data;
// Line 210: This line performs part of the file's logic.
            setSaveStatus('saved');
// Line 211: This line performs part of the file's logic.
        } catch (err) {
// Line 212: This line performs part of the file's logic.
            setError(err.message);
// Line 213: This line performs part of the file's logic.
        } finally {
// Line 214: This line performs part of the file's logic.
            setIsLoading(false);
// Line 215: This line performs part of the file's logic.
        }
// Line 216: This line performs part of the file's logic.
    };

// Line 218: Define a variable or constant for later use.
    const handleCreateGame = async () => {
// Line 219: This line performs part of the file's logic.
        try {
// Line 220: This line performs part of the file's logic.
            setIsSaving(true);
// Line 221: Define a variable or constant for later use.
            const response = await gameApi.create({
// Line 222: This line performs part of the file's logic.
                title: 'New Jeopardy Game',
// Line 223: This line performs part of the file's logic.
                description: '',
// Line 224: This line performs part of the file's logic.
            });
// Line 225: This line performs part of the file's logic.
            navigate(`/games/${response.data.id}/edit`, { replace: true });
// Line 226: This line performs part of the file's logic.
        } catch (err) {
// Line 227: This line performs part of the file's logic.
            setError(err.message);
// Line 228: This line performs part of the file's logic.
        } finally {
// Line 229: This line performs part of the file's logic.
            setIsSaving(false);
// Line 230: This line performs part of the file's logic.
        }
// Line 231: This line performs part of the file's logic.
    };

// Line 233: Define a variable or constant for later use.
    const handleUpdateGameInfo = async (field, value) => {
// Line 234: Start a conditional check to choose different logic.
        if (!game) return;
// Line 235: Start a conditional check to choose different logic.
        if (!game.canEdit) return;
// Line 236: This line performs part of the file's logic.
        try {
// Line 237: This line performs part of the file's logic.
            await gameApi.update(game.id, { [field]: value });
// Line 238: This line performs part of the file's logic.
            setGame({ ...game, [field]: value });
// Line 239: This line performs part of the file's logic.
        } catch (err) {
// Line 240: This line performs part of the file's logic.
            setError(err.message);
// Line 241: This line performs part of the file's logic.
        }
// Line 242: This line performs part of the file's logic.
    };

// Line 244: Define a variable or constant for later use.
    const handleUpdateCategory = async (categoryId, name) => {
// Line 245: Start a conditional check to choose different logic.
        if (!game?.canEdit) return;
// Line 246: This line performs part of the file's logic.
        try {
// Line 247: This line performs part of the file's logic.
            await gameApi.updateCategory(categoryId, { name });
// Line 248: This line performs part of the file's logic.
            setGame({
// Line 249: This line performs part of the file's logic.
                ...game,
// Line 250: Loop over items to build a list of elements or data.
                categories: game.categories.map((c) =>
// Line 251: This line performs part of the file's logic.
                    c.id === categoryId ? { ...c, name } : c
// Line 252: This line performs part of the file's logic.
                ),
// Line 253: This line performs part of the file's logic.
            });
// Line 254: This line performs part of the file's logic.
        } catch (err) {
// Line 255: This line performs part of the file's logic.
            setError(err.message);
// Line 256: This line performs part of the file's logic.
        }
// Line 257: This line performs part of the file's logic.
    };

// Line 259: Define a variable or constant for later use.
    const handleCellClick = (category, pointValue) => {
// Line 260: Start a conditional check to choose different logic.
        if (!game?.canEdit) return;
// Line 261: Define a variable or constant for later use.
        const existingQuestion = category.questions.find(
// Line 262: This line performs part of the file's logic.
            (q) => q.pointValue === pointValue
// Line 263: This line performs part of the file's logic.
        );

// Line 265: This line performs part of the file's logic.
        setSelectedCell({
// Line 266: This line performs part of the file's logic.
            categoryId: category.id,
// Line 267: This line performs part of the file's logic.
            categoryName: category.name,
// Line 268: This line performs part of the file's logic.
            pointValue,
// Line 269: This line performs part of the file's logic.
            existingQuestion,
// Line 270: This line performs part of the file's logic.
        });

// Line 272: Start a conditional check to choose different logic.
        if (existingQuestion) {
// Line 273: This line performs part of the file's logic.
            setQuestionForm({
// Line 274: This line performs part of the file's logic.
                clueText: existingQuestion.clueText,
// Line 275: This line performs part of the file's logic.
                answer: existingQuestion.answer,
// Line 276: This line performs part of the file's logic.
                isDailyDouble: existingQuestion.isDailyDouble,
// Line 277: This line performs part of the file's logic.
            });
// Line 278: This line performs part of the file's logic.
        } else {
// Line 279: This line performs part of the file's logic.
            setQuestionForm({
// Line 280: This line performs part of the file's logic.
                clueText: '',
// Line 281: This line performs part of the file's logic.
                answer: '',
// Line 282: This line performs part of the file's logic.
                isDailyDouble: false,
// Line 283: This line performs part of the file's logic.
            });
// Line 284: This line performs part of the file's logic.
        }
// Line 285: This line performs part of the file's logic.
    };

// Line 287: Define a variable or constant for later use.
    const handleSaveQuestion = async () => {
// Line 288: Start a conditional check to choose different logic.
        if (!game?.canEdit) return;
// Line 289: Start a conditional check to choose different logic.
        if (!selectedCell || !questionForm.clueText || !questionForm.answer) {
// Line 290: This line performs part of the file's logic.
            setError('Please fill in both the question and answer');
// Line 291: Return a value (often JSX or data) from this function.
            return;
// Line 292: This line performs part of the file's logic.
        }

// Line 294: This line performs part of the file's logic.
        try {
// Line 295: This line performs part of the file's logic.
            setIsSaving(true);
// Line 296: This line performs part of the file's logic.
            await gameApi.upsertQuestion(selectedCell.categoryId, {
// Line 297: This line performs part of the file's logic.
                pointValue: selectedCell.pointValue,
// Line 298: This line performs part of the file's logic.
                clueText: questionForm.clueText,
// Line 299: This line performs part of the file's logic.
                answer: questionForm.answer,
// Line 300: This line performs part of the file's logic.
                isDailyDouble: questionForm.isDailyDouble,
// Line 301: This line performs part of the file's logic.
            });
// Line 302: This line performs part of the file's logic.
            await loadGame();
// Line 303: This line performs part of the file's logic.
            setSelectedCell(null);
// Line 304: This line performs part of the file's logic.
            setQuestionForm({ clueText: '', answer: '', isDailyDouble: false });
// Line 305: This line performs part of the file's logic.
        } catch (err) {
// Line 306: This line performs part of the file's logic.
            setError(err.message);
// Line 307: This line performs part of the file's logic.
        } finally {
// Line 308: This line performs part of the file's logic.
            setIsSaving(false);
// Line 309: This line performs part of the file's logic.
        }
// Line 310: This line performs part of the file's logic.
    };

// Line 312: Define a variable or constant for later use.
    const handleDeleteQuestion = async () => {
// Line 313: Start a conditional check to choose different logic.
        if (!game?.canEdit) return;
// Line 314: Start a conditional check to choose different logic.
        if (!selectedCell?.existingQuestion) return;

// Line 316: This line performs part of the file's logic.
        try {
// Line 317: This line performs part of the file's logic.
            setIsSaving(true);
// Line 318: This line performs part of the file's logic.
            await gameApi.deleteQuestion(selectedCell.existingQuestion.id);
// Line 319: This line performs part of the file's logic.
            await loadGame();
// Line 320: This line performs part of the file's logic.
            setSelectedCell(null);
// Line 321: This line performs part of the file's logic.
            setQuestionForm({ clueText: '', answer: '', isDailyDouble: false });
// Line 322: This line performs part of the file's logic.
        } catch (err) {
// Line 323: This line performs part of the file's logic.
            setError(err.message);
// Line 324: This line performs part of the file's logic.
        } finally {
// Line 325: This line performs part of the file's logic.
            setIsSaving(false);
// Line 326: This line performs part of the file's logic.
        }
// Line 327: This line performs part of the file's logic.
    };

// Line 329: Define a variable or constant for later use.
    const handleCancel = () => {
// Line 330: This line performs part of the file's logic.
        setSelectedCell(null);
// Line 331: This line performs part of the file's logic.
        setQuestionForm({ clueText: '', answer: '', isDailyDouble: false });
// Line 332: This line performs part of the file's logic.
    };

// Line 334: Define a variable or constant for later use.
    const getQuestionForCell = (category, pointValue) => {
// Line 335: Return a value (often JSX or data) from this function.
        return category.questions.find((q) => q.pointValue === pointValue);
// Line 336: This line performs part of the file's logic.
    };

// Line 338: Start a conditional check to choose different logic.
    if (isLoading) {
// Line 339: Return a value (often JSX or data) from this function.
        return (
// Line 340: Render a UI element in JSX.
            <div className="container">
// Line 341: Render a UI element in JSX.
                <LoadingSpinner message="Loading game..." />
// Line 342: Render a UI element in JSX.
            </div>
// Line 343: This line performs part of the file's logic.
        );
// Line 344: This line performs part of the file's logic.
    }

    // Create new game flow
// Line 347: Start a conditional check to choose different logic.
    if (!isEditing && !game) {
// Line 348: Return a value (often JSX or data) from this function.
        return (
// Line 349: Render a UI element in JSX.
            <div className="container">
// Line 350: Render a UI element in JSX.
                <div className="create-game-prompt animate-fadeIn">
// Line 351: Render a UI element in JSX.
                    <h1>Create New Game</h1>
// Line 352: Render a UI element in JSX.
                    <p>Start building your Jeopardy game with 6 categories and 30 questions.</p>
// Line 353: Render a UI element in JSX.
                    <button
// Line 354: This line performs part of the file's logic.
                        className="btn btn-gold btn-lg"
// Line 355: This line performs part of the file's logic.
                        onClick={handleCreateGame}
// Line 356: This line performs part of the file's logic.
                        disabled={isSaving}
// Line 357: This line performs part of the file's logic.
                    >
// Line 358: This line performs part of the file's logic.
                        {isSaving ? 'Creating...' : 'Create Game'}
// Line 359: Render a UI element in JSX.
                    </button>
// Line 360: Render a UI element in JSX.
                </div>
// Line 361: Render a UI element in JSX.
            </div>
// Line 362: This line performs part of the file's logic.
        );
// Line 363: This line performs part of the file's logic.
    }

// Line 365: Start a conditional check to choose different logic.
    if (!game) {
// Line 366: Return a value (often JSX or data) from this function.
        return (
// Line 367: Render a UI element in JSX.
            <div className="container">
// Line 368: Render a UI element in JSX.
                <div className="error-message">
// Line 369: Render a UI element in JSX.
                    <h2>Game not found</h2>
// Line 370: Render a UI element in JSX.
                    <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
// Line 371: This line performs part of the file's logic.
                        Go to Dashboard
// Line 372: Render a UI element in JSX.
                    </button>
// Line 373: Render a UI element in JSX.
                </div>
// Line 374: Render a UI element in JSX.
            </div>
// Line 375: This line performs part of the file's logic.
        );
// Line 376: This line performs part of the file's logic.
    }

    /**
     * getSaveStatusDisplay - Returns UI for the save status indicator
     * 
     * PATTERN: Render helper function
     * - Keeps JSX cleaner by extracting complex conditional rendering
     * - Returns different JSX based on saveStatus state
     * 
     * STATUS MEANINGS:
     * - 'saved': Green checkmark - all good!
     * - 'saving': Pulsing indicator - save in progress
     * - 'unsaved': Yellow dot - changes pending save
     */
// Line 390: Define a variable or constant for later use.
    const getSaveStatusDisplay = () => {
// Line 391: This line performs part of the file's logic.
        switch (saveStatus) {
// Line 392: This line performs part of the file's logic.
            case 'saved':
// Line 393: Return a value (often JSX or data) from this function.
                return (
// Line 394: Render a UI element in JSX.
                    <span className="save-status save-status-saved">
// Line 395: Render a UI element in JSX.
                        <span className="save-icon">OK</span>
// Line 396: This line performs part of the file's logic.
                        Saved
// Line 397: Render a UI element in JSX.
                    </span>
// Line 398: This line performs part of the file's logic.
                );
// Line 399: This line performs part of the file's logic.
            case 'saving':
// Line 400: Return a value (often JSX or data) from this function.
                return (
// Line 401: Render a UI element in JSX.
                    <span className="save-status save-status-saving">
// Line 402: Render a UI element in JSX.
                        <span className="save-icon spinning">...</span>
// Line 403: This line performs part of the file's logic.
                        Saving...
// Line 404: Render a UI element in JSX.
                    </span>
// Line 405: This line performs part of the file's logic.
                );
// Line 406: This line performs part of the file's logic.
            case 'unsaved':
// Line 407: Return a value (often JSX or data) from this function.
                return (
// Line 408: Render a UI element in JSX.
                    <span className="save-status save-status-unsaved">
// Line 409: Render a UI element in JSX.
                        <span className="save-dot"></span>
// Line 410: This line performs part of the file's logic.
                        Unsaved changes
// Line 411: Render a UI element in JSX.
                    </span>
// Line 412: This line performs part of the file's logic.
                );
// Line 413: This line performs part of the file's logic.
            default:
// Line 414: Return a value (often JSX or data) from this function.
                return null;
// Line 415: This line performs part of the file's logic.
        }
// Line 416: This line performs part of the file's logic.
    };

// Line 418: Return a value (often JSX or data) from this function.
    return (
// Line 419: Render a UI element in JSX.
        <div className="editor-page">
// Line 420: This line performs part of the file's logic.
            {/* Header */}
// Line 421: Render a UI element in JSX.
            <header className="editor-header">
// Line 422: Render a UI element in JSX.
                <div className="editor-title-section">
// Line 423: Render a UI element in JSX.
                    <input
// Line 424: This line performs part of the file's logic.
                        type="text"
// Line 425: This line performs part of the file's logic.
                        className="editor-title-input"
// Line 426: This line performs part of the file's logic.
                        value={game.title}
// Line 427: This line performs part of the file's logic.
                        onChange={(e) => setGame({ ...game, title: e.target.value })}
// Line 428: This line performs part of the file's logic.
                        onBlur={(e) => handleUpdateGameInfo('title', e.target.value)}
// Line 429: This line performs part of the file's logic.
                        placeholder="Game Title"
// Line 430: This line performs part of the file's logic.
                        disabled={!game.canEdit}
// Line 431: This line performs part of the file's logic.
                    />
// Line 432: Render a UI element in JSX.
                    <label className="public-toggle">
// Line 433: Render a UI element in JSX.
                        <input
// Line 434: This line performs part of the file's logic.
                            type="checkbox"
// Line 435: This line performs part of the file's logic.
                            checked={game.isPublic}
// Line 436: This line performs part of the file's logic.
                            onChange={(e) => handleUpdateGameInfo('isPublic', e.target.checked)}
// Line 437: This line performs part of the file's logic.
                            disabled={!game.canPublishPublic}
// Line 438: This line performs part of the file's logic.
                        />
// Line 439: Render a UI element in JSX.
                        <span>Public</span>
// Line 440: Render a UI element in JSX.
                    </label>
// Line 441: This line performs part of the file's logic.
                    {!game.canPublishPublic && (
// Line 442: Render a UI element in JSX.
                        <span className="text-muted">Admin approval required to publish.</span>
// Line 443: This line performs part of the file's logic.
                    )}
// Line 444: This line performs part of the file's logic.
                    {/* Auto-save status indicator */}
// Line 445: This line performs part of the file's logic.
                    {getSaveStatusDisplay()}
// Line 446: Render a UI element in JSX.
                </div>
// Line 447: Render a UI element in JSX.
                <div className="editor-actions">
// Line 448: This line performs part of the file's logic.
                    {game.isOwner && (
// Line 449: Render a UI element in JSX.
                        <button
// Line 450: This line performs part of the file's logic.
                            className="btn btn-outline"
// Line 451: This line performs part of the file's logic.
                            onClick={() => setShowShareModal(true)}
// Line 452: This line performs part of the file's logic.
                        >
// Line 453: This line performs part of the file's logic.
                            Share
// Line 454: Render a UI element in JSX.
                        </button>
// Line 455: This line performs part of the file's logic.
                    )}
// Line 456: Render a UI element in JSX.
                    <button
// Line 457: This line performs part of the file's logic.
                        className="btn btn-gold"
// Line 458: This line performs part of the file's logic.
                        onClick={() => navigate(`/setup/${game.id}`)}
// Line 459: This line performs part of the file's logic.
                    >
// Line 460: This line performs part of the file's logic.
                        Play Game
// Line 461: Render a UI element in JSX.
                    </button>
// Line 462: Render a UI element in JSX.
                </div>
// Line 463: Render a UI element in JSX.
            </header>

// Line 465: This line performs part of the file's logic.
            {error && (
// Line 466: Render a UI element in JSX.
                <div className="error-banner">
// Line 467: This line performs part of the file's logic.
                    {error}
// Line 468: Render a UI element in JSX.
                    <button onClick={() => setError(null)}>Dismiss</button>
// Line 469: Render a UI element in JSX.
                </div>
// Line 470: This line performs part of the file's logic.
            )}

// Line 472: This line performs part of the file's logic.
            {!game.canEdit && (
// Line 473: Render a UI element in JSX.
                <div className="info-banner">
// Line 474: This line performs part of the file's logic.
                    This game is shared with view-only access.
// Line 475: Render a UI element in JSX.
                </div>
// Line 476: This line performs part of the file's logic.
            )}

// Line 478: Render a UI element in JSX.
            <div className="editor-content">
// Line 479: This line performs part of the file's logic.
                {/* Grid Section */}
// Line 480: Render a UI element in JSX.
                <div className="editor-grid-section">
// Line 481: Render a UI element in JSX.
                    <div className="editor-grid">
// Line 482: This line performs part of the file's logic.
                        {/* Category Headers */}
// Line 483: Render a UI element in JSX.
                        <div className="grid-row header-row">
// Line 484: Loop over items to build a list of elements or data.
                            {game.categories.map((category) => (
// Line 485: Render a UI element in JSX.
                                <div key={category.id} className="grid-cell category-cell">
// Line 486: Render a UI element in JSX.
                                    <input
// Line 487: This line performs part of the file's logic.
                                        type="text"
// Line 488: This line performs part of the file's logic.
                                        className="category-input"
// Line 489: This line performs part of the file's logic.
                                        value={category.name}
// Line 490: This line performs part of the file's logic.
                                        onChange={(e) =>
// Line 491: This line performs part of the file's logic.
                                            setGame({
// Line 492: This line performs part of the file's logic.
                                                ...game,
// Line 493: Loop over items to build a list of elements or data.
                                                categories: game.categories.map((c) =>
// Line 494: This line performs part of the file's logic.
                                                    c.id === category.id
// Line 495: This line performs part of the file's logic.
                                                        ? { ...c, name: e.target.value }
// Line 496: This line performs part of the file's logic.
                                                        : c
// Line 497: This line performs part of the file's logic.
                                                ),
// Line 498: This line performs part of the file's logic.
                                            })
// Line 499: This line performs part of the file's logic.
                                        }
// Line 500: This line performs part of the file's logic.
                                        onBlur={(e) =>
// Line 501: This line performs part of the file's logic.
                                            handleUpdateCategory(category.id, e.target.value)
// Line 502: This line performs part of the file's logic.
                                        }
// Line 503: This line performs part of the file's logic.
                                        placeholder="Category"
// Line 504: This line performs part of the file's logic.
                                        disabled={!game.canEdit}
// Line 505: This line performs part of the file's logic.
                                    />
// Line 506: Render a UI element in JSX.
                                </div>
// Line 507: This line performs part of the file's logic.
                            ))}
// Line 508: Render a UI element in JSX.
                        </div>

// Line 510: This line performs part of the file's logic.
                        {/* Question Rows */}
// Line 511: Loop over items to build a list of elements or data.
                        {POINT_VALUES.map((pointValue) => (
// Line 512: Render a UI element in JSX.
                            <div key={pointValue} className="grid-row">
// Line 513: Loop over items to build a list of elements or data.
                                {game.categories.map((category) => {
// Line 514: Define a variable or constant for later use.
                                    const question = getQuestionForCell(category, pointValue);
// Line 515: Define a variable or constant for later use.
                                    const isSelected =
// Line 516: This line performs part of the file's logic.
                                        selectedCell?.categoryId === category.id &&
// Line 517: This line performs part of the file's logic.
                                        selectedCell?.pointValue === pointValue;

// Line 519: Return a value (often JSX or data) from this function.
                                    return (
// Line 520: Render a UI element in JSX.
                                        <div
// Line 521: This line performs part of the file's logic.
                                            key={`${category.id}-${pointValue}`}
// Line 522: This line performs part of the file's logic.
                                            className={`grid-cell question-cell ${
// Line 523: This line performs part of the file's logic.
                                                question ? 'has-question' : 'empty'
// Line 524: This line performs part of the file's logic.
                                            } ${isSelected ? 'selected' : ''}`}
// Line 525: This line performs part of the file's logic.
                                            onClick={() => handleCellClick(category, pointValue)}
// Line 526: This line performs part of the file's logic.
                                        >
// Line 527: Render a UI element in JSX.
                                            <span className="cell-value">${pointValue}</span>
// Line 528: This line performs part of the file's logic.
                                            {question && (
// Line 529: Render a UI element in JSX.
                                                <span className="cell-indicator">OK</span>
// Line 530: This line performs part of the file's logic.
                                            )}
// Line 531: This line performs part of the file's logic.
                                            {question?.isDailyDouble && (
// Line 532: Render a UI element in JSX.
                                                <span className="cell-dd">DD</span>
// Line 533: This line performs part of the file's logic.
                                            )}
// Line 534: Render a UI element in JSX.
                                        </div>
// Line 535: This line performs part of the file's logic.
                                    );
// Line 536: This line performs part of the file's logic.
                                })}
// Line 537: Render a UI element in JSX.
                            </div>
// Line 538: This line performs part of the file's logic.
                        ))}
// Line 539: Render a UI element in JSX.
                    </div>

// Line 541: Render a UI element in JSX.
                    <div className="grid-legend">
// Line 542: Render a UI element in JSX.
                        <span className="legend-item">
// Line 543: Render a UI element in JSX.
                            <span className="legend-dot has-question"></span> Has Question
// Line 544: Render a UI element in JSX.
                        </span>
// Line 545: Render a UI element in JSX.
                        <span className="legend-item">
// Line 546: Render a UI element in JSX.
                            <span className="legend-dot empty"></span> Empty
// Line 547: Render a UI element in JSX.
                        </span>
// Line 548: Render a UI element in JSX.
                    </div>
// Line 549: Render a UI element in JSX.
                </div>

// Line 551: This line performs part of the file's logic.
                {/* Question Form Section */}
// Line 552: Render a UI element in JSX.
                <div className="editor-form-section">
// Line 553: This line performs part of the file's logic.
                    {selectedCell ? (
// Line 554: Render a UI element in JSX.
                        <div className="question-form animate-fadeIn">
// Line 555: Render a UI element in JSX.
                            <h3 className="form-title">
// Line 556: This line performs part of the file's logic.
                                {selectedCell.categoryName} - ${selectedCell.pointValue}
// Line 557: Render a UI element in JSX.
                            </h3>

// Line 559: Render a UI element in JSX.
                            <div className="form-group">
// Line 560: Render a UI element in JSX.
                                <label className="label">Question (Clue)</label>
// Line 561: Render a UI element in JSX.
                                <textarea
// Line 562: This line performs part of the file's logic.
                                    className="input textarea"
// Line 563: This line performs part of the file's logic.
                                    value={questionForm.clueText}
// Line 564: This line performs part of the file's logic.
                                    onChange={(e) =>
// Line 565: This line performs part of the file's logic.
                                        setQuestionForm({
// Line 566: This line performs part of the file's logic.
                                            ...questionForm,
// Line 567: This line performs part of the file's logic.
                                            clueText: e.target.value,
// Line 568: This line performs part of the file's logic.
                                        })
// Line 569: This line performs part of the file's logic.
                                    }
// Line 570: This line performs part of the file's logic.
                                    placeholder="Enter the clue text..."
// Line 571: This line performs part of the file's logic.
                                    rows={4}
// Line 572: This line performs part of the file's logic.
                                    disabled={!game.canEdit}
// Line 573: This line performs part of the file's logic.
                                />
// Line 574: Render a UI element in JSX.
                            </div>

// Line 576: Render a UI element in JSX.
                            <div className="form-group">
// Line 577: Render a UI element in JSX.
                                <label className="label">Answer</label>
// Line 578: Render a UI element in JSX.
                                <input
// Line 579: This line performs part of the file's logic.
                                    type="text"
// Line 580: This line performs part of the file's logic.
                                    className="input"
// Line 581: This line performs part of the file's logic.
                                    value={questionForm.answer}
// Line 582: This line performs part of the file's logic.
                                    onChange={(e) =>
// Line 583: This line performs part of the file's logic.
                                        setQuestionForm({
// Line 584: This line performs part of the file's logic.
                                            ...questionForm,
// Line 585: This line performs part of the file's logic.
                                            answer: e.target.value,
// Line 586: This line performs part of the file's logic.
                                        })
// Line 587: This line performs part of the file's logic.
                                    }
// Line 588: This line performs part of the file's logic.
                                    placeholder="What is..."
// Line 589: This line performs part of the file's logic.
                                    disabled={!game.canEdit}
// Line 590: This line performs part of the file's logic.
                                />
// Line 591: Render a UI element in JSX.
                            </div>

// Line 593: Render a UI element in JSX.
                            <label className="checkbox-label">
// Line 594: Render a UI element in JSX.
                                <input
// Line 595: This line performs part of the file's logic.
                                    type="checkbox"
// Line 596: This line performs part of the file's logic.
                                    checked={questionForm.isDailyDouble}
// Line 597: This line performs part of the file's logic.
                                    onChange={(e) =>
// Line 598: This line performs part of the file's logic.
                                        setQuestionForm({
// Line 599: This line performs part of the file's logic.
                                            ...questionForm,
// Line 600: This line performs part of the file's logic.
                                            isDailyDouble: e.target.checked,
// Line 601: This line performs part of the file's logic.
                                        })
// Line 602: This line performs part of the file's logic.
                                    }
// Line 603: This line performs part of the file's logic.
                                    disabled={!game.canEdit}
// Line 604: This line performs part of the file's logic.
                                />
// Line 605: This line performs part of the file's logic.
                                Daily Double
// Line 606: Render a UI element in JSX.
                            </label>

// Line 608: Render a UI element in JSX.
                            <div className="form-actions">
// Line 609: Render a UI element in JSX.
                                <button
// Line 610: This line performs part of the file's logic.
                                    className="btn btn-outline"
// Line 611: This line performs part of the file's logic.
                                    onClick={handleCancel}
// Line 612: This line performs part of the file's logic.
                                >
// Line 613: This line performs part of the file's logic.
                                    Cancel
// Line 614: Render a UI element in JSX.
                                </button>
// Line 615: This line performs part of the file's logic.
                                {selectedCell.existingQuestion && (
// Line 616: Render a UI element in JSX.
                                    <button
// Line 617: This line performs part of the file's logic.
                                        className="btn btn-outline danger"
// Line 618: This line performs part of the file's logic.
                                        onClick={handleDeleteQuestion}
// Line 619: This line performs part of the file's logic.
                                        disabled={isSaving || !game.canEdit}
// Line 620: This line performs part of the file's logic.
                                    >
// Line 621: This line performs part of the file's logic.
                                        Delete
// Line 622: Render a UI element in JSX.
                                    </button>
// Line 623: This line performs part of the file's logic.
                                )}
// Line 624: Render a UI element in JSX.
                                <button
// Line 625: This line performs part of the file's logic.
                                    className="btn btn-gold"
// Line 626: This line performs part of the file's logic.
                                    onClick={handleSaveQuestion}
// Line 627: This line performs part of the file's logic.
                                    disabled={isSaving || !game.canEdit}
// Line 628: This line performs part of the file's logic.
                                >
// Line 629: This line performs part of the file's logic.
                                    {isSaving ? 'Saving...' : 'Save'}
// Line 630: Render a UI element in JSX.
                                </button>
// Line 631: Render a UI element in JSX.
                            </div>
// Line 632: Render a UI element in JSX.
                        </div>
// Line 633: This line performs part of the file's logic.
                    ) : (
// Line 634: Render a UI element in JSX.
                        <div className="no-selection">
// Line 635: Render a UI element in JSX.
                            <div className="no-selection-icon">Select</div>
// Line 636: Render a UI element in JSX.
                            <h3>Select a Cell</h3>
// Line 637: Render a UI element in JSX.
                            <p>Click on any cell in the grid to add or edit a question.</p>
// Line 638: Render a UI element in JSX.
                        </div>
// Line 639: This line performs part of the file's logic.
                    )}
// Line 640: Render a UI element in JSX.
                </div>
// Line 641: Render a UI element in JSX.
            </div>

// Line 643: This line performs part of the file's logic.
            {/* Share Modal */}
// Line 644: This line performs part of the file's logic.
            {showShareModal && (
// Line 645: Render a UI element in JSX.
                <ShareModal
// Line 646: This line performs part of the file's logic.
                    gameId={game.id}
// Line 647: This line performs part of the file's logic.
                    onClose={() => setShowShareModal(false)}
// Line 648: This line performs part of the file's logic.
                />
// Line 649: This line performs part of the file's logic.
            )}
// Line 650: Render a UI element in JSX.
        </div>
// Line 651: This line performs part of the file's logic.
    );
// Line 652: This line performs part of the file's logic.
}

/**
 * Share Modal Component
 */
// Line 657: Define a named function (often a React component or helper).
function ShareModal({ gameId, onClose }) {
// Line 658: Define a variable or constant for later use.
    const [friends, setFriends] = useState([]);
// Line 659: Define a variable or constant for later use.
    const [shares, setShares] = useState([]);
// Line 660: Define a variable or constant for later use.
    const [isLoading, setIsLoading] = useState(true);
// Line 661: Define a variable or constant for later use.
    const [error, setError] = useState(null);

// Line 663: Set up a side effect that runs after render.
    useEffect(() => {
// Line 664: This line performs part of the file's logic.
        loadData();
// Line 665: This line performs part of the file's logic.
    }, []);

// Line 667: Define a variable or constant for later use.
    const loadData = async () => {
// Line 668: This line performs part of the file's logic.
        try {
// Line 669: Define a variable or constant for later use.
            const [friendsRes, sharesRes] = await Promise.all([
// Line 670: This line performs part of the file's logic.
                friendApi.getFriends(),
// Line 671: This line performs part of the file's logic.
                shareApi.getShares(gameId),
// Line 672: This line performs part of the file's logic.
            ]);
// Line 673: This line performs part of the file's logic.
            setFriends(friendsRes.data || []);
// Line 674: This line performs part of the file's logic.
            setShares(sharesRes.data || []);
// Line 675: This line performs part of the file's logic.
        } catch (err) {
// Line 676: This line performs part of the file's logic.
            setError(err.message);
// Line 677: This line performs part of the file's logic.
        } finally {
// Line 678: This line performs part of the file's logic.
            setIsLoading(false);
// Line 679: This line performs part of the file's logic.
        }
// Line 680: This line performs part of the file's logic.
    };

// Line 682: Define a variable or constant for later use.
    const handleShare = async (userId, canEdit) => {
// Line 683: This line performs part of the file's logic.
        try {
// Line 684: This line performs part of the file's logic.
            await shareApi.shareGame(gameId, userId, canEdit);
// Line 685: This line performs part of the file's logic.
            loadData();
// Line 686: This line performs part of the file's logic.
        } catch (err) {
// Line 687: This line performs part of the file's logic.
            setError(err.message);
// Line 688: This line performs part of the file's logic.
        }
// Line 689: This line performs part of the file's logic.
    };

// Line 691: Define a variable or constant for later use.
    const handleUpdatePermission = async (shareId, canEdit) => {
// Line 692: This line performs part of the file's logic.
        try {
// Line 693: This line performs part of the file's logic.
            await shareApi.updateShare(gameId, shareId, canEdit);
// Line 694: This line performs part of the file's logic.
            loadData();
// Line 695: This line performs part of the file's logic.
        } catch (err) {
// Line 696: This line performs part of the file's logic.
            setError(err.message);
// Line 697: This line performs part of the file's logic.
        }
// Line 698: This line performs part of the file's logic.
    };

// Line 700: Define a variable or constant for later use.
    const sharedUserIds = shares.map((s) => s.user.id);
// Line 701: Define a variable or constant for later use.
    const availableFriends = friends.filter((f) => !sharedUserIds.includes(f.id));

// Line 703: Return a value (often JSX or data) from this function.
    return (
// Line 704: Render a UI element in JSX.
        <div className="modal-overlay" onClick={onClose}>
// Line 705: Render a UI element in JSX.
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
// Line 706: Render a UI element in JSX.
                <div className="modal-header">
// Line 707: Render a UI element in JSX.
                    <h2>Share Game</h2>
// Line 708: Render a UI element in JSX.
                    <button className="modal-close" onClick={onClose}>Close</button>
// Line 709: Render a UI element in JSX.
                </div>

// Line 711: This line performs part of the file's logic.
                {error && <div className="error-banner">{error}</div>}

// Line 713: This line performs part of the file's logic.
                {isLoading ? (
// Line 714: Render a UI element in JSX.
                    <div className="modal-loading">Loading...</div>
// Line 715: This line performs part of the file's logic.
                ) : (
// Line 716: Render a UI element in JSX.
                    <>
// Line 717: This line performs part of the file's logic.
                        {/* Currently Shared */}
// Line 718: Send a response back to the client.
                        {shares.length > 0 && (
// Line 719: Render a UI element in JSX.
                            <div className="share-section">
// Line 720: Render a UI element in JSX.
                                <h3>Shared With</h3>
// Line 721: Render a UI element in JSX.
                                <div className="share-list">
// Line 722: Loop over items to build a list of elements or data.
                                    {shares.map((share) => (
// Line 723: Render a UI element in JSX.
                                        <div key={share.id} className="share-item">
// Line 724: Render a UI element in JSX.
                                            <span className="share-user">@{share.user.username}</span>
// Line 725: Render a UI element in JSX.
                                            <select
// Line 726: This line performs part of the file's logic.
                                                value={share.canEdit ? 'edit' : 'view'}
// Line 727: This line performs part of the file's logic.
                                                onChange={(e) =>
// Line 728: This line performs part of the file's logic.
                                                    handleUpdatePermission(
// Line 729: This line performs part of the file's logic.
                                                        share.id,
// Line 730: This line performs part of the file's logic.
                                                        e.target.value === 'edit'
// Line 731: This line performs part of the file's logic.
                                                    )
// Line 732: This line performs part of the file's logic.
                                                }
// Line 733: This line performs part of the file's logic.
                                            >
// Line 734: Render a UI element in JSX.
                                                <option value="view">View Only</option>
// Line 735: Render a UI element in JSX.
                                                <option value="edit">Can Edit</option>
// Line 736: Render a UI element in JSX.
                                            </select>
// Line 737: Render a UI element in JSX.
                                        </div>
// Line 738: This line performs part of the file's logic.
                                    ))}
// Line 739: Render a UI element in JSX.
                                </div>
// Line 740: Render a UI element in JSX.
                            </div>
// Line 741: This line performs part of the file's logic.
                        )}

// Line 743: This line performs part of the file's logic.
                        {/* Add Friends */}
// Line 744: This line performs part of the file's logic.
                        {availableFriends.length > 0 && (
// Line 745: Render a UI element in JSX.
                            <div className="share-section">
// Line 746: Render a UI element in JSX.
                                <h3>Share with Friends</h3>
// Line 747: Render a UI element in JSX.
                                <div className="share-list">
// Line 748: Loop over items to build a list of elements or data.
                                    {availableFriends.map((friend) => (
// Line 749: Render a UI element in JSX.
                                        <div key={friend.id} className="share-item">
// Line 750: Render a UI element in JSX.
                                            <span className="share-user">@{friend.username}</span>
// Line 751: Render a UI element in JSX.
                                            <div className="share-actions">
// Line 752: Render a UI element in JSX.
                                                <button
// Line 753: This line performs part of the file's logic.
                                                    className="btn btn-sm btn-outline"
// Line 754: This line performs part of the file's logic.
                                                    onClick={() => handleShare(friend.id, false)}
// Line 755: This line performs part of the file's logic.
                                                >
// Line 756: This line performs part of the file's logic.
                                                    View Only
// Line 757: Render a UI element in JSX.
                                                </button>
// Line 758: Render a UI element in JSX.
                                                <button
// Line 759: This line performs part of the file's logic.
                                                    className="btn btn-sm btn-gold"
// Line 760: This line performs part of the file's logic.
                                                    onClick={() => handleShare(friend.id, true)}
// Line 761: This line performs part of the file's logic.
                                                >
// Line 762: This line performs part of the file's logic.
                                                    Can Edit
// Line 763: Render a UI element in JSX.
                                                </button>
// Line 764: Render a UI element in JSX.
                                            </div>
// Line 765: Render a UI element in JSX.
                                        </div>
// Line 766: This line performs part of the file's logic.
                                    ))}
// Line 767: Render a UI element in JSX.
                                </div>
// Line 768: Render a UI element in JSX.
                            </div>
// Line 769: This line performs part of the file's logic.
                        )}

// Line 771: This line performs part of the file's logic.
                        {friends.length === 0 && (
// Line 772: Render a UI element in JSX.
                            <div className="share-empty">
// Line 773: Render a UI element in JSX.
                                <p>Add friends to share games with them!</p>
// Line 774: Render a UI element in JSX.
                            </div>
// Line 775: This line performs part of the file's logic.
                        )}
// Line 776: Render a UI element in JSX.
                    </>
// Line 777: This line performs part of the file's logic.
                )}

// Line 779: Render a UI element in JSX.
                <div className="modal-footer">
// Line 780: Render a UI element in JSX.
                    <button className="btn btn-gold" onClick={onClose}>
// Line 781: This line performs part of the file's logic.
                        Done
// Line 782: Render a UI element in JSX.
                    </button>
// Line 783: Render a UI element in JSX.
                </div>
// Line 784: Render a UI element in JSX.
            </div>
// Line 785: Render a UI element in JSX.
        </div>
// Line 786: This line performs part of the file's logic.
    );
// Line 787: This line performs part of the file's logic.
}

// Line 789: Export the main value so other files can import it.
export default GameEditorPage;
