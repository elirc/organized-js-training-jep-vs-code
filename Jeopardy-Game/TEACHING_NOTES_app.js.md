# 📚 Teaching Notes: backend/src/app.js

## What This File Does
This is the **ENTRY POINT** of your entire backend server. Think of it as the "main" function or the foundation of a building. Everything starts here.

## Line-by-Line Explanation with Teaching

```javascript
/**
 * Main Express Application
 * Entry point for the Jeopardy API server
 */

// ═══════════════════════════════════════════════════════════════
// LINE 6: Loading Environment Variables
// ═══════════════════════════════════════════════════════════════
require('dotenv').config();

/*
 * WHAT IS THIS?
 * - require() is how Node.js imports code from other files/packages
 * - 'dotenv' is a package that reads a .env file
 * - .config() activates it, loading variables into process.env
 *
 * WHY DO WE NEED THIS?
 * - We don't want to put passwords/secrets directly in code
 * - The .env file stores things like:
 *   DATABASE_URL="file:./dev.db"   (SQLite; schema.prisma:8-11)
 *   PORT=3001
 * - This must be FIRST before any other code uses process.env
 *
 * CONCEPT: Environment Variables
 * - Different values for different environments (development, production)
 * - Example: Development uses localhost:5432, production uses real database
 * - Keeps secrets out of version control (git)
 */

// ═══════════════════════════════════════════════════════════════
// LINES 8-10: Importing Core Packages
// ═══════════════════════════════════════════════════════════════
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

/*
 * WHAT ARE THESE?
 *
 * 1. express
 *    - A web framework for Node.js
 *    - Makes it easy to create a server that responds to HTTP requests
 *    - Without Express, you'd have to use Node's built-in http module (much harder)
 *    - Think of Express like a restaurant management system
 *
 * 2. cors (Cross-Origin Resource Sharing)
 *    - Allows your frontend (running on port 5173) to talk to backend (port 3001)
 *    - By default, browsers block requests between different "origins"
 *    - Example of different origins:
 *      • http://localhost:5173 (frontend)
 *      • http://localhost:3001 (backend)
 *    - CORS middleware adds special HTTP headers that tell the browser "it's okay"
 *
 * 3. morgan
 *    - Logs every HTTP request to the console
 *    - Example output:
 *      GET /api/games 200 45.123 ms - 1234
 *      (method, URL, status code, time taken, response size)
 *    - Very useful for debugging: "Did my request reach the server?"
 *
 * WHY const INSTEAD OF let?
 * - const means the variable can't be reassigned
 * - Best practice: use const by default, only use let when you need to reassign
 * - These packages never need to be reassigned
 */

// ═══════════════════════════════════════════════════════════════
// LINES 13-17: Importing Our Route Files
// ═══════════════════════════════════════════════════════════════
const gameRoutes = require('./routes/gameRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const questionRoutes = require('./routes/questionRoutes');
const sessionRoutes = require('./routes/sessionRoutes');
const playerRoutes = require('./routes/playerRoutes');

/*
 * WHAT ARE ROUTES?
 * - Routes define what happens when someone visits a URL
 * - Example: When you visit /api/games, what code should run?
 * - Each file handles a different resource (games, questions, etc.)
 *
 * NOTICE THE PATTERN:
 * - require('./routes/gameRoutes')
 *   - './' means "current directory"
 *   - './routes/' is a subfolder
 *   - No .js extension needed (Node assumes it)
 *
 * WHY SEPARATE FILES?
 * - gameRoutes.js could have 10-20 route definitions
 * - If we put all routes in this file, it would be huge and hard to read
 * - Separation of concerns: each file has one responsibility
 * - Easier to find and fix bugs
 * - Multiple developers can work on different route files simultaneously
 */

// ═══════════════════════════════════════════════════════════════
// LINES 20-21: Importing Middleware
// ═══════════════════════════════════════════════════════════════
const errorHandler = require('./middleware/errorHandler');
const notFoundHandler = require('./middleware/notFoundHandler');

/*
 * WHAT IS MIDDLEWARE?
 * - Functions that run BETWEEN receiving a request and sending a response
 * - Think of it like airport security checkpoints
 *
 * REQUEST FLOW WITH MIDDLEWARE:
 *
 *   Client Request
 *        ↓
 *   [Middleware 1: CORS]        ← Check if request is from allowed origin
 *        ↓
 *   [Middleware 2: JSON Parser] ← Convert request body from JSON string to object
 *        ↓
 *   [Middleware 3: Logging]     ← Log the request
 *        ↓
 *   [Route Handler]             ← Your actual code (e.g., get games from database)
 *        ↓
 *   [Error Handler]             ← If anything went wrong, format the error
 *        ↓
 *   Response to Client
 *
 * TWO TYPES OF MIDDLEWARE HERE:
 * 1. errorHandler: Catches any errors and formats them nicely
 * 2. notFoundHandler: Runs if no route matches (404 Not Found)
 *
 * WHY AT THE END?
 * - These are "catch-all" middleware
 * - Only run if no route matched or if an error occurred
 * - Must be registered AFTER routes
 */

// ═══════════════════════════════════════════════════════════════
// LINES 23-24: Creating the Express App
// ═══════════════════════════════════════════════════════════════
const app = express();
const PORT = process.env.PORT || 3001;

/*
 * LINE 23: const app = express();
 *
 * - express() is a function that creates an Express application
 * - 'app' represents your entire web server
 * - All future configuration goes on this 'app' object
 * - You'll see: app.use(), app.get(), app.post(), app.listen()
 *
 * LINE 24: const PORT = process.env.PORT || 3001;
 *
 * - process.env.PORT checks if there's a PORT in .env file
 * - || is the "OR" operator
 * - If PORT doesn't exist, use 3001 as default
 * - Example:
 *   • If .env has PORT=4000, then PORT = 4000
 *   • If .env has no PORT, then PORT = 3001
 *
 * WHY process.env?
 * - In production (like Heroku, AWS), the hosting provider sets the PORT
 * - You can't hardcode it to 3001 because the provider might assign port 8080
 * - This makes your code flexible
 *
 * CONCEPT: Default Values with ||
 * const value = something || defaultValue
 * If 'something' is undefined/null/empty, use defaultValue
 */

// ═══════════════════════════════════════════════════════════════
// LINES 31-34: CORS Middleware
// ═══════════════════════════════════════════════════════════════
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
}));

/*
 * WHAT DOES app.use() DO?
 * - Tells Express: "Use this middleware for EVERY request"
 * - Middleware runs in the order you call app.use()
 * - This CORS middleware runs first (before parsing, before routes)
 *
 * WHAT IS cors() DOING?
 * - It's a function that returns middleware
 * - We're passing it a configuration object
 *
 * CONFIGURATION OPTIONS:
 *
 * 1. origin: process.env.CORS_ORIGIN || 'http://localhost:5173'
 *    - Which domains can make requests to this API?
 *    - Development: frontend runs on http://localhost:5173 (Vite's default)
 *    - Production: might be https://my-jeopardy-game.com
 *    - Without this, browser blocks the request for security
 *
 * 2. credentials: true
 *    - Allows cookies and authorization headers
 *    - Needed if you're using authentication tokens or sessions
 *    - Must be true for most real apps
 *
 * CONCEPT: Object Literal Syntax
 * {
 *   key: value,
 *   anotherKey: anotherValue,
 * }
 * - JavaScript way to create objects with properties
 * - Trailing comma is allowed (and good practice)
 */

// ═══════════════════════════════════════════════════════════════
// LINE 37: Request Logging Middleware
// ═══════════════════════════════════════════════════════════════
app.use(morgan('dev'));

/*
 * WHAT DOES THIS DO?
 * - Logs every incoming HTTP request to the console
 * - 'dev' is a preset format that's colorful and concise
 *
 * EXAMPLE OUTPUT:
 * GET /api/games 200 45.123 ms - 1234
 *  │    │         │     │          │
 *  │    │         │     │          └─ Response size (bytes)
 *  │    │         │     └─ Time taken to respond
 *  │    │         └─ HTTP status code (200 = success)
 *  │    └─ URL path that was requested
 *  └─ HTTP method (GET, POST, PUT, DELETE)
 *
 * WHY IS THIS USEFUL?
 * - Debugging: See if requests are reaching your server
 * - Performance: See how long requests take
 * - Monitoring: Track what endpoints are being used
 *
 * IN PRODUCTION:
 * - You might use morgan('combined') for more detailed logs
 * - Or send logs to a file instead of console
 * - Or use a service like Loggly, DataDog for log management
 */

// ═══════════════════════════════════════════════════════════════
// LINES 40-41: Body Parsing Middleware
// ═══════════════════════════════════════════════════════════════
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/*
 * THESE ARE CRUCIAL! Without them, you can't read request bodies.
 *
 * LINE 40: express.json()
 *
 * - Parses incoming requests with JSON payloads
 * - Example: When frontend sends { "title": "My Game" }
 *   • Without this: req.body is undefined
 *   • With this: req.body = { title: "My Game" }
 *
 * HOW IT WORKS:
 * 1. Client sends: Content-Type: application/json
 * 2. Body: {"title":"My Game"}
 * 3. Middleware converts JSON string → JavaScript object
 * 4. Attaches it to req.body
 * 5. Now your code can access req.body.title
 *
 * LINE 41: express.urlencoded({ extended: true })
 *
 * - Parses form data (URL-encoded)
 * - Example: Forms that submit as name=John&age=30
 * - extended: true allows nested objects
 *
 * WHEN IS THIS USED?
 * - Traditional HTML forms (not as common in React apps)
 * - Some APIs that don't use JSON
 * - It's safe to include even if you only use JSON
 *
 * CONCEPT: Middleware Order Matters!
 * - These body parsers MUST come before routes
 * - Routes need req.body to be parsed already
 */

// ═══════════════════════════════════════════════════════════════
// LINES 48-54: Health Check Endpoint
// ═══════════════════════════════════════════════════════════════
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Jeopardy API is running',
        timestamp: new Date().toISOString()
    });
});

/*
 * WHAT IS A HEALTH CHECK?
 * - A simple endpoint to verify the server is running
 * - Used by monitoring tools, load balancers, deployment systems
 *
 * BREAKING DOWN THE SYNTAX:
 *
 * app.get('/api/health', callback)
 *  │    │       │           │
 *  │    │       │           └─ Function to run when this URL is accessed
 *  │    │       └─ URL path
 *  │    └─ HTTP method (GET)
 *  └─ Express app instance
 *
 * THE CALLBACK FUNCTION: (req, res) => { ... }
 *
 * - This is an ARROW FUNCTION (ES6 syntax)
 * - Two parameters:
 *   • req (request): Information about the incoming request
 *   • res (response): Object to send a response
 *
 * TRADITIONAL FUNCTION VS ARROW FUNCTION:
 *
 * Traditional:
 * function(req, res) {
 *   res.json({ status: 'ok' });
 * }
 *
 * Arrow:
 * (req, res) => {
 *   res.json({ status: 'ok' });
 * }
 *
 * WHAT DOES res.json() DO?
 * - Sends a JSON response to the client
 * - Automatically sets Content-Type: application/json header
 * - Converts JavaScript object to JSON string
 *
 * THE RESPONSE OBJECT:
 * {
 *   status: 'ok',                           ← Indicates server is healthy
 *   message: 'Jeopardy API is running',     ← Human-readable message
 *   timestamp: new Date().toISOString()     ← Current time in ISO format
 * }
 *
 * WHAT IS new Date().toISOString()?
 * - Creates a new Date object with current time
 * - .toISOString() formats it as: "2024-01-15T14:30:00.000Z"
 * - Useful for seeing when the server last responded
 *
 * TESTING THIS:
 * Visit http://localhost:3001/api/health in your browser
 * Or use curl: curl http://localhost:3001/api/health
 */

// ═══════════════════════════════════════════════════════════════
// LINES 57-61: Registering Route Modules
// ═══════════════════════════════════════════════════════════════
app.use('/api/games', gameRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/players', playerRoutes);

/*
 * WHAT IS app.use('/path', routes)?
 * - Mounts a router at a specific path
 * - ALL routes in that router will be prefixed with this path
 *
 * EXAMPLE: gameRoutes
 *
 * Inside gameRoutes.js, you might have:
 *   router.get('/', getMyGames)       ← Becomes /api/games/
 *   router.get('/:id', getGameById)   ← Becomes /api/games/:id
 *   router.post('/', createGame)      ← Becomes /api/games/
 *
 * THE COMPLETE URLs ARE:
 *   app.use('/api/games') + router.get('/') = GET /api/games/
 *   app.use('/api/games') + router.get('/:id') = GET /api/games/:id
 *
 * WHY PREFIX WITH /api/?
 * - Convention: Distinguish API endpoints from serving files
 * - If you add a React frontend later served by Express, you could:
 *   • /api/* → API endpoints
 *   • /* → Serve React app static files
 *
 * WHAT IS THE PATTERN?
 * - Each resource has its own route module
 * - REST convention: plural nouns for collections
 *   • /api/games (collection of games)
 *   • /api/games/5 (single game with ID 5)
 *
 * WHY THIS ORDER?
 * - These routes are checked in order
 * - More specific routes should come before general ones
 * - But these are all equally specific, so order doesn't matter here
 */

// ═══════════════════════════════════════════════════════════════
// LINE 68: 404 Handler (Route Not Found)
// ═══════════════════════════════════════════════════════════════
app.use(notFoundHandler);

/*
 * WHEN DOES THIS RUN?
 * - Only if NO previous route matched the request
 * - Example: User requests GET /api/unicorns (doesn't exist)
 *
 * WHY AFTER ROUTES?
 * - Middleware runs in order
 * - If a route matches, it sends a response and stops
 * - If no route matches, execution continues to here
 *
 * FLOW EXAMPLE:
 *
 * Request: GET /api/games/5
 *   ↓
 * Check: /api/health? NO
 *   ↓
 * Check: /api/games? YES! → Run gameRoutes
 *   ↓
 * gameRoutes responds with game data
 *   ↓
 * DONE (notFoundHandler never runs)
 *
 * Request: GET /api/unicorns
 *   ↓
 * Check: /api/health? NO
 *   ↓
 * Check: /api/games? NO
 *   ↓
 * Check: /api/categories? NO
 *   ↓
 * Check: /api/questions? NO
 *   ↓
 * Check: /api/sessions? NO
 *   ↓
 * Check: /api/players? NO
 *   ↓
 * No route matched → notFoundHandler runs
 *   ↓
 * Returns: 404 Not Found
 */

// ═══════════════════════════════════════════════════════════════
// LINE 71: Global Error Handler
// ═══════════════════════════════════════════════════════════════
app.use(errorHandler);

/*
 * WHEN DOES THIS RUN?
 * - When ANY error occurs in routes or middleware
 * - When you explicitly call next(error)
 * - When code throws an exception in an async function
 *
 * EXAMPLE SCENARIOS:
 *
 * Scenario 1: Database Error
 *   const game = await prisma.game.findUnique({ where: { id: 999 }})
 *   ↓ (database error: connection failed)
 *   Error is caught → errorHandler formats it → Returns 500 error
 *
 * Scenario 2: Validation Error
 *   if (!req.body.title) {
 *     throw new Error('Title is required')
 *   }
 *   ↓
 *   errorHandler catches it → Returns 400 error
 *
 * WHY LAST?
 * - Error handlers must be defined AFTER all other middleware
 * - They have a special signature: (err, req, res, next)
 * - Express recognizes the 4 parameters and treats it specially
 *
 * WHAT DOES IT DO?
 * - Logs the error (for debugging)
 * - Formats error response consistently
 * - Hides sensitive details in production
 * - Returns appropriate HTTP status codes
 */

// ═══════════════════════════════════════════════════════════════
// LINES 77-80: Starting the Server
// ═══════════════════════════════════════════════════════════════
app.listen(PORT, () => {
    console.log(`🎮 Jeopardy API server running on http://localhost:${PORT}`);
    console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
});

