# 🔍 Quick Reference Guide

When you're learning and need to find something fast, use this reference!

---

## 🎯 "I want to understand..."

### How the server starts
→ Read: [backend/src/app.js](backend/src/app.js)
→ Teaching notes: `TEACHING_NOTES_app.js.md`

### How database connections work
→ Read: [backend/src/config/database.js](backend/src/config/database.js)
→ Teaching notes: `TEACHING_NOTES_database.js.md`

### How URLs map to code
→ Read: [backend/src/routes/gameRoutes.js](backend/src/routes/gameRoutes.js)
→ Teaching notes: `TEACHING_NOTES_routes-controllers-services.md` (Routes section)

### How HTTP requests are handled
→ Read: [backend/src/controllers/gameController.js](backend/src/controllers/gameController.js)
→ Teaching notes: `TEACHING_NOTES_routes-controllers-services.md` (Controllers section)

### How database queries work
→ Read: [backend/src/services/gameService.js](backend/src/services/gameService.js)
→ Teaching notes: `TEACHING_NOTES_routes-controllers-services.md` (Services section)

### The complete request flow
→ Read: `TEACHING_NOTES_routes-controllers-services.md` (Complete Request Flow Example)

---

## 📂 "Where is the code that..."

### Defines what a "game" looks like in the database
→ [backend/prisma/schema.prisma](backend/prisma/schema.prisma) - Look for `model Game`

### Handles creating a new game
- **Route**: `backend/src/routes/gameRoutes.js:19`
- **Controller**: `backend/src/controllers/gameController.js:47`
- **Service**: `backend/src/services/gameService.js:45`

### Gets all games from the database
- **Route**: `backend/src/routes/gameRoutes.js:13`
- **Controller**: `backend/src/controllers/gameController.js:12`
- **Service**: `backend/src/services/gameService.js:11`

### Validates incoming data
- **Middleware**: `backend/src/middleware/validate.js`
- **Schemas**: `backend/src/utils/validationSchemas.js`

### Handles errors
- **Error handler**: `backend/src/middleware/errorHandler.js`
- **404 handler**: `backend/src/middleware/notFoundHandler.js`

---

## 🔑 Key File Purposes

### Backend

```
backend/
├── src/
│   ├── app.js                    → Entry point, wires everything together
│   │
│   ├── config/
│   │   └── database.js           → Prisma client setup
│   │
│   ├── routes/                   → URL mappings (which URL calls which function)
│   │   ├── gameRoutes.js         → /api/games/* routes
│   │   ├── sessionRoutes.js      → /api/sessions/* routes
│   │   └── ...                   → Other resource routes
│   │
│   ├── controllers/              → HTTP request handlers (extract data, call service, send response)
│   │   ├── gameController.js     → Handles game requests
│   │   ├── sessionController.js  → Handles session requests
│   │   └── ...                   → Other controllers
│   │
│   ├── services/                 → Business logic + database operations
│   │   ├── gameService.js        → Game business logic
│   │   ├── sessionService.js     → Session business logic (complex!)
│   │   └── ...                   → Other services
│   │
│   ├── middleware/               → Functions that run before/after route handlers
│   │   ├── validate.js           → Validates request data
│   │   ├── errorHandler.js       → Catches and formats errors
│   │   └── notFoundHandler.js    → Handles 404 Not Found
│   │
│   └── utils/
│       └── validationSchemas.js  → Joi schemas for validation
│
└── prisma/
    ├── schema.prisma             → Database structure definition
    └── seed.js                   → Sample data for testing
```

---

## 🧩 Common Patterns You'll See

### Pattern 1: Try-Catch with Next

```javascript
const myFunction = async (req, res, next) => {
  try {
    // Do something that might fail
    const data = await someAsyncOperation()
    res.json({ success: true, data })
  } catch (error) {
    next(error)  // Pass to error handler
  }
}
```

**Where you'll see it**: Every controller function
**Why**: Centralized error handling

---

### Pattern 2: Destructuring Parameters

```javascript
// Instead of:
const id = req.params.id
const title = req.body.title

// You'll see:
const { id } = req.params
const { title, description } = req.body
```

**Where you'll see it**: All controllers
**Why**: Cleaner, more concise code

---

### Pattern 3: Prisma Queries with Include

```javascript
await prisma.game.findUnique({
  where: { id: 5 },
  include: {
    categories: {
      include: {
        questions: true
      }
    }
  }
})
```

**Where you'll see it**: Services
**Why**: Load related data in one query (efficient)

---

### Pattern 4: Conditional Spread for Updates

```javascript
data: {
  ...(title !== undefined && { title }),
  ...(description !== undefined && { description })
}
```

**Where you'll see it**: `gameService.updateGame`, `sessionService.updateSession`
**Why**: Only update fields that were provided

---

### Pattern 5: Array.map for Transformations

```javascript
categories.map((cat, index) => ({
  name: cat.name,
  displayOrder: index + 1
}))
```

**Where you'll see it**: `gameService.createGame`, anywhere creating multiple related items
**Why**: Transform array of input into array of database objects

---

### Pattern 6: Optional Chaining for Safe Access

```javascript
const order = (lastCategory?.displayOrder || 0) + 1
```

**Where you'll see it**: `gameService.addCategory`, anywhere accessing nested properties
**Why**: Prevents crashes when property might not exist

---

## 🎨 Code Style Conventions

### Naming
- **Variables/Functions**: camelCase (`getAllGames`, `gameData`)
- **Constants**: UPPER_SNAKE_CASE (`PORT`, `DATABASE_URL`)
- **Files**: camelCase (`gameController.js`, `validationSchemas.js`)
- **Database tables**: snake_case (`game_sessions`, `answer_attempts`)

