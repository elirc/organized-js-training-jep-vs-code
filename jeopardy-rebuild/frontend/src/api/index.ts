import client from './client';
import type {
  User,
  Game,
  Category,
  Question,
  GameSession,
  Player,
  Friend,
  Friendship,
  GameShare,
  ApiResponse,
} from '../types';

// Auth API
export const authApi = {
  register: (data: { email: string; password: string; displayName: string }) =>
    client.post<ApiResponse<{ user: User; token: string }>>('/auth/register', data),

  login: (data: { email: string; password: string }) =>
    client.post<ApiResponse<{ user: User; token: string }>>('/auth/login', data),

  getProfile: () =>
    client.get<ApiResponse<User>>('/auth/me'),

  updateProfile: (data: { displayName?: string; avatarUrl?: string }) =>
    client.put<ApiResponse<User>>('/auth/profile', data),

  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    client.post<ApiResponse<{ success: boolean }>>('/auth/change-password', data),
};

// Games API
export const gameApi = {
  getMyGames: () =>
    client.get<ApiResponse<Game[]>>('/games'),

  getSharedGames: () =>
    client.get<ApiResponse<Game[]>>('/games/shared'),

  getPublicGames: () =>
    client.get<ApiResponse<Game[]>>('/games/public'),

  getById: (id: number) =>
    client.get<ApiResponse<Game>>(`/games/${id}`),

  create: (data: { title: string; description?: string }) =>
    client.post<ApiResponse<Game>>('/games', data),

  update: (id: number, data: Partial<Game>) =>
    client.put<ApiResponse<Game>>(`/games/${id}`, data),

  delete: (id: number) =>
    client.delete<ApiResponse<void>>(`/games/${id}`),

  // Categories
  addCategory: (gameId: number, data: { name: string; displayOrder?: number }) =>
    client.post<ApiResponse<Category>>(`/games/${gameId}/categories`, data),

  updateCategory: (gameId: number, categoryId: number, data: Partial<Category>) =>
    client.put<ApiResponse<Category>>(`/games/${gameId}/categories/${categoryId}`, data),

  deleteCategory: (gameId: number, categoryId: number) =>
    client.delete<ApiResponse<void>>(`/games/${gameId}/categories/${categoryId}`),

  // Questions
  addQuestion: (gameId: number, categoryId: number, data: Omit<Question, 'id' | 'categoryId'>) =>
    client.post<ApiResponse<Question>>(`/games/${gameId}/categories/${categoryId}/questions`, data),

  updateQuestion: (gameId: number, categoryId: number, questionId: number, data: Partial<Question>) =>
    client.put<ApiResponse<Question>>(`/games/${gameId}/categories/${categoryId}/questions/${questionId}`, data),

  deleteQuestion: (gameId: number, categoryId: number, questionId: number) =>
    client.delete<ApiResponse<void>>(`/games/${gameId}/categories/${categoryId}/questions/${questionId}`),

  // Shares
  getShares: (gameId: number) =>
    client.get<ApiResponse<GameShare[]>>(`/games/${gameId}/shares`),

  share: (gameId: number, data: { userId: number; canEdit?: boolean }) =>
    client.post<ApiResponse<GameShare>>(`/games/${gameId}/shares`, data),

  removeShare: (gameId: number, shareId: number) =>
    client.delete<ApiResponse<void>>(`/games/${gameId}/shares/${shareId}`),
};

// Sessions API
export const sessionApi = {
  create: (gameId: number) =>
    client.post<ApiResponse<GameSession>>('/sessions', { gameId }),

  getById: (id: number) =>
    client.get<ApiResponse<GameSession>>(`/sessions/${id}`),

  addPlayer: (sessionId: number, data: { name: string; color: string; userId?: number }) =>
    client.post<ApiResponse<Player>>(`/sessions/${sessionId}/players`, data),

  removePlayer: (sessionId: number, playerId: number) =>
    client.delete<ApiResponse<void>>(`/sessions/${sessionId}/players/${playerId}`),

  start: (sessionId: number) =>
    client.post<ApiResponse<GameSession>>(`/sessions/${sessionId}/start`),

  submitAnswer: (sessionId: number, data: { playerId: number; questionId: number; isCorrect: boolean }) =>
    client.post<ApiResponse<{ attempt: any; player: Player }>>(`/sessions/${sessionId}/answer`, data),

  skipQuestion: (sessionId: number, questionId: number) =>
    client.post<ApiResponse<{ success: boolean }>>(`/sessions/${sessionId}/skip/${questionId}`),

  end: (sessionId: number) =>
    client.post<ApiResponse<GameSession>>(`/sessions/${sessionId}/end`),

  getStats: (sessionId: number) =>
    client.get<ApiResponse<any>>(`/sessions/${sessionId}/stats`),
};

// Friends API
export const friendApi = {
  getFriends: () =>
    client.get<ApiResponse<Friend[]>>('/friends'),

  getPendingRequests: () =>
    client.get<ApiResponse<Friendship[]>>('/friends/requests'),

  getSentRequests: () =>
    client.get<ApiResponse<Friendship[]>>('/friends/sent'),

  sendRequest: (email: string) =>
    client.post<ApiResponse<Friendship>>('/friends/request', { email }),

  acceptRequest: (friendshipId: number) =>
    client.post<ApiResponse<Friendship>>(`/friends/${friendshipId}/accept`),

  rejectRequest: (friendshipId: number) =>
    client.post<ApiResponse<void>>(`/friends/${friendshipId}/reject`),

  removeFriend: (friendshipId: number) =>
    client.delete<ApiResponse<void>>(`/friends/${friendshipId}`),
};

// Users API
export const userApi = {
  search: (query: string) =>
    client.get<ApiResponse<User[]>>('/users/search', { params: { q: query } }),

  getById: (id: number) =>
    client.get<ApiResponse<User>>(`/users/${id}`),
};
