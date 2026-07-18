// User types
export interface User {
  id: number;
  email: string;
  displayName: string;
  avatarUrl?: string;
  isAdmin: boolean;
  canPublishPublic: boolean;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Game types
export interface Game {
  id: number;
  title: string;
  description?: string;
  ownerId: number;
  isPublic: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  owner?: { id: number; displayName: string };
  categories?: Category[];
  _count?: { categories: number; sessions?: number };
  isOwner?: boolean;
  canEdit?: boolean;
  canView?: boolean;
}

export interface Category {
  id: number;
  gameId: number;
  name: string;
  displayOrder: number;
  questions?: Question[];
}

export interface Question {
  id: number;
  categoryId: number;
  clueText: string;
  answer: string;
  pointValue: number;
  isDailyDouble: boolean;
}

// Session types
export type SessionStatus = 'SETUP' | 'ACTIVE' | 'COMPLETED';

export interface GameSession {
  id: number;
  gameId: number;
  status: SessionStatus;
  createdAt: string;
  updatedAt: string;
  game?: Game;
  players?: Player[];
  answeredQuestionIds?: number[];
}

export interface Player {
  id: number;
  sessionId: number;
  userId?: number;
  name: string;
  color: string;
  score: number;
  createdAt: string;
}

export interface AnswerAttempt {
  id: number;
  sessionId: number;
  playerId: number;
  questionId: number;
  isCorrect: boolean;
  pointsAwarded: number;
  createdAt: string;
}

// Friend types
export type FriendshipStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED';

export interface Friendship {
  id: number;
  requesterId: number;
  addresseeId: number;
  status: FriendshipStatus;
  createdAt: string;
  requester?: User;
  addressee?: User;
}

export interface Friend {
  friendshipId: number;
  friend: Pick<User, 'id' | 'displayName' | 'email' | 'avatarUrl'>;
  since: string;
}

// Share types
export interface GameShare {
  id: number;
  gameId: number;
  userId: number;
  canEdit: boolean;
  createdAt: string;
  user?: Pick<User, 'id' | 'displayName' | 'email'>;
}

// API response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Game state for context
export interface GameState {
  currentGame: Game | null;
  session: GameSession | null;
  players: Player[];
  selectedQuestion: Question | null;
  answeredQuestions: Set<number>;
}

export interface GameActions {
  setCurrentGame: (game: Game | null) => void;
  setSession: (session: GameSession | null) => void;
  setPlayers: (players: Player[]) => void;
  selectQuestion: (question: Question | null) => void;
  markQuestionAnswered: (questionId: number) => void;
  updateScore: (playerId: number, points: number) => void;
  clearQuestion: () => void;
  resetGame: () => void;
}
