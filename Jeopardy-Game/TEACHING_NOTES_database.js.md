# 📚 Teaching Notes: backend/src/config/database.js

> **What changed since these notes were written (verified 2026-10-06).** The code of
> `backend/src/config/database.js` (20 lines) still matches the walkthrough below. The database behind
> it does not: `backend/prisma/schema.prisma:8-11` now says `provider = "sqlite"`, so the PostgreSQL
> connection-string and pool sections are corrected below. Also read the corrected shutdown flow: the
> `beforeExit` hook does not run when you press Ctrl+C.

## What This File Does
Creates and configures the **Prisma Client** - your gateway to the database. Think of it as creating a "database phone" that the rest of your app uses to call the database.

## Line-by-Line Explanation

```javascript
/**
 * Database Configuration
 * Prisma client instance for database operations
 */

// ═══════════════════════════════════════════════════════════════
// LINE 6: Importing Prisma Client
// ═══════════════════════════════════════════════════════════════
const { PrismaClient } = require('@prisma/client');

/*
 * WHAT IS PRISMA?
 * - Prisma is an ORM (Object-Relational Mapping) tool
 * - It's a layer between your JavaScript code and the database
 * - Lets you work with databases using JavaScript instead of SQL
 *
 * WITHOUT PRISMA (raw SQL):
 * const result = await db.query('SELECT * FROM games WHERE id = $1', [5])
 * const game = result.rows[0]
 *
 * WITH PRISMA:
 * const game = await prisma.game.findUnique({ where: { id: 5 } })
 *
 * BENEFITS:
 * - Type safety (catches errors before runtime)
 * - Auto-completion in your editor
 * - Handles complex queries
 * - Database migrations
 * - Prevents SQL injection attacks
 *
 * WHAT IS PrismaClient?
 * - A class that represents the database connection
 * - Generated automatically from your schema.prisma file
 * - Has methods for each database table:
 *   • prisma.game.findMany()
 *   • prisma.question.create()
 *   • prisma.player.update()
 *
 * DESTRUCTURING SYNTAX:
 * const { PrismaClient } = require('@prisma/client');
 *
 * This is object destructuring. It's equivalent to:
 * const PrismaClientModule = require('@prisma/client');
 * const PrismaClient = PrismaClientModule.PrismaClient;
 *
 * We only need PrismaClient from the module, so we destructure it out.
 */

// ═══════════════════════════════════════════════════════════════
// LINES 9-13: Creating the Prisma Client Instance
// ═══════════════════════════════════════════════════════════════
const prisma = new PrismaClient({
    log: process.env.NODE_ENV === 'development'
        ? ['query', 'info', 'warn', 'error']
        : ['error'],
});

/*
 * LINE 9: const prisma = new PrismaClient({ ... });
 *
 * - 'new' keyword creates an instance of a class
 * - Like creating a new phone to call the database
 * - We pass a configuration object to customize its behavior
 *
 * CONCEPT: Classes and Instances
 *
 * Think of a class like a blueprint:
 * - PrismaClient is the blueprint (the class)
 * - prisma is the actual phone built from that blueprint (the instance)
 *
 * Example analogy:
 * - Class: "Car" (blueprint)
 * - Instance: "My red Toyota" (actual car)
 *
 * You can create multiple instances:
 * const db1 = new PrismaClient()  ← Instance 1
 * const db2 = new PrismaClient()  ← Instance 2
 *
 * But typically you only need ONE instance for your whole app.
 *
 * ───────────────────────────────────────────────────────────────
 * CONFIGURATION: log
 * ───────────────────────────────────────────────────────────────
 *
 * log: process.env.NODE_ENV === 'development'
 *     ? ['query', 'info', 'warn', 'error']
 *     : ['error'],
 *
 * WHAT DOES THIS DO?
 * - Controls what Prisma logs to the console
 * - Different settings for development vs production
 *
 * BREAKING DOWN THE SYNTAX (Ternary Operator):
 *
 * condition ? valueIfTrue : valueIfFalse
 *     │            │              │
 *     │            │              └─ If condition is false
 *     │            └─ If condition is true
 *     └─ Boolean expression
 *
 * EXAMPLE:
 * const age = 20
 * const canDrink = age >= 21 ? 'Yes' : 'No'  // canDrink = 'No'
 *
 * IN OUR CODE:
 *
 * IF development:
 *   log: ['query', 'info', 'warn', 'error']
 * ELSE (production):
 *   log: ['error']
 *
 * WHAT EACH LOG LEVEL MEANS:
 *
 * 1. 'query'
 *    - Logs every SQL query Prisma runs
 *    - Example output:
 *      prisma:query SELECT * FROM games WHERE id = 5
 *    - VERY useful for learning and debugging
 *    - Too much noise in production
 *
 * 2. 'info'
 *    - General information messages
 *    - Example: "Connected to database"
 *
 * 3. 'warn'
 *    - Warnings that aren't errors
 *    - Example: "Slow query took 5 seconds"
 *
 * 4. 'error'
 *    - Actual errors
 *    - Example: "Failed to connect to database"
 *    - You ALWAYS want to see errors, even in production
 *
 * WHY DIFFERENT IN PRODUCTION?
 * - Development: You want ALL information to debug
 * - Production: Too many logs slow down the server and fill disk space
 * - Production: Only log errors to investigate problems
 *
 * HOW IS NODE_ENV SET?
 *
 * Development:
 * - Usually not set, defaults to 'development'
 * - Or set in .env: NODE_ENV=development
 *
 * Production:
 * - Set by your hosting provider
 * - Or in .env: NODE_ENV=production
 *
 * CHECKING THE CONDITION:
 * process.env.NODE_ENV === 'development'
 *  │                    │       │
 *  │                    │       └─ String to compare
 *  │                    └─ Strict equality operator
 *  └─ Environment variable
 *
 * === vs ==
 * - === (strict equality): Checks value AND type
 * - == (loose equality): Converts types before comparing
 * - ALWAYS use === (best practice)
 *
 * Examples:
 * 5 === 5      // true
 * 5 === '5'    // false (number vs string)
 * 5 == '5'     // true (converts '5' to 5 first) - AVOID THIS!
 */

// ═══════════════════════════════════════════════════════════════
// LINES 16-18: Graceful Shutdown
// ═══════════════════════════════════════════════════════════════
process.on('beforeExit', async () => {
    await prisma.$disconnect();
});

/*
 * WHAT IS THIS?
 * - Ensures database connection closes properly when app stops
 * - Like hanging up the phone before throwing it away
 *
 * WHY IS THIS IMPORTANT?
 * - Database connections are limited resources
 * - If you don't close them, the database might run out of connections
 * - Can cause "too many connections" errors
 * - Can prevent the app from shutting down cleanly
 *
 * BREAKING DOWN THE SYNTAX:
 *
 * process.on('beforeExit', callback)
 *  │       │       │          │
 *  │       │       │          └─ Function to run when event happens
 *  │       │       └─ Event name
 *  │       └─ Method to register event listener
 *  └─ Global Node.js object representing current process
 *
 * CONCEPT: Event Listeners
 * - "When X happens, do Y"
 * - Like setting an alarm: "When it's 7am, ring"
 * - process.on() registers a listener for process events
 *
 * COMMON PROCESS EVENTS:
 * - 'beforeExit': App is about to exit (what we're using)
 * - 'exit': App is exiting (too late to do async operations)
 * - 'uncaughtException': An error wasn't caught
 * - 'SIGTERM': Operating system is asking app to shut down
 *
 * THE CALLBACK: async () => { ... }
 *
 * - async keyword makes this function asynchronous
 * - Allows us to use await inside
 * - No parameters (we don't need any info about the exit)
 *
 * WHAT IS async/await?
 *
 * WITHOUT async/await:
 * prisma.$disconnect()
 *   .then(() => console.log('Disconnected'))
 *   .catch(err => console.error(err))
 *
 * WITH async/await:
 * await prisma.$disconnect()
 * console.log('Disconnected')
 *
 * Benefits:
 * - Reads like synchronous code
 * - Easier to understand
 * - Better error handling
 *
 * WHAT DOES await DO?
 * - Pauses execution until the Promise resolves
 * - Like saying "wait for this to finish before continuing"
 *
 * EXAMPLE:
 * console.log('1')
 * await delay(1000)  // Wait 1 second
 * console.log('2')   // Only runs after 1 second
 *
 * Output:
 * 1
 * (1 second pause)
 * 2
 *
 * WHAT IS prisma.$disconnect()?
 * - A Prisma method to close database connection
 * - $ prefix means it's a special Prisma method (not a table)
 * - Returns a Promise (that's why we need await)
 * - Should always be called before app exits
 *
 * OTHER PRISMA $ METHODS:
 * - prisma.$connect() - Manually connect (usually automatic)
 * - prisma.$transaction() - Run multiple queries atomically
 * - prisma.$executeRaw() - Run raw SQL queries
 *
 * WHEN DOES 'beforeExit' ACTUALLY FIRE? (corrected 2026-10-06)
 *
 * Node emits 'beforeExit' only when the event loop runs out of work on
 * its own. It is NOT emitted for Ctrl+C (SIGINT kills the process by
 * default), for process.exit(), or for an uncaught exception.
 *
 * In this app, app.listen() in app.js:83 keeps the event loop busy
 * forever, so for the running API server this hook effectively never
 * runs. It does run for short scripts that require this module and
 * then finish naturally.
 *
 * For a server, the usual pattern is to handle signals explicitly:
 *
 *   process.on('SIGINT', async () => {
 *     await prisma.$disconnect();
 *     process.exit(0);
 *   });
 *
 * Check it yourself without installing anything:
 *   node -e "process.on('beforeExit',()=>console.log('beforeExit'));setInterval(()=>{},1000)"
 * then press Ctrl+C: nothing is printed. Remove the setInterval and
 * run it again: 'beforeExit' is printed.
 */

// ═══════════════════════════════════════════════════════════════
// LINE 20: Exporting the Prisma Instance
// ═══════════════════════════════════════════════════════════════
module.exports = prisma;

/*
 * WHY EXPORT THIS?
 * - Other files need to use this database connection
 * - We create ONE instance here and share it everywhere
 *
 * SINGLETON PATTERN:
 * - Only create ONE instance of Prisma
 * - Everyone imports the same instance
 * - Efficient: Reuses the same database connection pool
 *
 * HOW OTHER FILES USE THIS:
 *
 * In gameService.js:
 * const prisma = require('../config/database');
 *
 * const games = await prisma.game.findMany();
 *  │                     │      │    │
 *  │                     │      │    └─ Prisma method
 *  │                     │      └─ Table name (from schema)
 *  │                     └─ The instance we exported
 *  └─ Result
 *
 * WHY NOT CREATE IN EACH FILE?
 *
 * BAD (Don't do this):
 * // gameService.js
 * const prisma = new PrismaClient()  // Creates connection #1
 *
 * // playerService.js
 * const prisma = new PrismaClient()  // Creates connection #2
 *
 * // questionService.js
 * const prisma = new PrismaClient()  // Creates connection #3
 *
 * Problems:
 * - Wastes database connections
 * - Slower (each connection takes time)
 * - Can hit connection limits
 *
 * GOOD (What we do):
 * // database.js
 * const prisma = new PrismaClient()  // ONE instance
 * module.exports = prisma
 *
 * // All services import the same instance
 * const prisma = require('./config/database')  // Reuses same connection
 *
 * CONCEPT: Module Caching
 * - Node.js caches modules after first require()
 * - When you require() the same file again, you get the SAME object
 * - This is why Singleton pattern works automatically
 *
 * EXAMPLE:
 * // database.js
 * const prisma = new PrismaClient()
 * console.log('Created!')
 * module.exports = prisma
 *
 * // File 1
 * const db1 = require('./database')  // Logs "Created!"
 *
 * // File 2
 * const db2 = require('./database')  // Doesn't log again
 *
 * // db1 and db2 are the EXACT SAME OBJECT
 * db1 === db2  // true
 */
```

