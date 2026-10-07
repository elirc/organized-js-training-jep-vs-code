# 📚 Teaching Notes: Routes → Controllers → Services

> **What changed since these notes were written (verified against the code on 2026-10-06).**
> The three-layer pattern taught here is still exactly how the backend is organised, but the code
> walked through below is an earlier, single-user version of `gameRoutes.js`, `gameController.js`,
> and `gameService.js`. Read the explanations for the concepts; read the real files for the facts.
> The differences that matter:
>
> | These notes show | The current code does |
> |------------------|-----------------------|
> | `router.get('/', gameController.getAllGames)` | `router.get('/', requireUser, gameController.getMyGames)` (`backend/src/routes/gameRoutes.js:14`) |
> | Routes with only `validate(...)` before the controller | `requireUser` / `optionalUser` run first on every game route (`gameRoutes.js:14-44`, 11 routes) |
> | `gameService.createGame(gameData)` | `gameService.createGame(req.user.id, gameData)` (`gameController.js:77`): the owner comes from the `X-User-Id` header, never from the body |
> | `gameService.getAllGames()` returns every active game | `getUserGames(userId)` filters `{ isActive: true, ownerId: userId }` (`gameService.js:23-33`) |
> | Services only read and write | Services also enforce permissions: `buildGamePermissions` (`gameService.js:9-21`), `assertCanEditGame` (`:286`), `assertIsOwner` (`:308`), each throwing an `Error` with `statusCode = 403` that `errorHandler.js` turns into the response |
> | DATABASE (PostgreSQL) | SQLite (`backend/prisma/schema.prisma:8-11`) |
>
> The real controller is a good one to memorise because it shows the whole contract in eight lines
> (`backend/src/controllers/gameController.js:12-19`):
>
> ```javascript
> const getMyGames = async (req, res, next) => {
>     try {
>         const games = await gameService.getUserGames(req.user.id);
>         res.json({ success: true, data: games });
>     } catch (error) {
>         next(error);
>     }
> };
> ```
>
> `req.user` was attached by `requireUser` (`middleware/requireUser.js:26`); the service never sees
> `req`; errors flow to the central handler through `next(error)`.
>
> **Exercise (no install needed).** Goal: list every game route and the middleware in front of it.
> **Check:** `grep -n "router\." backend/src/routes/gameRoutes.js` prints 11 lines; 10 of them carry
> `requireUser` or `optionalUser`, and the only one with neither is `GET /public` (line 20). Then explain
> why `GET /:id` uses `optionalUser` rather than `requireUser` (answer: `gameService.getGameById`,
> lines 99-110, lets anonymous visitors read public games from whitelisted owners).

## The Three-Layer Architecture

This is the **most important pattern** in the entire backend. Understanding this will help you understand professional codebases.

```
┌────────────────────────────────────────────────────────────┐
│                    REQUEST FLOW                            │
└────────────────────────────────────────────────────────────┘

CLIENT
  │
  │  HTTP Request: GET /api/games/5
  │
  ↓
┌─────────────────────────────────────────┐
│  LAYER 1: ROUTES (gameRoutes.js)        │
│  ───────────────────────────────────   │
│  Job: "Map URL to function"             │
│  • Receives HTTP requests               │
│  • Matches URL pattern                  │
│  • Calls appropriate controller         │
└─────────────────────────────────────────┘
  │
  ↓
┌─────────────────────────────────────────┐
│  LAYER 2: CONTROLLER (gameController.js)│
│  ───────────────────────────────────   │
│  Job: "Handle HTTP details"             │
│  • Extract data from request            │
│  • Call service for business logic      │
│  • Format and send response             │
│  • Handle errors                        │
└─────────────────────────────────────────┘
  │
  ↓
┌─────────────────────────────────────────┐
│  LAYER 3: SERVICE (gameService.js)      │
│  ───────────────────────────────────   │
│  Job: "Business logic + database"       │
│  • Talk to database via Prisma          │
│  • Apply business rules                 │
│  • Return data (no HTTP)                │
└─────────────────────────────────────────┘
  │
  ↓
DATABASE (SQLite)
```

## Why Three Layers?

**Separation of Concerns** - Each layer has ONE job:

| Layer | Knows About | Doesn't Know About |
|-------|-------------|-------------------|
| **Routes** | URL patterns, HTTP methods | Business logic, database |
| **Controller** | HTTP (req/res), status codes | SQL, business rules |
| **Service** | Database, business logic | HTTP requests/responses |

**Benefits**:
1. **Testing**: Test each layer independently
2. **Reusability**: Services can be called from different controllers
3. **Maintainability**: Bug in routing? Check routes. Bug in logic? Check service.
4. **Team Work**: Different developers can work on different layers

---

# 🗺️ LAYER 1: Routes (gameRoutes.js)

## Complete Code with Line-by-Line Explanation