/*
 * WHAT DOES app.listen() DO?
 * - Starts the HTTP server
 * - Listens for incoming requests on the specified PORT
 * - Like opening a restaurant for business
 *
 * SYNTAX BREAKDOWN:
 *
 * app.listen(PORT, callback)
 *   │         │       │
 *   │         │       └─ Function to run once server starts
 *   │         └─ Port number (3001)
 *   └─ Express app
 *
 * THE CALLBACK: () => { ... }
 * - Arrow function with NO parameters
 * - Runs ONE TIME when server successfully starts
 * - Used for logging startup messages
 *
 * TEMPLATE LITERALS (BACKTICKS):
 * `Server running on http://localhost:${PORT}`
 *  │                                     │
 *  │                                     └─ ${} embeds a variable
 *  └─ Backticks allow multi-line strings and variable interpolation
 *
 * OLD WAY (concatenation):
 * 'Server running on http://localhost:' + PORT
 *
 * NEW WAY (template literals):
 * `Server running on http://localhost:${PORT}`
 *
 * WHAT YOU'LL SEE IN CONSOLE:
 * 🎮 Jeopardy API server running on http://localhost:3001
 * 📊 Environment: development
 *
 * CONCEPT: Callback Functions
 * - A function passed as an argument to another function
 * - The outer function decides when to call it
 * - Here: listen() calls our function when server starts
 */

