// Explained copy of: frontend/src/components/game/GameBoard.jsx
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import './GameBoard.css';

/**
 * Game Board Component
 * Main Jeopardy game grid
 */
// Line 7: Define a named function (often a React component or helper).
function GameBoard({ categories, answeredQuestions, onQuestionSelect }) {
    // Get all unique point values for rows
// Line 9: Define a variable or constant for later use.
    const pointValues = [200, 400, 600, 800, 1000];

// Line 11: Define a variable or constant for later use.
    const isQuestionAnswered = (questionId) => {
// Line 12: Return a value (often JSX or data) from this function.
        return answeredQuestions.has(questionId);
// Line 13: This line performs part of the file's logic.
    };

// Line 15: Define a variable or constant for later use.
    const getQuestionByValue = (category, value) => {
// Line 16: Return a value (often JSX or data) from this function.
        return category.questions?.find(q => q.pointValue === value);
// Line 17: This line performs part of the file's logic.
    };

// Line 19: Return a value (often JSX or data) from this function.
    return (
// Line 20: Render a UI element in JSX.
        <div className="game-board">
// Line 21: This line performs part of the file's logic.
            {/* Category Headers */}
// Line 22: Render a UI element in JSX.
            <div className="board-row board-header">
// Line 23: Loop over items to build a list of elements or data.
                {categories.map((category) => (
// Line 24: Render a UI element in JSX.
                    <div key={category.id} className="board-cell category-cell">
// Line 25: Render a UI element in JSX.
                        <span className="category-name">{category.name}</span>
// Line 26: Render a UI element in JSX.
                    </div>
// Line 27: This line performs part of the file's logic.
                ))}
// Line 28: Render a UI element in JSX.
            </div>

// Line 30: This line performs part of the file's logic.
            {/* Question Grid */}
// Line 31: Loop over items to build a list of elements or data.
            {pointValues.map((value) => (
// Line 32: Render a UI element in JSX.
                <div key={value} className="board-row">
// Line 33: Loop over items to build a list of elements or data.
                    {categories.map((category) => {
// Line 34: Define a variable or constant for later use.
                        const question = getQuestionByValue(category, value);
// Line 35: Define a variable or constant for later use.
                        const isAnswered = question && isQuestionAnswered(question.id);

// Line 37: Return a value (often JSX or data) from this function.
                        return (
// Line 38: Render a UI element in JSX.
                            <div
// Line 39: This line performs part of the file's logic.
                                key={`${category.id}-${value}`}
// Line 40: This line performs part of the file's logic.
                                className={`board-cell question-cell ${isAnswered ? 'answered' : ''}`}
// Line 41: This line performs part of the file's logic.
                                onClick={() => {
// Line 42: Start a conditional check to choose different logic.
                                    if (question && !isAnswered) {
// Line 43: This line performs part of the file's logic.
                                        onQuestionSelect(question);
// Line 44: This line performs part of the file's logic.
                                    }
// Line 45: This line performs part of the file's logic.
                                }}
// Line 46: This line performs part of the file's logic.
                            >
// Line 47: This line performs part of the file's logic.
                                {question && !isAnswered && (
// Line 48: Render a UI element in JSX.
                                    <span className="point-value">${value}</span>
// Line 49: This line performs part of the file's logic.
                                )}
// Line 50: Render a UI element in JSX.
                            </div>
// Line 51: This line performs part of the file's logic.
                        );
// Line 52: This line performs part of the file's logic.
                    })}
// Line 53: Render a UI element in JSX.
                </div>
// Line 54: This line performs part of the file's logic.
            ))}
// Line 55: Render a UI element in JSX.
        </div>
// Line 56: This line performs part of the file's logic.
    );
// Line 57: This line performs part of the file's logic.
}

// Line 59: Export the main value so other files can import it.
export default GameBoard;