```javascript
/**
 * Game Routes
 * API endpoints for game CRUD operations
 */

// ═══════════════════════════════════════════════════════════════
// LINES 6-10: Imports
// ═══════════════════════════════════════════════════════════════
const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');
const validate = require('../middleware/validate');
const { gameSchema, categorySchema } = require('../utils/validationSchemas');

/*
 * LINE 6: const express = require('express');
 * - Import Express framework
 * - Need this to create a router
 *
 * LINE 7: const router = express.Router();
 * - Creates a new router object
 * - A router is like a mini-app that handles routes
 * - Think of it as a sub-section of your app
 *
 * WHAT IS A ROUTER?
 * - Instead of putting all routes in app.js, we create separate routers
 * - Each router handles routes for one resource (games, players, etc.)
 * - Makes code organized and modular
 *
 * HOW IT'S USED:
 * In app.js:
 * app.use('/api/games', gameRoutes)  ← Mounts this router
 *
 * In gameRoutes.js (this file):
 * router.get('/', ...)  ← Becomes /api/games/
 * router.get('/:id', ...)  ← Becomes /api/games/:id
 *
 * LINE 8: const gameController = require('../controllers/gameController');
 * - Import the controller that handles game requests
 * - ../ means "go up one directory"
 * - Path: routes/ → ../ → controllers/gameController.js
 *
 * LINE 9: const validate = require('../middleware/validate');
 * - Import validation middleware
 * - Will use this to validate request data before processing
 *
 * LINE 10: const { gameSchema, categorySchema } = ...
 * - Import validation schemas (rules for what valid data looks like)
 * - Destructuring: extract specific exports from the module
 */

// ═══════════════════════════════════════════════════════════════
// LINE 13: GET All Games
// ═══════════════════════════════════════════════════════════════
router.get('/', gameController.getAllGames);

/*
 * WHAT THIS DOES:
 * - Defines a route that responds to GET requests at /api/games/
 * - When this URL is accessed, call gameController.getAllGames
 *
 * BREAKING DOWN THE SYNTAX:
 *
 * router.get('/', callback)
 *   │     │    │      │
 *   │     │    │      └─ Function to call
 *   │     │    └─ URL path (relative to /api/games)
 *   │     └─ HTTP method
 *   └─ Router instance
 *
 * HTTP METHODS:
 * - GET: Read data (should not modify anything)
 * - POST: Create new data
 * - PUT/PATCH: Update existing data
 * - DELETE: Remove data
 *
 * THE PATH:
 * - '/' means the root of this router
 * - Since router is mounted at /api/games, this route handles:
 *   GET /api/games/
 *
 * THE CALLBACK:
 * - gameController.getAllGames
 * - This is a REFERENCE to the function, not calling it
 * - Notice no parentheses: getAllGames not getAllGames()
 * - Express will call this function when the route matches
 *
 * WHAT HAPPENS WHEN CALLED:
 * 1. User visits GET /api/games/
 * 2. Express matches this route
 * 3. Express calls: gameController.getAllGames(req, res, next)
 * 4. Controller does its work
 * 5. Controller sends response
 */

// ═══════════════════════════════════════════════════════════════
// LINE 16: GET One Game by ID
// ═══════════════════════════════════════════════════════════════
router.get('/:id', gameController.getGameById);

/*
 * URL PARAMETER: :id
 * - : prefix makes this a dynamic parameter
 * - Matches any value in that position
 *
 * EXAMPLES:
 * GET /api/games/5   ← Matches, id=5
 * GET /api/games/42  ← Matches, id=42
 * GET /api/games/abc ← Matches, id=abc (string)
 *
 * ACCESSING THE PARAMETER:
 * In the controller:
 * const { id } = req.params
 * // If URL was /api/games/5, then id = '5'
 *
 * IMPORTANT: Parameters are always STRINGS
 * - URL: /api/games/5
 * - req.params.id = '5' (string, not number)
 * - Need to convert: parseInt(req.params.id) → 5 (number)
 *
 * ROUTE ORDER MATTERS:
 * If you had:
 * router.get('/:id', ...)
 * router.get('/latest', ...)
 *
 * Problem: /api/games/latest would match /:id with id='latest'
 *
 * Solution: More specific routes BEFORE dynamic routes:
 * router.get('/latest', ...)  ← Specific
 * router.get('/:id', ...)     ← Generic (catches everything else)
 */

// ═══════════════════════════════════════════════════════════════
// LINE 19: POST Create Game (with Validation)
// ═══════════════════════════════════════════════════════════════
router.post('/', validate(gameSchema), gameController.createGame);

/*
 * MIDDLEWARE CHAIN:
 * - This route has TWO functions, not one!
 * - They run in order: validate → createGame
 *
 * router.post('/', middleware1, middleware2)
 *                      │            │
 *                      │            └─ Final handler (controller)
 *                      └─ Middleware (validation)
 *
 * FLOW:
 * 1. Request arrives: POST /api/games/
 * 2. validate(gameSchema) runs first
 *    ├─ If valid: calls next() → proceed to createGame
 *    └─ If invalid: sends error response → STOP
 * 3. gameController.createGame runs (only if validation passed)
 *
 * WHAT IS validate(gameSchema)?
 * - validate is a function that RETURNS middleware
 * - This is called a "higher-order function" or "middleware factory"
 *
 * HOW IT WORKS:
 *
 * // In middleware/validate.js:
 * function validate(schema) {
 *   return (req, res, next) => {     ← This is the actual middleware
 *     // Validate req.body against schema
 *     if (valid) next()
 *     else res.status(400).json({ error: ... })
 *   }
 * }
 *
 * CONCEPT: Currying / Higher-Order Functions
 *
 * validate(gameSchema) is like:
 * 1. Call validate with gameSchema
 * 2. Returns a new function configured with that schema
 * 3. That returned function is the middleware
 *
 * EXAMPLE:
 * const myValidator = validate(gameSchema)
 * // myValidator is now: (req, res, next) => { ... }
 *
 * router.post('/', myValidator, createGame)
 * // Same as:
 * router.post('/', validate(gameSchema), createGame)
 *
 * WHY VALIDATE HERE?
 * - Catch bad data before it reaches the controller
 * - Reusable: Same validation logic for all routes
 * - Centralized: Validation rules in one place
 * - Security: Prevent malicious data
 */

// ═══════════════════════════════════════════════════════════════
// LINE 22: PUT Update Game
// ═══════════════════════════════════════════════════════════════
router.put('/:id', gameController.updateGame);

/*
 * PUT vs PATCH vs POST:
 *
 * PUT:
 * - Update entire resource
 * - Replaces all fields
 * - Example: Send ALL game properties
 *
 * PATCH (not used here, but common):
 * - Update part of resource
 * - Only send fields you want to change
 * - Example: Just send { title: "New Title" }
 *
 * POST:
 * - Create new resource
 * - Or: Non-standard operations
 *
 * IN THIS APP:
 * - Using PUT for updates
 * - Controller logic actually does partial update (more like PATCH)
 * - Not strictly RESTful, but common in practice
 *
 * URL WITH PARAMETER:
 * PUT /api/games/:id
 * Example: PUT /api/games/5
 * - Updates game with ID 5
 * - New data in req.body
 */

// ═══════════════════════════════════════════════════════════════
// LINE 25: DELETE Game
// ═══════════════════════════════════════════════════════════════
router.delete('/:id', gameController.deleteGame);

/*
 * DELETE REQUESTS:
 * - HTTP method for removing resources
 * - Typically doesn't have a request body
 * - ID in URL parameter
 *
 * TWO TYPES OF DELETE:
 *
 * 1. Hard Delete (permanent):
 *    DELETE FROM games WHERE id = 5
 *    → Record gone forever
 *
 * 2. Soft Delete (this app uses this):
 *    UPDATE games SET isActive = false WHERE id = 5
 *    → Record still in database, just marked inactive
 *
 * WHY SOFT DELETE?
 * - Can be undone
 * - Keeps history
 * - Referenced data doesn't break
 * - Audit trail (who deleted what when)
 *
 * DOWNSIDES:
 * - Database grows larger
 * - Queries need WHERE isActive = true
 *
 * IN PRODUCTION:
 * - Soft delete for user-facing actions
 * - Hard delete only for admin/cleanup tasks
 */

// ═══════════════════════════════════════════════════════════════
// LINE 28: POST Add Category to Game
// ═══════════════════════════════════════════════════════════════
router.post('/:id/categories', validate(categorySchema), gameController.addCategory);

/*
 * NESTED RESOURCE ROUTE:
 * - /api/games/:id/categories
 * - Represents: "Categories belonging to a specific game"
 *
 * RESTful CONVENTION:
 * - Parent resource in URL: /games/:id
 * - Child resource: /categories
 * - Combined: /games/:id/categories
 *
 * EXAMPLES:
 * POST /api/games/5/categories
 * - Add a new category to game #5
 *
 * GET /api/games/5/categories
 * - List all categories for game #5
 * (Not implemented here, but common)
 *
 * ALTERNATIVE DESIGN:
 * Could be: POST /api/categories with gameId in body
 *
 * Compare:
 * POST /api/games/5/categories       ← URL shows relationship
 * POST /api/categories { gameId: 5 } ← Relationship in body
 *
 * WHEN TO USE NESTED ROUTES:
 * ✅ Good: When resource strongly belongs to parent
 * ✅ Good: When you always access it through parent
 * ❌ Bad: When resource can exist independently
 * ❌ Bad: Nesting more than 2 levels deep
 *
 * ACCESSING BOTH PARAMETERS:
 * In controller:
 * const { id } = req.params  // Game ID from URL
 * const categoryData = req.body  // Category data from body
 */

// ═══════════════════════════════════════════════════════════════
// LINE 30: Exporting the Router
// ═══════════════════════════════════════════════════════════════
module.exports = router;

/*
 * WHY EXPORT?
 * - Makes this router available to app.js
 * - app.js will mount it with: app.use('/api/games', router)
 *
 * WHAT IS EXPORTED:
 * - The entire router object with all its routes
 *
 * IN APP.JS:
 * const gameRoutes = require('./routes/gameRoutes')
 * app.use('/api/games', gameRoutes)
 *
 * NOW ALL ROUTES ARE ACCESSIBLE:
 * - GET  /api/games/          → getAllGames
 * - GET  /api/games/:id       → getGameById
 * - POST /api/games/          → createGame
 * - PUT  /api/games/:id       → updateGame
 * - DELETE /api/games/:id     → deleteGame
 * - POST /api/games/:id/categories → addCategory
 */
```