---

## How Prisma Connects to the Database

This app uses SQLite (`schema.prisma:8-11`), so the real `.env` line is
`DATABASE_URL="file:./dev.db"`: a path to a file next to the schema, with no host, port, user, or
password. This snapshot has no `backend/.env.example`, so you write that line yourself. A PostgreSQL
URL from an earlier version would be rejected, because the URL must start with `file:` for the `sqlite`
provider. The diagram below shows the
PostgreSQL form because it is the one you will meet in most jobs.

```
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE CONNECTION FLOW                  │
└─────────────────────────────────────────────────────────────┘

1. YOU WRITE CODE:
   const prisma = new PrismaClient()

2. PRISMA READS schema.prisma:
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }

3. PRISMA READS .env FILE:
   DATABASE_URL="postgresql://user:pass@localhost:5432/jeopardy_db"
                     │         │    │       │        │       │
                     │         │    │       │        │       └─ Database name
                     │         │    │       │        └─ Port (PostgreSQL default)
                     │         │    │       └─ Host (localhost = your computer)
                     │         │    └─ Password
                     │         └─ Username
                     └─ Database type

4. PRISMA CREATES CONNECTION POOL:
   - Not just one connection, but a POOL of connections
   - Default size per Prisma docs: num_physical_cpus * 2 + 1,
     overridable with ?connection_limit= in the URL
   - Like having multiple phone lines instead of one

5. YOUR CODE USES THE CONNECTION:
   await prisma.game.findMany()
   ↓
   Prisma grabs an available connection from the pool
   ↓
   Sends SQL to PostgreSQL
   ↓
   PostgreSQL returns results
   ↓
   Prisma converts SQL result to JavaScript objects
   ↓
   Returns to your code
   ↓
   Connection returned to pool (ready for next query)
```

