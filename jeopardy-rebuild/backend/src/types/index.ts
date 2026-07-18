import { Request } from 'express';
import { User } from '@prisma/client';

// Extend Express Request to include authenticated user
export interface AuthenticatedRequest extends Request {
  user?: User;
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Pagination
export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  displayName: string;
}

export interface AuthTokenPayload {
  userId: number;
  email: string;
}

// Game types for API requests
export interface CreateGameData {
  title: string;
  description?: string;
  categories?: CreateCategoryData[];
}

export interface CreateCategoryData {
  name: string;
  displayOrder?: number;
  questions?: CreateQuestionData[];
}

export interface CreateQuestionData {
  clueText: string;
  answer: string;
  pointValue: number;
  isDailyDouble?: boolean;
}

// Session types
export interface CreateSessionData {
  gameId: number;
}

export interface AddPlayerData {
  name: string;
  color: string;
  userId?: number;
}

export interface SubmitAnswerData {
  playerId: number;
  questionId: number;
  isCorrect: boolean;
}

// Share types
export interface ShareGameData {
  userId: number;
  canEdit?: boolean;
}