---

# 🎛️ LAYER 2: Controller (gameController.js)

Controllers are the **glue** between HTTP and business logic.

## Complete Code with Line-by-Line Explanation

```javascript
/**
 * Game Controller
 * Handles HTTP requests for game CRUD operations
 */

// ═══════════════════════════════════════════════════════════════
// LINE 6: Import Service
// ═══════════════════════════════════════════════════════════════
const gameService = require('../services/gameService');

/*
 * IMPORT THE SERVICE LAYER:
 * - Controller calls service for business logic
 * - Controller doesn't touch database directly
 * - Controller only handles HTTP concerns
 *
 * DEPENDENCY DIRECTION:
 * Routes → Controller → Service → Database
 *
 * NEVER THE REVERSE:
 * Service should NOT know about HTTP (req, res, status codes)
 */

// ═══════════════════════════════════════════════════════════════
// FUNCTION 1: Get All Games
// ═══════════════════════════════════════════════════════════════
/**
 * Get all games
 * GET /api/games
 */
const getAllGames = async (req, res, next) => {
    try {
        const games = await gameService.getAllGames();
        res.json({ success: true, data: games });
    } catch (error) {
        next(error);
    }
};

/*
 * FUNCTION SIGNATURE:
 * const getAllGames = async (req, res, next) => { ... }
 *   │         │        │      │    │    │
 *   │         │        │      │    │    └─ Next function in chain
 *   │         │        │      │    └─ Response object
 *   │         │        │      └─ Request object
 *   │         │        └─ Makes function async (can use await)
 *   │         └─ Function name
 *   └─ const because we won't reassign
 *
 * THREE PARAMETERS (provided by Express):
 *
 * 1. req (request):
 *    - Information about the incoming request
 *    - Properties:
 *      • req.params - URL parameters (/games/:id)
 *      • req.body - Request body (POST/PUT data)
 *      • req.query - Query string (?limit=10&page=2)
 *      • req.headers - HTTP headers
 *
 * 2. res (response):
 *    - Object to send response back to client
 *    - Methods:
 *      • res.json() - Send JSON response
 *      • res.status() - Set status code
 *      • res.send() - Send any type of response
 *
 * 3. next (next middleware):
 *    - Function to pass control to next middleware
 *    - Call next() to continue
 *    - Call next(error) to skip to error handler
 *
 * ASYNC KEYWORD:
 * - Makes function return a Promise
 * - Allows using await inside
 * - REQUIRED when using await
 *
 * TRY-CATCH BLOCK:
 * try {
 *   // Code that might fail
 * } catch (error) {
 *   // Handle the failure
 * }
 *
 * WHY TRY-CATCH?
 * - Database might be down → error
 * - Network might fail → error
 * - Data might be invalid → error
 * - Catch errors before they crash the server
 *
 * LINE 14: const games = await gameService.getAllGames();
 *
 * - Call the service function
 * - await pauses until service returns
 * - Service talks to database and returns results
 * - Store results in 'games' variable
 *
 * WHY AWAIT?
 * - gameService.getAllGames() returns a Promise
 * - Without await: games would be a Promise (not the actual data)
 * - With await: games is the actual array of games
 *
 * LINE 15: res.json({ success: true, data: games });
 *
 * - Send JSON response to client
 * - Standard response format:
 *   {
 *     success: true,      ← Indicates successful operation
 *     data: [...]         ← The actual data
 *   }
 *
 * WHY THIS FORMAT?
 * - Consistent: All responses look similar
 * - Easy for frontend to check: if (response.success) { ... }
 * - Clear: Data is always in 'data' property
 *
 * DEFAULT STATUS CODE:
 * - res.json() sets status to 200 automatically
 * - 200 = OK (successful request)
 *
 * CATCH BLOCK:
 * catch (error) {
 *   next(error);
 * }
 *
 * - If ANY error occurs in try block, catch runs
 * - next(error) passes error to error handling middleware
 * - Error handler (in app.js) will format and send error response
 *
 * WHY NOT res.json() IN CATCH?
 * - Error handling logic should be centralized
 * - Error handler middleware formats all errors consistently
 * - DRY principle: Don't Repeat Yourself
 */

// ═══════════════════════════════════════════════════════════════
// FUNCTION 2: Get Game By ID
// ═══════════════════════════════════════════════════════════════
/**
 * Get a single game by ID with categories and questions
 * GET /api/games/:id
 */
const getGameById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const game = await gameService.getGameById(parseInt(id));

        if (!game) {
            return res.status(404).json({
                success: false,
                error: 'Game not found'
            });
        }

        res.json({ success: true, data: game });
    } catch (error) {
        next(error);
    }
};

/*
 * LINE 27: const { id } = req.params;
 *
 * - Destructuring URL parameter
 * - URL: /api/games/5
 * - req.params = { id: '5' }
 * - Extracts id from req.params
 *
 * REMEMBER: URL parameters are STRINGS
 * - id = '5' (string)
 * - Not id = 5 (number)
 *
 * LINE 28: const game = await gameService.getGameById(parseInt(id));
 *
 * - parseInt(id) converts string to number
 * - parseInt('5') → 5
 * - parseInt('abc') → NaN (Not a Number)
 * - Database expects number for ID
 *
 * WHY parseInt?
 * - Database ID is integer
 * - Prisma expects number, not string
 * - Without it: Type error
 *
 * SAFER ALTERNATIVE (not used here):
 * const numId = parseInt(id, 10)
 * if (isNaN(numId)) {
 *   return res.status(400).json({ error: 'Invalid ID' })
 * }
 *
 * LINES 30-35: NULL CHECK
 *
 * if (!game) {
 *   return res.status(404).json({ ... });
 * }
 *
 * WHAT DOES !game MEAN?
 * - ! is the NOT operator
 * - !game means "if game is falsy"
 * - Falsy values: null, undefined, false, 0, '', NaN
 * - If game doesn't exist, service returns null
 *
 * STATUS CODE 404:
 * - 404 = Not Found
 * - Standard HTTP code for "resource doesn't exist"
 *
 * OTHER COMMON STATUS CODES:
 * - 200: OK (success)
 * - 201: Created (successful creation)
 * - 400: Bad Request (invalid input)
 * - 401: Unauthorized (not logged in)
 * - 403: Forbidden (logged in but not allowed)
 * - 404: Not Found (doesn't exist)
 * - 500: Internal Server Error (server crashed)
 *
 * RETURN KEYWORD:
 * - return res.status(404).json(...)
 * - Sends response AND exits function
 * - Without return, code continues (would send two responses!)
 *
 * BAD (no return):
 * if (!game) {
 *   res.status(404).json({ error: 'Not found' })
 *   // Code continues...
 * }
 * res.json({ data: game })  // Tries to send second response → ERROR
 *
 * GOOD (with return):
 * if (!game) {
 *   return res.status(404).json({ error: 'Not found' })
 *   // Function exits here
 * }
 * res.json({ data: game })  // Only runs if game exists
 *
 * LINE 37: Success Response
 * - If game exists, send it
 * - Status 200 (default)
 */

// ═══════════════════════════════════════════════════════════════
// FUNCTION 3: Create Game
// ═══════════════════════════════════════════════════════════════
/**
 * Create a new game
 * POST /api/games
 */
const createGame = async (req, res, next) => {
    try {
        const gameData = req.body;
        const game = await gameService.createGame(gameData);
        res.status(201).json({ success: true, data: game });
    } catch (error) {
        next(error);
    }
};

/*
 * LINE 49: const gameData = req.body;
 *
 * - req.body contains the POST request body
 * - Parsed by express.json() middleware
 * - Example:
 *   Client sends: { "title": "My Game", "description": "Fun!" }
 *   req.body = { title: "My Game", description: "Fun!" }
 *
 * WHY req.body WORKS:
 * - In app.js: app.use(express.json())
 * - This middleware parses JSON and populates req.body
 * - Without it, req.body would be undefined
 *
 * LINE 50: const game = await gameService.createGame(gameData);
 * - Pass entire body to service
 * - Service handles validation and database insertion
 * - Returns the created game with ID
 *
 * LINE 51: res.status(201).json({ success: true, data: game });
 *
 * STATUS CODE 201:
 * - 201 = Created
 * - Specifically for successful resource creation
 * - More semantic than 200
 *
 * CHAINING METHODS:
 * res.status(201).json({ ... })
 *  │      │         │
 *  │      │         └─ Send JSON response
 *  │      └─ Set status code (returns res for chaining)
 *  └─ Response object
 *
 * EQUIVALENT TO:
 * res.status(201)
 * res.json({ success: true, data: game })
 *
 * PATTERN:
 * - Most methods return 'res' object
 * - Allows chaining: res.status().json().set()...
 */

// ═══════════════════════════════════════════════════════════════
// FUNCTION 4: Update Game
// ═══════════════════════════════════════════════════════════════
/**
 * Update an existing game
 * PUT /api/games/:id
 */
const updateGame = async (req, res, next) => {
    try {
        const { id } = req.params;
        const gameData = req.body;
        const game = await gameService.updateGame(parseInt(id), gameData);
        res.json({ success: true, data: game });
    } catch (error) {
        next(error);
    }
};

/*
 * COMBINES CONCEPTS FROM GET AND CREATE:
 *
 * From getGameById:
 * - const { id } = req.params  ← Get ID from URL
 * - parseInt(id)               ← Convert to number
 *
 * From createGame:
 * - const gameData = req.body  ← Get update data from body
 *
 * SERVICE CALL:
 * gameService.updateGame(parseInt(id), gameData)
 *                           │              │
 *                           │              └─ New values
 *                           └─ Which game to update
 *
 * TYPICAL UPDATE REQUEST:
 * PUT /api/games/5
 * Body: { "title": "Updated Title" }
 *
 * Result:
 * - Updates game #5
 * - Only changes title
 * - Other fields remain unchanged (partial update)
 */

// ═══════════════════════════════════════════════════════════════
// FUNCTION 5: Delete Game
// ═══════════════════════════════════════════════════════════════
/**
 * Delete a game
 * DELETE /api/games/:id
 */
const deleteGame = async (req, res, next) => {
    try {
        const { id } = req.params;
        await gameService.deleteGame(parseInt(id));
        res.json({ success: true, message: 'Game deleted successfully' });
    } catch (error) {
        next(error);
    }
};

/*
 * LINE 79: await gameService.deleteGame(parseInt(id));
 *
 * - Notice: No variable assignment
 * - We don't need the return value
 * - Still use await to ensure it completes
 *
 * WHY AWAIT WITHOUT ASSIGNMENT?
 * - We care that it finishes
 * - But don't need the result
 *
 * LINE 80: Different Response Format
 *
 * res.json({ success: true, message: '...' });
 *                              │
 *                              └─ 'message' instead of 'data'
 *
 * WHY NO DATA?
 * - Deletion doesn't return much
 * - Just confirm it succeeded
 * - Message is more appropriate than empty data
 *
 * ALTERNATIVE PATTERNS:
 * 1. Return deleted object: { data: deletedGame }
 * 2. Return nothing: res.status(204).send() (204 = No Content)
 * 3. Return message: { message: 'Deleted' } (what we do)
 *
 * STATUS 204 vs 200:
 * - 204: No content in response (browser won't try to parse)
 * - 200: Response has content (what we use)
 */

// ═══════════════════════════════════════════════════════════════
// FUNCTION 6: Add Category
// ═══════════════════════════════════════════════════════════════
/**
 * Add a category to a game
 * POST /api/games/:id/categories
 */
const addCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const categoryData = req.body;
        const category = await gameService.addCategory(parseInt(id), categoryData);
        res.status(201).json({ success: true, data: category });
    } catch (error) {
        next(error);
    }
};

/*
 * NESTED RESOURCE PATTERN:
 * - Similar to updateGame (takes ID from params and data from body)
 * - But creates a new related resource
 *
 * EXAMPLE REQUEST:
 * POST /api/games/5/categories
 * Body: { "name": "History" }
 *
 * Result:
 * - Creates new category in database
 * - Linked to game #5
 * - Returns created category
 *
 * STATUS 201:
 * - Creation operation, so 201 is appropriate
 */

// ═══════════════════════════════════════════════════════════════
// EXPORT ALL FUNCTIONS
// ═══════════════════════════════════════════════════════════════
module.exports = {
    getAllGames,
    getGameById,
    createGame,
    updateGame,
    deleteGame,
    addCategory,
};

/*
 * EXPORTING MULTIPLE FUNCTIONS:
 *
 * Object Shorthand Syntax:
 * { getAllGames, getGameById, ... }
 *
 * Equivalent to:
 * {
 *   getAllGames: getAllGames,
 *   getGameById: getGameById,
 *   ...
 * }
 *
 * WHY EXPORT AS OBJECT?
 * - Routes can import specific functions
 *
 * In gameRoutes.js:
 * const gameController = require('../controllers/gameController')
 * router.get('/', gameController.getAllGames)
 *                      │             │
 *                      │             └─ Property name
 *                      └─ The exported object
 *
 * COULD ALSO DESTRUCTURE:
 * const { getAllGames, getGameById } = require('../controllers/gameController')
 * router.get('/', getAllGames)
 */
```