// ═══════════════════════════════════════════════════════════════
// LINE 82: Exporting the App
// ═══════════════════════════════════════════════════════════════
module.exports = app;

/*
 * WHY EXPORT THE APP?
 * - Makes the app available to other files
 * - Useful for testing: import app and make test requests
 * - Allows running server from different entry points
 *
 * EXAMPLE USE CASE (Testing):
 *
 * In a test file:
 * const app = require('./app');
 * const request = require('supertest');
 *
 * test('GET /api/health returns 200', async () => {
 *   const response = await request(app).get('/api/health');
 *   expect(response.status).toBe(200);
 * });
 *
 * CONCEPT: CommonJS Modules
 * - require() to import
 * - module.exports to export
 * - Node.js's original module system
 * - Frontend uses ES6 modules (import/export) but Node traditionally uses CommonJS
 */
```

---

## Summary: The Complete Request Flow

Let's trace a complete request through this file:

```
1. CLIENT REQUEST
   └─ GET /api/games/5

2. SERVER RECEIVES (app.listen is waiting)

3. MIDDLEWARE CHAIN BEGINS
   ├─ cors()                 ← Check origin
   ├─ morgan()               ← Log request
   ├─ express.json()         ← Parse body (if any)
   ├─ express.urlencoded()   ← Parse form data (if any)
   │
