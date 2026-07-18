import type { Category, Question } from '../../types';

interface GameBoardProps {
  categories: Category[];
  answeredQuestions: Set<number>;
  onQuestionSelect: (question: Question) => void;
}

export default function GameBoard({ categories, answeredQuestions, onQuestionSelect }: GameBoardProps) {
  // Standard Jeopardy point values
  const pointValues = [100, 200, 300, 400, 500];

  return (
    <div className="game-board">
      {/* Category Headers */}
      <div className="board-row board-header">
        {categories.map(category => (
          <div key={category.id} className="board-cell category-cell">
            {category.name}
          </div>
        ))}
      </div>

      {/* Question Rows */}
      {pointValues.map(pointValue => (
        <div key={pointValue} className="board-row">
          {categories.map(category => {
            const question = category.questions?.find(q => q.pointValue === pointValue);
            const isAnswered = question ? answeredQuestions.has(question.id) : false;

            return (
              <div
                key={`${category.id}-${pointValue}`}
                className={`board-cell question-cell ${isAnswered ? 'answered' : ''}`}
                onClick={() => question && !isAnswered && onQuestionSelect(question)}
              >
                {question && !isAnswered && (
                  <span className="point-value">${pointValue}</span>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
