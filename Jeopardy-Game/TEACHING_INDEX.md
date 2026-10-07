# 📚 Teaching Materials Index

Welcome to your comprehensive learning guide for the Jeopardy Game codebase!

## 🎯 Learning Approach

This documentation is designed for you to **learn by reading and understanding**, not by changing code. Each file includes:

- **Line-by-line explanations** of what the code does
- **Why** decisions were made this way
- **Concepts** being demonstrated (with examples)
- **Common patterns** you'll see in professional code
- **Analogies** to make complex ideas concrete

## 📖 Study Order

### Phase 1: Foundation (Start Here!)

Read these files in order to understand the big picture:

#### 1. **LEARNING_GUIDE.md** ⭐ START HERE
- System architecture overview
- What problem this app solves
- Major components explained
- How data flows through the system
- Build order and learning roadmap
- Key JavaScript & React concepts

#### 2. **TEACHING_NOTES_app.js.md**
- The entry point of the backend
- How Express servers work
- Middleware explained in detail
- Request/response cycle
- Module system (require/exports)

#### 3. **TEACHING_NOTES_database.js.md**
- Prisma ORM explained
- Database connections
- Singleton pattern
- Async/await
- Why environment variables matter

### Phase 2: The Three-Layer Architecture (Core Pattern!)

#### 4. **TEACHING_NOTES_routes-controllers-services.md** ⭐ MOST IMPORTANT
- The Routes → Controllers → Services pattern
- Complete vertical slice of functionality
- How all three layers work together
- Advanced JavaScript concepts:
  - Destructuring
  - Spread operator
  - Optional chaining
  - Array.map()
  - Ternary operators
  - Async/await in practice

This file is **massive** and covers the most important architectural pattern in the entire backend. Take your time with it!

---

## 🎓 How to Use These Materials

### Active Reading Approach

1. **Read the code comments first**
   - Start with the markdown file for each module
   - Understand the "why" before the "how"

2. **Open the actual code file side-by-side**
   - Compare the teaching notes with the real code
   - See how the concepts apply in practice

3. **Trace execution flows**
   - Follow a request from frontend → routes → controller → service → database
   - Use the flow diagrams in the teaching notes

4. **Take notes on concepts**
   - Keep a journal of "aha moments"
   - Write down patterns you notice
   - Note questions to research later

5. **Don't just read - experiment mentally**
   - Ask: "What would happen if I changed this?"
   - Predict the outcome before checking
   - Think about alternative approaches

### Learning Techniques

#### 🧪 The "What If?" Game
- "What if I removed the await keyword?"
- "What if the database was down?"
- "What if two users created games at the same time?"

#### 📝 Concept Extraction
- After reading a file, close it
- Write down the 3 main concepts you learned
- Explain them in your own words

#### 🔗 Connection Mapping
- Draw diagrams showing how files import each other
- Trace a request through all layers
- Map concepts to code locations

---

## 🗺️ Visual Architecture

```
JEOPARDY GAME ARCHITECTURE
═════════════════════════

┌─────────────────────────────────────────────┐
│              FRONTEND (React)               │
│  ─────────────────────────────────────────  │
│  Pages → Components → API Layer             │
│           ↓              ↓                   │
│        Context        Axios                 │
└─────────────────────────────────────────────┘
                    ↕ HTTP/JSON
┌─────────────────────────────────────────────┐
│             BACKEND (Express)               │
│  ─────────────────────────────────────────  │
│  Routes → Controllers → Services            │
│                            ↓                 │
│                       Prisma ORM            │
└─────────────────────────────────────────────┘
                    ↕ SQL
┌─────────────────────────────────────────────┐
│             DATABASE (SQLite)               │
│  ─────────────────────────────────────────  │
│  Games, Categories, Questions,              │
│  Sessions, Players, AnswerAttempts          │
└─────────────────────────────────────────────┘
```

---

## 📚 Key Concepts Covered

### JavaScript Fundamentals
- ✅ Variables: `const`, `let`, `var`
- ✅ Functions: traditional vs arrow functions
- ✅ Objects and destructuring
- ✅ Arrays and array methods (.map, .filter, .find)
- ✅ Spread operator (`...`)
- ✅ Optional chaining (`?.`)
- ✅ Template literals (backticks)
- ✅ Ternary operator (`? :`)
- ✅ Logical operators (`&&`, `||`)

### Async Programming
- ✅ Promises
- ✅ async/await
- ✅ try-catch error handling
- ✅ Why async matters for I/O operations

### Node.js & Express
- ✅ CommonJS modules (require/module.exports)
- ✅ Express app and routers
- ✅ Middleware pattern
- ✅ Request/response cycle
- ✅ HTTP methods and status codes
- ✅ URL parameters and query strings
- ✅ Environment variables

### Database & Prisma
- ✅ ORM concept
- ✅ Prisma client
- ✅ CRUD operations
- ✅ Relations and joins (include)
- ✅ Transactions
- ✅ Nested creates
- ✅ Soft vs hard deletes