4. ROUTE MATCHING
   ├─ /api/health? NO
   ├─ /api/games? YES!
   │    └─ Pass request to gameRoutes
   │         └─ gameRoutes finds /:id route
   │              └─ Calls gameController.getGameById()
   │                   └─ Controller calls gameService.findById(5)
   │                        └─ Service queries database
   │                             └─ Returns game data
   │
5. RESPONSE SENT
   └─ Client receives: { id: 5, title: "History Game", ... }

6. IF ERROR OCCURRED
   └─ errorHandler catches it
        └─ Formats error response
             └─ Returns: { error: "Game not found" }

7. IF NO ROUTE MATCHED
   └─ notFoundHandler runs
        └─ Returns: 404 Not Found
```

---

## Key Takeaways

### 1. **Order Matters**
```javascript
// CORRECT:
app.use(express.json())  // Parse body first
app.use('/api/games', gameRoutes)  // Then routes
app.use(errorHandler)  // Error handler last

// WRONG:
app.use(errorHandler)  // Too early! Won't catch route errors
app.use('/api/games', gameRoutes)
app.use(express.json())  // Too late! req.body will be undefined
```

### 2. **Middleware is Everywhere**
- CORS: Middleware
- JSON parsing: Middleware
- Logging: Middleware
- Error handling: Middleware
- Routes: Also middleware!

### 3. **Separation of Concerns**
- This file doesn't have business logic
- It's just wiring: connecting pieces together
- Actual logic is in controllers and services

### 4. **Configuration via Environment**
- PORT, CORS_ORIGIN from .env
- Makes app flexible for different environments
- Never hardcode secrets or environment-specific values

---

## Next File to Study

After understanding app.js, you should look at:
1. **gameRoutes.js** - See how routes are defined
2. **gameController.js** - See how requests are handled
3. **gameService.js** - See how business logic and database operations work

This progression shows the complete flow of a request!