---

# 💼 LAYER 3: Service (gameService.js)

Services contain **business logic** and **database operations**.

## Complete Code with Advanced Explanation

```javascript
/**
 * Game Service
 * Business logic for game CRUD operations
 */

// ═══════════════════════════════════════════════════════════════
// LINE 6: Import Prisma Client
// ═══════════════════════════════════════════════════════════════
const prisma = require('../config/database');

/*
 * IMPORT THE SINGLETON PRISMA INSTANCE:
 * - Created once in database.js
 * - Shared across all services
 * - Connected to PostgreSQL database
 *
 * NOW WE CAN:
 * - prisma.game.findMany()
 * - prisma.category.create()
 * - etc.
 */

// ═══════════════════════════════════════════════════════════════
// FUNCTION 1: Get All Games
// ═══════════════════════════════════════════════════════════════
/**
 * Get all games (basic info only)
 */
const getAllGames = async () => {
    return prisma.game.findMany({
        where: { isActive: true },
        orderBy: { createdAt: 'desc' },
        include: {
            _count: {
                select: { categories: true },
            },
        },
    });
};

/*
 * FUNCTION SIGNATURE:
 * const getAllGames = async () => { ... }
 *
 * - NO PARAMETERS (unlike controller which has req, res, next)
 * - Service doesn't know about HTTP
 * - Just returns data
 *
 * LINE 12-20: return prisma.game.findMany({ ... });
 *
 * WHAT IS findMany?
 * - Prisma method to find multiple records
 * - Like SQL: SELECT * FROM games
 * - Returns an array of games
 *
 * CONFIGURATION OBJECT:
 * Three properties: where, orderBy, include
 *
 * ───────────────────────────────────────────────────────────────
 * PROPERTY 1: where (filtering)
 * ───────────────────────────────────────────────────────────────
 *
 * where: { isActive: true }
 *
 * - Only get games where isActive = true
 * - Filters out soft-deleted games
 * - SQL equivalent: WHERE isActive = true
 *
 * OTHER EXAMPLES:
 * where: { title: "History Game" }
 * where: { id: 5 }
 * where: { createdAt: { gt: new Date('2024-01-01') } }
 *                        │
 *                        └─ gt = greater than
 *
 * ───────────────────────────────────────────────────────────────
 * PROPERTY 2: orderBy (sorting)
 * ───────────────────────────────────────────────────────────────
 *
 * orderBy: { createdAt: 'desc' }
 *
 * - Sort by creation date
 * - 'desc' = descending (newest first)
 * - 'asc' = ascending (oldest first)
 * - SQL equivalent: ORDER BY createdAt DESC
 *
 * WHY NEWEST FIRST?
 * - User likely wants to see recent games
 * - Common pattern for list views
 *
 * OTHER EXAMPLES:
 * orderBy: { title: 'asc' }  // Alphabetical
 * orderBy: { score: 'desc' }  // Highest score first
 * orderBy: [{ score: 'desc' }, { name: 'asc' }]  // Multiple sorts
 *
 * ───────────────────────────────────────────────────────────────
 * PROPERTY 3: include (eager loading relations)
 * ───────────────────────────────────────────────────────────────
 *
 * include: {
 *   _count: {
 *     select: { categories: true },
 *   },
 * }
 *
 * WHAT DOES THIS DO?
 * - Includes count of related categories
 * - WITHOUT actually loading all category data
 * - Efficient: Just counts, doesn't fetch full records
 *
 * RESULT EXAMPLE:
 * {
 *   id: 1,
 *   title: "History Game",
 *   _count: {
 *     categories: 6  ← Number of categories
 *   }
 * }
 *
 * _count PROPERTY:
 * - Special Prisma feature
 * - Prefix _ indicates it's metadata, not a real field
 * - Like: "How many related items exist?"
 *
 * WHY COUNT INSTEAD OF FULL DATA?
 * - List view only needs to show: "This game has 6 categories"
 * - Don't need all category names, questions, etc.
 * - Faster query
 * - Less data transferred
 *
 * ALTERNATIVE (loading full categories):
 * include: {
 *   categories: true  ← Loads ALL category data
 * }
 *
 * Result would be:
 * {
 *   id: 1,
 *   title: "History Game",
 *   categories: [
 *     { id: 1, name: "Ancient Rome", ... },
 *     { id: 2, name: "World Wars", ... },
 *     ...
 *   ]
 * }
 *
 * N+1 QUERY PROBLEM:
 * Without include, you'd need:
 * 1. SELECT * FROM games  ← 1 query
 * 2. For each game: SELECT COUNT(*) FROM categories WHERE gameId = ?  ← N queries
 *
 * With include:
 * 1. SELECT games.*, COUNT(categories) FROM games LEFT JOIN categories  ← 1 query
 *
 * MUCH MORE EFFICIENT!
 */

// ═══════════════════════════════════════════════════════════════
// FUNCTION 2: Get Game By ID (with nested relations)
// ═══════════════════════════════════════════════════════════════
/**
 * Get a game by ID with all categories and questions
 */
const getGameById = async (id) => {
    return prisma.game.findUnique({
        where: { id },
        include: {
            categories: {
                orderBy: { displayOrder: 'asc' },
                include: {
                    questions: {
                        orderBy: { pointValue: 'asc' },
                    },
                },
            },
        },
    });
};

/*
 * FUNCTION PARAMETER:
 * const getGameById = async (id) => { ... }
 *                             │
 *                             └─ Takes game ID as parameter
 *
 * - Service doesn't parse req.params
 * - Controller does that and passes clean number
 *
 * LINE 27-39: Complex Nested Include
 *
 * findUnique vs findMany:
 * - findUnique: Returns ONE record (or null)
 * - findMany: Returns ARRAY of records
 * - Use findUnique when looking up by unique field (like ID)
 *
 * where: { id }
 * - Shorthand for: where: { id: id }
 * - ES6 property shorthand
 *
 * ───────────────────────────────────────────────────────────────
 * NESTED INCLUDE (Loading Related Data)
 * ───────────────────────────────────────────────────────────────
 *
 * include: {
 *   categories: {
 *     orderBy: { displayOrder: 'asc' },
 *     include: {
 *       questions: {
 *         orderBy: { pointValue: 'asc' },
 *       },
 *     },
 *   },
 * }
 *
 * LEVEL 1: Include categories
 * - Load all categories for this game
 * - Sort by displayOrder (column 1, 2, 3, etc.)
 *
 * LEVEL 2: For each category, include questions
 * - Load all questions for each category
 * - Sort by pointValue (100, 200, 300, 400, 500)
 *
 * RESULT STRUCTURE:
 * {
 *   id: 5,
 *   title: "History Game",
 *   categories: [
 *     {
 *       id: 10,
 *       name: "Ancient Rome",
 *       displayOrder: 1,
 *       questions: [
 *         { id: 50, clueText: "...", pointValue: 100 },
 *         { id: 51, clueText: "...", pointValue: 200 },
 *         ...
 *       ]
 *     },
 *     {
 *       id: 11,
 *       name: "World Wars",
 *       displayOrder: 2,
 *       questions: [ ... ]
 *     },
 *     ...
 *   ]
 * }
 *
 * WHY THIS STRUCTURE?
 * - Perfect for game board display
 * - Frontend can loop through categories (columns)
 * - Then loop through questions (rows)
 *
 * SQL EQUIVALENT (roughly):
 * SELECT
 *   games.*,
 *   categories.*,
 *   questions.*
 * FROM games
 * LEFT JOIN categories ON categories.gameId = games.id
 * LEFT JOIN questions ON questions.categoryId = categories.id
 * WHERE games.id = 5
 * ORDER BY categories.displayOrder, questions.pointValue
 *
 * PRISMA DOES THIS IN ONE QUERY:
 * - Efficient
 * - Type-safe
 * - Easy to read
 */

// ═══════════════════════════════════════════════════════════════
// FUNCTION 3: Create Game (with nested creation)
// ═══════════════════════════════════════════════════════════════
/**
 * Create a new game
 */
const createGame = async (data) => {
    const { title, description, categories } = data;

    return prisma.game.create({
        data: {
            title,
            description,
            categories: categories ? {
                create: categories.map((cat, index) => ({
                    name: cat.name,
                    displayOrder: index + 1,
                    questions: cat.questions ? {
                        create: cat.questions.map((q) => ({
                            clueText: q.clueText,
                            answer: q.answer,
                            pointValue: q.pointValue,
                            isDailyDouble: q.isDailyDouble || false,
                        })),
                    } : undefined,
                })),
            } : undefined,
        },
        include: {
            categories: {
                include: { questions: true },
            },
        },
    });
};

/*
 * LINE 46: const { title, description, categories } = data;
 *
 * - Destructuring input parameter
 * - Extracts specific properties from data object
 *
 * INPUT EXAMPLE:
 * {
 *   title: "My Game",
 *   description: "Fun trivia",
 *   categories: [
 *     {
 *       name: "History",
 *       questions: [
 *         { clueText: "...", answer: "...", pointValue: 100 },
 *         ...
 *       ]
 *     },
 *     ...
 *   ]
 * }
 *
 * ═══════════════════════════════════════════════════════════════
 * NESTED CREATE (Advanced Prisma Feature)
 * ═══════════════════════════════════════════════════════════════
 *
 * categories: categories ? {
 *   create: categories.map((cat, index) => ({ ... }))
 * } : undefined
 *
 * TERNARY OPERATOR:
 * categories ? ... : undefined
 *  │            │        │
 *  │            │        └─ If categories doesn't exist
 *  │            └─ If categories exists
 *  └─ Condition
 *
 * WHY?
 * - categories might not be provided
 * - If not provided, don't try to create them
 *
 * THE .map() METHOD:
 *
 * categories.map((cat, index) => ({ ... }))
 *              │      │           │
 *              │      │           └─ Return new object for each category
 *              │      └─ Index (0, 1, 2, ...)
 *              └─ Each category in the array
 *
 * WHAT IS map()?
 * - Array method that transforms each element
 * - Returns NEW array with transformed elements
 *
 * EXAMPLE:
 * const numbers = [1, 2, 3]
 * const doubled = numbers.map(n => n * 2)
 * // doubled = [2, 4, 6]
 *
 * IN OUR CODE:
 * categories.map((cat, index) => ({
 *   name: cat.name,
 *   displayOrder: index + 1,
 *   ...
 * }))
 *
 * Transforms:
 * [
 *   { name: "History", ... },
 *   { name: "Science", ... },
 *   { name: "Math", ... },
 * ]
 *
 * Into:
 * [
 *   { name: "History", displayOrder: 1, ... },
 *   { name: "Science", displayOrder: 2, ... },
 *   { name: "Math", displayOrder: 3, ... },
 * ]
 *
 * WHY index + 1?
 * - Arrays are 0-indexed: [0, 1, 2, ...]
 * - displayOrder should start at 1: [1, 2, 3, ...]
 * - index + 1 converts: 0→1, 1→2, 2→3
 *
 * ───────────────────────────────────────────────────────────────
 * DOUBLY NESTED CREATE
 * ───────────────────────────────────────────────────────────────
 *
 * questions: cat.questions ? {
 *   create: cat.questions.map((q) => ({
 *     clueText: q.clueText,
 *     answer: q.answer,
 *     pointValue: q.pointValue,
 *     isDailyDouble: q.isDailyDouble || false,
 *   })),
 * } : undefined
 *
 * SAME PATTERN, ONE LEVEL DEEPER:
 * - For each category, might have questions
 * - If questions exist, create them too
 * - All in ONE database transaction
 *
 * TRANSACTION:
 * - All-or-nothing operation
 * - Either EVERYTHING succeeds or NOTHING happens
 * - Example:
 *   • Create game: ✓
 *   • Create category 1: ✓
 *   • Create category 2: ✗ ERROR
 *   → Rollback everything, game not created
 *
 * WHY TRANSACTIONS?
 * - Data consistency
 * - Don't end up with game that has only 1 of 6 categories
 * - Database stays valid
 *
 * THE || OPERATOR (Default Value):
 *
 * isDailyDouble: q.isDailyDouble || false
 *                      │               │
 *                      │               └─ Default if undefined
 *                      └─ Might be undefined
 *
 * EXAMPLES:
 * true || false   → true
 * false || false  → false
 * undefined || false → false
 * null || false   → false
 *
 * USE CASE:
 * - If question doesn't specify isDailyDouble, default to false
 * - Prevents undefined in database
 *
 * ───────────────────────────────────────────────────────────────
 * INCLUDE IN CREATE
 * ───────────────────────────────────────────────────────────────
 *
 * include: {
 *   categories: {
 *     include: { questions: true },
 *   },
 * }
 *
 * WHY INCLUDE IN CREATE?
 * - Create returns the created object
 * - By default, only includes the top level (game)
 * - include makes it return categories and questions too
 * - One query creates everything, one return has everything
 *
 * WITHOUT INCLUDE:
 * Would return: { id: 1, title: "My Game", ... }
 *
 * WITH INCLUDE:
 * Returns: { id: 1, title: "My Game", categories: [...] }
 */

// ═══════════════════════════════════════════════════════════════
// FUNCTION 4: Update Game (Conditional Updates)
// ═══════════════════════════════════════════════════════════════
/**
 * Update a game
 */
const updateGame = async (id, data) => {
    const { title, description, isActive } = data;

    return prisma.game.update({
        where: { id },
        data: {
            ...(title !== undefined && { title }),
            ...(description !== undefined && { description }),
            ...(isActive !== undefined && { isActive }),
        },
    });
};

/*
 * LINE 79: const { title, description, isActive } = data;
 * - Extract possible update fields
 * - Some might be undefined
 *
 * CHALLENGE:
 * - User might only want to update title, not description
 * - Can't just pass entire data object (might have extra fields)
 * - Need to include only defined fields
 *
 * ═══════════════════════════════════════════════════════════════
 * CONDITIONAL SPREAD SYNTAX (Advanced!)
 * ═══════════════════════════════════════════════════════════════
 *
 * data: {
 *   ...(title !== undefined && { title }),
 *   ...(description !== undefined && { description }),
 *   ...(isActive !== undefined && { isActive }),
 * }
 *
 * BREAKING IT DOWN:
 *
 * 1. title !== undefined
 *    - Checks if title was provided
 *    - !== means "not equal to" (strict)
 *
 * 2. && (AND operator with expression)
 *    - If left side is true, return right side
 *    - If left side is false, return left side
 *
 * 3. { title }
 *    - Object with title property
 *    - Shorthand for: { title: title }
 *
 * 4. ...
 *    - Spread operator
 *    - Spreads object properties into parent
 *
 * EXAMPLE WALKTHROUGH:
 *
 * Scenario 1: title is provided
 * title = "New Title"
 * title !== undefined → true
 * true && { title } → { title: "New Title" }
 * ...{ title: "New Title" } → title: "New Title"
 *
 * Scenario 2: title is NOT provided
 * title = undefined
 * title !== undefined → false
 * false && { title } → false
 * ...false → (nothing, ignored)
 *
 * COMPLETE EXAMPLE:
 *
 * Input data: { title: "New Title" }
 * (description and isActive are undefined)
 *
 * Evaluation:
 * {
 *   ...(true && { title: "New Title" }),  → title: "New Title"
 *   ...(false && { description }),        → (nothing)
 *   ...(false && { isActive }),           → (nothing)
 * }
 *
 * Result:
 * {
 *   title: "New Title"
 * }
 *
 * ONLY TITLE GETS UPDATED!
 *
 * WHY THIS PATTERN?
 * - Partial updates (update only what's provided)
 * - Don't overwrite fields with undefined
 * - Flexible API (can update any combination of fields)
 *
 * ALTERNATIVE (less elegant):
 * const updateData = {}
 * if (title !== undefined) updateData.title = title
 * if (description !== undefined) updateData.description = description
 * if (isActive !== undefined) updateData.isActive = isActive
 * return prisma.game.update({ where: { id }, data: updateData })
 *
 * The spread syntax is more concise!
 */

// ═══════════════════════════════════════════════════════════════
// FUNCTION 5: Delete Game (Soft Delete)
// ═══════════════════════════════════════════════════════════════
/**
 * Delete a game (soft delete by setting isActive to false)
 */
const deleteGame = async (id) => {
    return prisma.game.update({
        where: { id },
        data: { isActive: false },
    });
};

/*
 * SOFT DELETE IMPLEMENTATION:
 *
 * - Uses UPDATE, not DELETE
 * - Sets isActive = false
 * - Record stays in database
 *
 * getAllGames filters by isActive:
 * where: { isActive: true }
 * - So deleted games won't appear in lists
 *
 * COULD RETRIEVE LATER:
 * const deletedGames = await prisma.game.findMany({
 *   where: { isActive: false }
 * })
 *
 * HARD DELETE (not used here):
 * return prisma.game.delete({
 *   where: { id }
 * })
 * - Permanently removes from database
 * - Can't be undone
 */

// ═══════════════════════════════════════════════════════════════
// FUNCTION 6: Add Category (with Auto-Ordering)
// ═══════════════════════════════════════════════════════════════
/**
 * Add a category to a game
 */
const addCategory = async (gameId, categoryData) => {
    const { name, displayOrder } = categoryData;

    // Get the next display order if not provided
    let order = displayOrder;
    if (order === undefined) {
        const lastCategory = await prisma.category.findFirst({
            where: { gameId },
            orderBy: { displayOrder: 'desc' },
        });
        order = (lastCategory?.displayOrder || 0) + 1;
    }

    return prisma.category.create({
        data: {
            gameId,
            name,
            displayOrder: order,
        },
    });
};

/*
 * AUTO-INCREMENT DISPLAY ORDER:
 *
 * PROBLEM:
 * - User adds categories one by one
 * - Need them in correct order: 1, 2, 3, 4, 5, 6
 * - User shouldn't have to specify order each time
 *
 * SOLUTION:
 * - Find the last category for this game
 * - Use its displayOrder + 1
 *
 * LINE 110-114: Finding Last Category
 *
 * const lastCategory = await prisma.category.findFirst({
 *   where: { gameId },
 *   orderBy: { displayOrder: 'desc' },
 * });
 *
 * findFirst:
 * - Like findMany, but returns only ONE result
 * - Returns first match (or null if none)
 *
 * orderBy: { displayOrder: 'desc' }:
 * - Sort descending (highest first)
 * - So "first" = highest displayOrder = last category
 *
 * LINE 114: Optional Chaining + Default Value
 *
 * order = (lastCategory?.displayOrder || 0) + 1
 *              │            │            │     │
 *              │            │            │     └─ Add 1
 *              │            │            └─ Default if null
 *              │            └─ Property
 *              └─ Optional chaining
 *
 * OPTIONAL CHAINING (?.):
 * - lastCategory?.displayOrder
 * - If lastCategory is null, return undefined (don't crash)
 * - If lastCategory exists, return lastCategory.displayOrder
 *
 * WITHOUT ?. (would crash):
 * lastCategory.displayOrder  ← Error if lastCategory is null
 *
 * WITH ?. (safe):
 * lastCategory?.displayOrder  ← undefined if lastCategory is null
 *
 * EXAMPLES:
 *
 * Scenario 1: First category
 * - lastCategory = null
 * - lastCategory?.displayOrder = undefined
 * - undefined || 0 = 0
 * - 0 + 1 = 1
 * - First category gets displayOrder 1 ✓
 *
 * Scenario 2: Adding to existing game (has 3 categories)
 * - lastCategory = { ..., displayOrder: 3 }
 * - lastCategory?.displayOrder = 3
 * - 3 || 0 = 3
 * - 3 + 1 = 4
 * - New category gets displayOrder 4 ✓
 *
 * PARENTHESES IMPORTANCE:
 * (lastCategory?.displayOrder || 0) + 1
 *  │                                │  │
 *  │                                │  └─ Then add 1
 *  └────────────────────────────────┘  Evaluate this first
 *
 * Without parentheses:
 * lastCategory?.displayOrder || 0 + 1
 * - Would evaluate as: displayOrder || (0 + 1)
 * - Wrong! 0 + 1 happens first
 */

// ═══════════════════════════════════════════════════════════════
// EXPORT ALL FUNCTIONS
// ═══════════════════════════════════════════════════════════════
module.exports = {
    getAllGames,
    getGameById,
    createGame,
    updateGame,
    deleteGame,
    addCategory,
};

/*
 * SAME EXPORT PATTERN AS CONTROLLER:
 * - Object containing all functions
 * - Imported by controller
 * - Controller calls these functions
 */
```