### Architecture Patterns
- ✅ Three-layer architecture (Routes/Controllers/Services)
- ✅ Separation of concerns
- ✅ Dependency direction
- ✅ Singleton pattern
- ✅ RESTful API design
- ✅ Error handling strategies

### React (Coming in Frontend Section)
- Components and JSX
- Props and State
- Hooks (useState, useEffect, useContext)
- Context API
- React Router
- API integration

---

## 🎯 Learning Checkpoints

After reading each phase, test yourself:

### After Phase 1: Foundation
- [ ] Can you explain what happens when `app.listen()` is called?
- [ ] Can you describe the difference between middleware and route handlers?
- [ ] Can you explain why we use environment variables?
- [ ] Can you trace what `require('./config/database')` returns?

### After Phase 2: Three-Layer Architecture
- [ ] Can you explain the role of each layer (routes, controllers, services)?
- [ ] Can you trace a complete request from URL to database and back?
- [ ] Can you explain why services don't use `req` and `res`?
- [ ] Can you describe what `await prisma.game.findMany()` does?
- [ ] Can you explain how nested creates work in Prisma?

---

## 🚀 Next Steps

### Backend Deep Dive (After completing above)
1. Study validation middleware (`validate.js`, `validationSchemas.js`)
2. Study error handling (`errorHandler.js`, `notFoundHandler.js`)
3. Study session management (`sessionService.js`, `sessionController.js`)
4. Study the Prisma schema (`prisma/schema.prisma`)

### Frontend Deep Dive
1. Start with main entry point (`frontend/src/main.jsx`)
2. Study App component and routing (`App.jsx`)
3. Study Context providers (`UserContext.jsx`, `GameContext.jsx`; `AuthContext.jsx` is an unused leftover)
4. Study API layer (`api/` directory)
5. Study pages (start with `GameBoardPage.jsx`)
6. Study reusable components (`components/` directory)

---

## 💡 Pro Tips

### When You Get Stuck
1. **Go back to basics**: Re-read LEARNING_GUIDE.md
2. **Draw it out**: Sketch the data flow on paper
3. **Simplify**: Focus on one function at a time
4. **Ask specific questions**: "Why does this function need async?"
5. **Search for patterns**: "I've seen this spread operator... pattern before in..."

### When You Want to Go Deeper
1. **Official docs**: Read Prisma, Express, React docs
2. **MDN**: For JavaScript concepts
3. **You Don't Know JS**: Great book series
4. **Console experimentation**: Try concepts in browser console

### When You're Ready to Code
1. **Start small**: Add a console.log, see what happens
2. **Make predictions**: "If I change this, I expect..."
3. **Read errors carefully**: They often tell you exactly what's wrong
4. **Use git**: Create branches, experiment safely

---

## 🎓 Philosophy

> "Understanding WHY is more important than memorizing HOW."

This codebase is your textbook. The goal isn't to memorize every line, but to understand:

- **Why this architecture?** (Maintainability, testability, scalability)
- **Why these patterns?** (Industry standards, best practices)
- **Why this syntax?** (Cleaner, safer, more expressive)

When you understand the "why", you can apply these principles to **any** codebase, not just this one.

---

## 📊 Study Progress Tracker

Use this to track your learning:

```
BACKEND
├── [ ] Phase 1: Foundation
│   ├── [ ] LEARNING_GUIDE.md
│   ├── [ ] TEACHING_NOTES_app.js.md
│   └── [ ] TEACHING_NOTES_database.js.md
│
├── [ ] Phase 2: Three-Layer Architecture
│   └── [ ] TEACHING_NOTES_routes-controllers-services.md
│
└── [ ] Phase 3: Advanced Backend
    ├── [ ] Middleware
    ├── [ ] Error Handling
    ├── [ ] Session Management
    └── [ ] Prisma Schema

FRONTEND
├── [ ] Phase 4: React Foundation
│   ├── [ ] Entry Points
│   ├── [ ] Routing
│   └── [ ] Context/State
│
├── [ ] Phase 5: API Integration
│   └── [ ] API Layer
│
└── [ ] Phase 6: UI Components
    ├── [ ] Pages
    └── [ ] Components
```

---

## 🎉 You're Ready!

Start with **LEARNING_GUIDE.md** to get the big picture, then dive into the detailed teaching notes.

> **Read with the code open (note added 2026-10-06).** The teaching notes were written against an earlier
> version of the backend. `TEACHING_NOTES_routes-controllers-services.md` walks through a `getAllGames`
> controller and service that no longer exist, and `TEACHING_NOTES_database.js.md` describes PostgreSQL.
> Both files now open with a short "what changed" section that maps the lesson to the current code.
> `LEARNING_GUIDE.md` section 8 holds the verified, exercise-driven material.

Remember: **Learning to code is a marathon, not a sprint.** Take your time, be patient with yourself, and focus on understanding, not just completing.

Happy learning! 🚀

---

## Questions?

As you study, keep a running list of questions. Some will be answered as you read more. Others might require:
- Googling for deeper explanations
- Experimenting in the code
- Drawing diagrams
- Explaining concepts out loud

The act of formulating questions is itself a powerful learning tool!
