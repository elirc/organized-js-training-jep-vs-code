import { body, param } from 'express-validator';

// Auth validations
export const registerValidation = [
  body('email')
    .isEmail()
    .withMessage('Valid email required')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  body('displayName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Display name must be 2-50 characters'),
];

export const loginValidation = [
  body('email')
    .isEmail()
    .withMessage('Valid email required')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password required'),
];

// Game validations
export const createGameValidation = [
  body('title')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Title required (max 100 chars)'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description max 500 chars'),
];

export const categoryValidation = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('Category name required (max 50 chars)'),
  body('displayOrder')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Display order must be positive integer'),
];

export const questionValidation = [
  body('clueText')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Clue text required (max 500 chars)'),
  body('answer')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Answer required (max 200 chars)'),
  body('pointValue')
    .isInt({ min: 100, max: 2000 })
    .withMessage('Point value must be 100-2000'),
  body('isDailyDouble')
    .optional()
    .isBoolean()
    .withMessage('isDailyDouble must be boolean'),
];

// Session validations
export const createSessionValidation = [
  body('gameId')
    .isInt({ min: 1 })
    .withMessage('Valid game ID required'),
];

export const addPlayerValidation = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 30 })
    .withMessage('Player name required (max 30 chars)'),
  body('color')
    .matches(/^#[0-9A-Fa-f]{6}$/)
    .withMessage('Color must be valid hex (e.g., #FF5733)'),
];

export const submitAnswerValidation = [
  body('playerId')
    .isInt({ min: 1 })
    .withMessage('Valid player ID required'),
  body('questionId')
    .isInt({ min: 1 })
    .withMessage('Valid question ID required'),
  body('isCorrect')
    .isBoolean()
    .withMessage('isCorrect must be boolean'),
];

// Share validations
export const shareGameValidation = [
  body('userId')
    .isInt({ min: 1 })
    .withMessage('Valid user ID required'),
  body('canEdit')
    .optional()
    .isBoolean()
    .withMessage('canEdit must be boolean'),
];

// ID param validation
export const idParamValidation = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Valid ID required'),
];
