import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import type { Game, GameSession, Player, Question, GameState, GameActions } from '../types';

interface GameContextValue {
  state: GameState;
  actions: GameActions;
}

const initialState: GameState = {
  currentGame: null,
  session: null,
  players: [],
  selectedQuestion: null,
  answeredQuestions: new Set(),
};

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(initialState);

  const setCurrentGame = useCallback((game: Game | null) => {
    setState(prev => ({ ...prev, currentGame: game }));
  }, []);

  const setSession = useCallback((session: GameSession | null) => {
    setState(prev => ({
      ...prev,
      session,
      answeredQuestions: session?.answeredQuestionIds
        ? new Set(session.answeredQuestionIds)
        : prev.answeredQuestions,
    }));
  }, []);

  const setPlayers = useCallback((players: Player[]) => {
    setState(prev => ({ ...prev, players }));
  }, []);

  const selectQuestion = useCallback((question: Question | null) => {
    setState(prev => ({ ...prev, selectedQuestion: question }));
  }, []);

  const markQuestionAnswered = useCallback((questionId: number) => {
    setState(prev => ({
      ...prev,
      answeredQuestions: new Set([...prev.answeredQuestions, questionId]),
    }));
  }, []);

  const updateScore = useCallback((playerId: number, points: number) => {
    setState(prev => ({
      ...prev,
      players: prev.players.map(p =>
        p.id === playerId ? { ...p, score: p.score + points } : p
      ),
    }));
  }, []);

  const clearQuestion = useCallback(() => {
    setState(prev => ({ ...prev, selectedQuestion: null }));
  }, []);

  const resetGame = useCallback(() => {
    setState(initialState);
  }, []);

  const actions: GameActions = {
    setCurrentGame,
    setSession,
    setPlayers,
    selectQuestion,
    markQuestionAnswered,
    updateScore,
    clearQuestion,
    resetGame,
  };

  return (
    <GameContext.Provider value={{ state, actions }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
}
