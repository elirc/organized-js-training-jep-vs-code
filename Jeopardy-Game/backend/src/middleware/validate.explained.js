// Explained copy of: backend/src/middleware/validate.js
// This file adds beginner-friendly comments above each line.

/**
 * Validation Middleware
 * Validates request body using Joi schemas
 */

// Line 6: Define a variable or constant for later use.
const validate = (schema) => {
// Line 7: Return a value (often JSX or data) from this function.
    return (req, res, next) => {
// Line 8: Define a variable or constant for later use.
        const { error, value } = schema.validate(req.body, {
// Line 9: This line performs part of the file's logic.
            abortEarly: false, // Return all errors, not just the first
// Line 10: This line performs part of the file's logic.
            stripUnknown: true, // Remove unknown fields
// Line 11: This line performs part of the file's logic.
        });

// Line 13: Start a conditional check to choose different logic.
        if (error) {
// Line 14: Return a value (often JSX or data) from this function.
            return res.status(400).json({
// Line 15: This line performs part of the file's logic.
                success: false,
// Line 16: This line performs part of the file's logic.
                error: 'Validation error',
// Line 17: Loop over items to build a list of elements or data.
                details: error.details.map(d => ({
// Line 18: This line performs part of the file's logic.
                    field: d.path.join('.'),
// Line 19: This line performs part of the file's logic.
                    message: d.message,
// Line 20: This line performs part of the file's logic.
                })),
// Line 21: This line performs part of the file's logic.
            });
// Line 22: This line performs part of the file's logic.
        }

// Line 24: Read data from the incoming request.
        // Replace req.body with validated value
// Line 25: Read data from the incoming request.
        req.body = value;
// Line 26: This line performs part of the file's logic.
        next();
// Line 27: This line performs part of the file's logic.
    };
// Line 28: This line performs part of the file's logic.
};

// Line 30: Export functions or values for other files to import.
module.exports = validate;
