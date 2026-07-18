// Explained copy of: frontend/vite.config.js
// This file adds beginner-friendly comments above each line.

// Line 1: Import a module or dependency used in this file.
import { defineConfig } from 'vite';
// Line 2: Import a module or dependency used in this file.
import react from '@vitejs/plugin-react';

// Line 4: Export the main value so other files can import it.
export default defineConfig({
// Line 5: This line performs part of the file's logic.
    plugins: [react()],
// Line 6: This line performs part of the file's logic.
    server: {
// Line 7: This line performs part of the file's logic.
        port: 5173,
// Line 8: This line performs part of the file's logic.
        proxy: {
// Line 9: This line performs part of the file's logic.
            '/api': {
// Line 10: This line performs part of the file's logic.
                target: 'http://localhost:3001',
// Line 11: This line performs part of the file's logic.
                changeOrigin: true,
// Line 12: This line performs part of the file's logic.
            },
// Line 13: This line performs part of the file's logic.
        },
// Line 14: This line performs part of the file's logic.
    },
// Line 15: This line performs part of the file's logic.
});