---

## Connection String Anatomy

```
postgresql://username:password@host:port/database?options
    │            │        │        │     │      │       │
    │            │        │        │     │      │       └─ Optional parameters
    │            │        │        │     │      └─ Database name
    │            │        │        │     └─ Port number
    │            │        │        └─ Server address
    │            │        └─ Database password
    │            └─ Database username
    └─ Database type (postgresql, mysql, sqlite, etc.)

EXAMPLES:

Development (local):
postgresql://postgres:password123@localhost:5432/jeopardy_dev

Production (remote):
postgresql://prod_user:abc123@db.example.com:5432/jeopardy_prod?sslmode=require
                                                                   │
                                                                   └─ SSL encryption required
```

---

## Prisma Generated Methods

Based on your schema.prisma, Prisma generates these methods for each model:

```javascript
// Assuming you have a Game model in schema.prisma

// ─────────────────────────────────────────
// FINDING DATA (Read)
// ─────────────────────────────────────────

// Find all games
await prisma.game.findMany()
// Returns: [ { id: 1, title: "Game 1" }, { id: 2, title: "Game 2" } ]

// Find with conditions
await prisma.game.findMany({
  where: { isActive: true }
})

// Find one by unique field
await prisma.game.findUnique({
  where: { id: 5 }
})

// Find first match
await prisma.game.findFirst({
  where: { title: "History" }
})

// ─────────────────────────────────────────
// CREATING DATA
// ─────────────────────────────────────────

await prisma.game.create({
  data: {
    title: "My Game",
    description: "Fun trivia"
  }
})

// ─────────────────────────────────────────
// UPDATING DATA
// ─────────────────────────────────────────

await prisma.game.update({
  where: { id: 5 },
  data: { title: "Updated Title" }
})

// ─────────────────────────────────────────
// DELETING DATA
// ─────────────────────────────────────────

await prisma.game.delete({
  where: { id: 5 }
})

// ─────────────────────────────────────────
// COUNTING
// ─────────────────────────────────────────

await prisma.game.count()
// Returns: 10 (number of games)

// ─────────────────────────────────────────
// RELATIONS (Joining tables)
// ─────────────────────────────────────────

await prisma.game.findUnique({
  where: { id: 5 },
  include: {
    categories: true,  // Also get related categories
    sessions: true     // Also get related sessions
  }
})
```