---

## Complete Request Flow Example

Let's trace **creating a game** through all three layers:

```
┌────────────────────────────────────────────────────────────────┐
│  USER ACTION: Create a new game                                │
└────────────────────────────────────────────────────────────────┘

1. FRONTEND SENDS REQUEST
   ═══════════════════════
   POST /api/games
   Body: {
     "title": "My Game",
     "description": "Fun trivia",
     "categories": [...]
   }

2. EXPRESS RECEIVES
   ════════════════
   app.js middleware runs:
   - CORS: ✓ Origin allowed
   - JSON parser: ✓ Body parsed
   - Logging: ✓ Logged to console

3. ROUTE MATCHING (gameRoutes.js)
   ══════════════════════════════
   router.post('/', validate(gameSchema), gameController.createGame)
         │          │                      │
         │          │                      └─ Final handler
         │          └─ Validation middleware
         └─ Matches POST /api/games/

4. VALIDATION MIDDLEWARE
   ═════════════════════
   validate(gameSchema) checks:
   - Is title a string? ✓
   - Is title present? ✓
   - Are categories an array? ✓
   - Valid? → Call next()

5. CONTROLLER (gameController.js)
   ═══════════════════════════════
   const createGame = async (req, res, next) => {
     const gameData = req.body
                └─ { title: "My Game", ... }

     const game = await gameService.createGame(gameData)
                         └─ Call service

     res.status(201).json({ success: true, data: game })
         └─ Send response
   }

6. SERVICE (gameService.js)
   ════════════════════════
   const createGame = async (data) => {
     return prisma.game.create({
       data: {
         title: data.title,
         categories: {
           create: data.categories.map(...)
         }
       }
     })
   }

7. PRISMA → DATABASE
   ══════════════════
   BEGIN TRANSACTION
     INSERT INTO games (title, description) VALUES (...)
     INSERT INTO categories (gameId, name, ...) VALUES (...)
     INSERT INTO categories (gameId, name, ...) VALUES (...)
     ...
     INSERT INTO questions (categoryId, ...) VALUES (...)
     ...
   COMMIT TRANSACTION

8. DATA FLOWS BACK
   ═══════════════
   Database → Prisma → Service → Controller → Express → Frontend

9. FRONTEND RECEIVES
   ═════════════════
   Status: 201 Created
   Body: {
     "success": true,
     "data": {
       "id": 42,
       "title": "My Game",
       "categories": [...]
     }
   }
```

---

## Key Takeaways

### Routes Layer
- Maps URLs to functions
- Handles HTTP methods (GET, POST, PUT, DELETE)
- Can have middleware chain
- No business logic

### Controller Layer
- Extracts data from requests (req.params, req.body)
- Calls services
- Formats responses
- Handles HTTP status codes
- Error handling (try-catch)

### Service Layer
- No knowledge of HTTP
- Business logic
- Database operations
- Reusable across different controllers
- Returns plain data

### Benefits of This Architecture
1. **Testability**: Test each layer in isolation
2. **Reusability**: Services can be called from anywhere
3. **Maintainability**: Clear separation of responsibilities
4. **Scalability**: Easy to add new features

---

## What to Study Next

Now that you understand the three-layer pattern:

1. Study the **middleware** files (validate.js, errorHandler.js)
2. Study **sessionService.js** (more complex business logic)
3. Study **frontend API calls** (how frontend consumes this API)
4. Study **Prisma schema** (how database is defined)

You now understand the CORE pattern of professional backends! 🎉