### File Organization
- One primary concept per file
- Related functionality grouped together
- Exports at the bottom of file

### Function Organization
- Services: No knowledge of HTTP (no req, res)
- Controllers: No business logic (just call services)
- Routes: Just wire things together (no logic)

---

## 🛠️ Common Tools & Their Purposes

| Tool | Purpose | Where Used |
|------|---------|------------|
| **Express** | Web framework for Node.js | `app.js`, routes |
| **Prisma** | Database ORM | All services |
| **Joi** | Data validation | `validationSchemas.js` |
| **CORS** | Allow cross-origin requests | `app.js` |
| **Morgan** | HTTP request logging | `app.js` |
| **dotenv** | Environment variables | `app.js` |

---

## 📊 Data Flow Cheat Sheet

### GET Request (Read Data)
```
URL: GET /api/games/5
  ↓
Route matches: router.get('/:id', ...)
  ↓
Controller: getGameById(req, res, next)
  - Extracts id from req.params
  - Calls service
  ↓
Service: getGameById(id)
  - Queries database via Prisma
  - Returns data
  ↓
Controller: res.json({ data: game })
  ↓
Client receives JSON response
```

### POST Request (Create Data)
```
URL: POST /api/games
Body: { title: "...", ... }
  ↓
Middleware: validate(gameSchema)
  - Checks if data is valid
  - If yes: next()
  - If no: sends error
  ↓
Route matches: router.post('/', ...)
  ↓
Controller: createGame(req, res, next)
  - Extracts data from req.body
  - Calls service
  ↓
Service: createGame(data)
  - Inserts into database via Prisma
  - Returns created game
  ↓
Controller: res.status(201).json({ data: game })
  ↓
Client receives JSON with created game
```

---

## 🐛 Debugging Tips

### "Where is this error coming from?"
1. Check the stack trace (error message shows file and line number)
2. Look for `try-catch` blocks
3. Check error handler middleware
4. Add `console.log()` to trace execution

### "Why isn't my route working?"
1. Check route path matches URL
2. Check HTTP method (GET vs POST vs PUT vs DELETE)
3. Check middleware order in `app.js`
4. Check `morgan` logs to see if request arrived

### "Database query failing?"
1. Check Prisma logs (enabled in dev mode)
2. Verify data types (is ID a number, not string?)
3. Check if related records exist (foreign keys)
4. Use Prisma Studio to inspect database

### "Getting undefined?"
1. Check if you're using `await` with async functions
2. Check if data exists before accessing properties
3. Use optional chaining (`?.`) for nested properties
4. Check if middleware ran (like `express.json()`)

---

## 📚 Learning Resources

### When you need to understand...

**JavaScript Basics**
- MDN Web Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- JavaScript.info: https://javascript.info/

**Async/Await**
- MDN Async/Await: https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Async_await

**Express.js**
- Express Docs: https://expressjs.com/
- Express Routing Guide: https://expressjs.com/en/guide/routing.html

**Prisma**
- Prisma Docs: https://www.prisma.io/docs
- Prisma CRUD Operations: https://www.prisma.io/docs/concepts/components/prisma-client/crud

**Node.js**
- Node.js Docs: https://nodejs.org/docs

---

## ✅ Concept Checklist

Use this to track concepts you understand:

### JavaScript Concepts
- [ ] const vs let vs var
- [ ] Arrow functions vs traditional functions
- [ ] Destructuring objects and arrays
- [ ] Spread operator (`...`)
- [ ] Template literals (backticks)
- [ ] Ternary operator (`? :`)
- [ ] Logical operators (`&&`, `||`)
- [ ] Optional chaining (`?.`)
- [ ] Array methods (map, filter, find)

### Async Concepts
- [ ] Promises
- [ ] async/await
- [ ] try-catch
- [ ] Why await is needed

### Backend Concepts
- [ ] Express app vs router
- [ ] Middleware pattern
- [ ] Request object (req)
- [ ] Response object (res)
- [ ] HTTP methods
- [ ] HTTP status codes
- [ ] URL parameters
- [ ] Request body

### Architecture Concepts
- [ ] Routes layer role
- [ ] Controllers layer role
- [ ] Services layer role
- [ ] Separation of concerns
- [ ] RESTful API design

### Database Concepts
- [ ] ORM concept
- [ ] CRUD operations
- [ ] Prisma query syntax
- [ ] Prisma relations (include)
- [ ] Transactions
- [ ] Soft vs hard delete

---

## 🎯 Quick Wins for Understanding

Start with these to build confidence:

1. **Trace one complete GET request** through all layers
2. **Understand one Prisma query** in detail
3. **Read one controller function** completely
4. **Understand the difference** between routes/controllers/services
5. **Follow the data** from database schema to API response

Each of these is achievable in 15-30 minutes and will give you a solid foundation!

---

## 🚀 When You're Ready to Experiment

After understanding the teaching materials:

1. **Add console.logs** to trace execution
   ```javascript
   console.log('📍 Controller: createGame called with:', req.body)
   ```

2. **Try changing responses** to see the effect
   ```javascript
   res.json({ success: true, message: 'Hello from controller!' })
   ```

3. **Experiment with Prisma queries** (safely, in a test route)
   ```javascript
   const count = await prisma.game.count()
   res.json({ totalGames: count })
   ```

4. **Create a simple test route**
   ```javascript
   router.get('/test', (req, res) => {
     res.json({ message: 'My test route works!' })
   })
   ```

---

Remember: This reference is here whenever you need it. Bookmark it, refer back often, and use it to navigate the codebase as you learn! 🎓