---

## Common Pitfalls & Solutions

### Pitfall 1: Not Awaiting Async Calls

```javascript
// ❌ WRONG: Missing await
const game = prisma.game.findUnique({ where: { id: 5 } })
console.log(game.title)  // ERROR! game is a Promise, not the actual data

// ✅ CORRECT: Use await
const game = await prisma.game.findUnique({ where: { id: 5 } })
console.log(game.title)  // Works! game is the actual data
```

### Pitfall 2: Not Disconnecting

```javascript
// ❌ WRONG: No disconnect
const prisma = new PrismaClient()
// ... use prisma ...
// App exits, connections left open

// ✅ CORRECT: Disconnect on exit
process.on('beforeExit', async () => {
  await prisma.$disconnect()
})
```

### Pitfall 3: Creating Multiple Instances

```javascript
// ❌ WRONG: New instance in every file
// gameService.js
const prisma = new PrismaClient()

// playerService.js
const prisma = new PrismaClient()  // Wastes connections!

// ✅ CORRECT: Single instance, shared everywhere
// database.js
const prisma = new PrismaClient()
module.exports = prisma

// gameService.js
const prisma = require('./config/database')

// playerService.js
const prisma = require('./config/database')  // Same instance!
```

---

## Key Takeaways

1. **One Instance Rule**: Create ONE PrismaClient instance for your entire app

2. **Always Disconnect**: Disconnect on shutdown. For a long-running server that means a `SIGINT`/`SIGTERM` handler; `beforeExit` alone does not fire while `app.listen` keeps the process alive

3. **Environment-Aware Logging**: Verbose in dev, quiet in production

4. **Prisma is Generated**: Methods like `prisma.game` come from schema.prisma

5. **Module Caching Works**: Exporting singleton works because Node caches modules

---

## What to Study Next

After understanding database.js, study these in order:

1. **prisma/schema.prisma** - Understand how tables are defined
2. **gameService.js** - See how Prisma is used in practice
3. **gameController.js** - See how services are called from controllers

This shows the complete data flow: Schema → Service → Controller → Routes!
