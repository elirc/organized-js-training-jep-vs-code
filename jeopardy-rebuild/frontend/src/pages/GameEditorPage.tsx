import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { gameApi } from '../api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import type { Game, Category, Question } from '../types';

const POINT_VALUES = [100, 200, 300, 400, 500];

export default function GameEditorPage() {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();

  const [game, setGame] = useState<Game | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [editingQuestion, setEditingQuestion] = useState<{
    categoryId: number;
    question: Question | null;
  } | null>(null);

  useEffect(() => {
    if (gameId) {
      loadGame();
    }
  }, [gameId]);

  const loadGame = async () => {
    try {
      setIsLoading(true);
      const response = await gameApi.getById(parseInt(gameId!));
      setGame(response.data.data || null);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load game');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateTitle = async (title: string) => {
    if (!game) return;
    try {
      await gameApi.update(game.id, { title });
      setGame({ ...game, title });
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to update title');
    }
  };

  const handleAddCategory = async () => {
    if (!game) return;
    try {
      const response = await gameApi.addCategory(game.id, { name: 'New Category' });
      const newCategory = response.data.data;
      if (newCategory) {
        setGame({
          ...game,
          categories: [...(game.categories || []), { ...newCategory, questions: [] }],
        });
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to add category');
    }
  };

  const handleUpdateCategory = async (categoryId: number, name: string) => {
    if (!game) return;
    try {
      await gameApi.updateCategory(game.id, categoryId, { name });
      setGame({
        ...game,
        categories: game.categories?.map(c =>
          c.id === categoryId ? { ...c, name } : c
        ),
      });
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to update category');
    }
  };

  const handleDeleteCategory = async (categoryId: number) => {
    if (!game || !confirm('Delete this category and all its questions?')) return;
    try {
      await gameApi.deleteCategory(game.id, categoryId);
      setGame({
        ...game,
        categories: game.categories?.filter(c => c.id !== categoryId),
      });
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to delete category');
    }
  };

  const handleSaveQuestion = async (
    categoryId: number,
    questionData: Omit<Question, 'id' | 'categoryId'>,
    existingQuestionId?: number
  ) => {
    if (!game) return;

    try {
      setIsSaving(true);
      let updatedQuestion: Question;

      if (existingQuestionId) {
        const response = await gameApi.updateQuestion(
          game.id,
          categoryId,
          existingQuestionId,
          questionData
        );
        updatedQuestion = response.data.data!;
      } else {
        const response = await gameApi.addQuestion(game.id, categoryId, questionData);
        updatedQuestion = response.data.data!;
      }

      setGame({
        ...game,
        categories: game.categories?.map(c => {
          if (c.id !== categoryId) return c;
          const questions = c.questions || [];
          if (existingQuestionId) {
            return {
              ...c,
              questions: questions.map(q =>
                q.id === existingQuestionId ? updatedQuestion : q
              ),
            };
          } else {
            return { ...c, questions: [...questions, updatedQuestion] };
          }
        }),
      });

      setEditingQuestion(null);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to save question');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteQuestion = async (categoryId: number, questionId: number) => {
    if (!game || !confirm('Delete this question?')) return;

    try {
      await gameApi.deleteQuestion(game.id, categoryId, questionId);
      setGame({
        ...game,
        categories: game.categories?.map(c => {
          if (c.id !== categoryId) return c;
          return {
            ...c,
            questions: c.questions?.filter(q => q.id !== questionId),
          };
        }),
      });
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to delete question');
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Loading game..." />;
  }

  if (!game) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>Game Not Found</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="game-editor-page">
      <div className="editor-header">
        <input
          type="text"
          value={game.title}
          onChange={e => setGame({ ...game, title: e.target.value })}
          onBlur={e => handleUpdateTitle(e.target.value)}
          className="title-input"
        />
        <div className="editor-actions">
          <button
            onClick={() => navigate(`/games/${game.id}/play`)}
            className="btn btn-gold"
          >
            Play Game
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="categories-editor">
        {game.categories?.map(category => (
          <div key={category.id} className="category-editor">
            <div className="category-header">
              <input
                type="text"
                value={category.name}
                onChange={e => {
                  setGame({
                    ...game,
                    categories: game.categories?.map(c =>
                      c.id === category.id ? { ...c, name: e.target.value } : c
                    ),
                  });
                }}
                onBlur={e => handleUpdateCategory(category.id, e.target.value)}
                className="category-name-input"
              />
              <button
                onClick={() => handleDeleteCategory(category.id)}
                className="delete-btn"
              >
                &times;
              </button>
            </div>

            <div className="questions-list">
              {POINT_VALUES.map(pointValue => {
                const question = category.questions?.find(
                  q => q.pointValue === pointValue
                );

                return (
                  <div key={pointValue} className="question-slot">
                    <span className="point-label">${pointValue}</span>
                    {question ? (
                      <div className="question-preview">
                        <p className="clue-preview">
                          {question.clueText.substring(0, 50)}...
                        </p>
                        <div className="question-actions">
                          <button
                            onClick={() =>
                              setEditingQuestion({ categoryId: category.id, question })
                            }
                            className="btn btn-sm"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() =>
                              handleDeleteQuestion(category.id, question.id)
                            }
                            className="btn btn-sm btn-danger"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() =>
                          setEditingQuestion({
                            categoryId: category.id,
                            question: {
                              id: 0,
                              categoryId: category.id,
                              clueText: '',
                              answer: '',
                              pointValue,
                              isDailyDouble: false,
                            },
                          })
                        }
                        className="btn btn-outline btn-sm add-question-btn"
                      >
                        + Add Question
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <button onClick={handleAddCategory} className="btn btn-outline add-category-btn">
          + Add Category
        </button>
      </div>

      {editingQuestion && (
        <QuestionEditor
          categoryId={editingQuestion.categoryId}
          question={editingQuestion.question}
          onSave={handleSaveQuestion}
          onCancel={() => setEditingQuestion(null)}
          isSaving={isSaving}
        />
      )}
    </div>
  );
}

interface QuestionEditorProps {
  categoryId: number;
  question: Question | null;
  onSave: (
    categoryId: number,
    data: Omit<Question, 'id' | 'categoryId'>,
    existingId?: number
  ) => void;
  onCancel: () => void;
  isSaving: boolean;
}

function QuestionEditor({
  categoryId,
  question,
  onSave,
  onCancel,
  isSaving,
}: QuestionEditorProps) {
  const [clueText, setClueText] = useState(question?.clueText || '');
  const [answer, setAnswer] = useState(question?.answer || '');
  const [pointValue, setPointValue] = useState(question?.pointValue || 100);
  const [isDailyDouble, setIsDailyDouble] = useState(question?.isDailyDouble || false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(
      categoryId,
      { clueText, answer, pointValue, isDailyDouble },
      question?.id || undefined
    );
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="question-editor-modal" onClick={e => e.stopPropagation()}>
        <h3>{question?.id ? 'Edit Question' : 'Add Question'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Point Value</label>
            <select
              value={pointValue}
              onChange={e => setPointValue(parseInt(e.target.value))}
            >
              {POINT_VALUES.map(v => (
                <option key={v} value={v}>
                  ${v}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Clue</label>
            <textarea
              value={clueText}
              onChange={e => setClueText(e.target.value)}
              rows={3}
              required
            />
          </div>

          <div className="form-group">
            <label>Answer</label>
            <input
              type="text"
              value={answer}
              onChange={e => setAnswer(e.target.value)}
              required
            />
          </div>

          <div className="form-group checkbox">
            <label>
              <input
                type="checkbox"
                checked={isDailyDouble}
                onChange={e => setIsDailyDouble(e.target.checked)}
              />
              Daily Double
            </label>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onCancel} className="btn btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn btn-gold" disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
