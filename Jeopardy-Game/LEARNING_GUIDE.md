# 🎓 Jeopardy Game - Complete Learning Guide

> **Your Learning Journey**: This guide will help you understand not just *what* the code does, but *why* it was built this way and *how* you can build similar projects yourself.

---

## Table of Contents
1. [System Architecture Overview](#1-system-architecture-overview)
2. [The Problem This Solves](#2-the-problem-this-solves)
3. [Major Components Explained](#3-major-components-explained)
4. [How Data Flows Through the System](#4-how-data-flows-through-the-system)
5. [Folder Structure & File Relationships](#5-folder-structure--file-relationships)
6. [Build Order & Learning Roadmap](#6-build-order--learning-roadmap)
7. [Key Concepts You'll Learn](#7-key-concepts-youll-learn)

---

## 1. System Architecture Overview

### What is "Architecture"?
Think of architecture like a blueprint for a house. Before building, you need to know:
- How many rooms will there be?
- How will people move between rooms?
- Where will the plumbing and electricity go?

In software, architecture means planning:
- What major parts will the application have?
- How will these parts communicate?
- Where will data be stored?
- How will users interact with the system?

### The Big Picture: Client-Server Architecture

This Jeopardy game uses a **client-server architecture**, which is like a restaurant:

```
┌─────────────────────────────────────────────────────────────┐
│                     YOUR JEOPARDY GAME                      │
└─────────────────────────────────────────────────────────────┘

    FRONTEND (Client)              BACKEND (Server)           DATABASE
    ═════════════════              ════════════════           ════════
    "The Restaurant                "The Kitchen"              "The Recipe Book
     Dining Room"                                              & Inventory"

┌──────────────────┐              ┌──────────────────┐       ┌──────────────┐
│                  │              │                  │       │              │
│  React App       │◄────────────►│  Express API     │◄─────►│  PostgreSQL  │
│  (in Browser)    │   HTTP/JSON  │  (Node.js)       │ SQL   │  Database    │
│                  │              │                  │       │              │
│  - Game Board    │              │  - Routes        │       │  - Games     │
│  - Score Display │              │  - Controllers   │       │  - Players   │
│  - User Input    │              │  - Services      │       │  - Questions │
│                  │              │  - Validation    │       │  - Sessions  │
└──────────────────┘              └──────────────────┘       └──────────────┘
        ↑                                  ↑                        ↑
        │                                  │                        │
   User sees and                      Processes                 Permanently
   clicks things                      requests &                stores data
                                      applies rules
```

**Restaurant Analogy:**
- **Frontend** = Dining room where customers (users) sit, see the menu, and order food
- **Backend** = Kitchen where chefs prepare orders and follow recipes
- **Database** = Recipe book and storage room where ingredients and recipes are kept

### Why Separate Frontend and Backend?

Imagine if every time you wanted to check a game score, you had to ask the database directly. That would be like customers going into the kitchen storage to grab ingredients themselves - chaos!

**Separation of Concerns** means each part has a specific job:
- **Frontend**: Make things look good and respond to user clicks
- **Backend**: Enforce game rules and protect data
- **Database**: Store everything safely and efficiently

---

## 2. The Problem This Solves

### What Problem Does This App Solve?

**The Human Problem**:
People want to play Jeopardy-style trivia games with friends, but:
- Physical game boards are expensive and hard to update
- It's tedious to manually track scores
- Creating custom questions is time-consuming
- Hard to manage multiple players fairly

**The Technical Solution**:
A web application that:
1. **Displays** a Jeopardy board on any device with a browser
2. **Tracks** player scores automatically
3. **Manages** game state (which questions are answered, whose turn it is)
4. **Stores** multiple games so you can create and reuse question sets
5. **Enforces** rules (point values, correct answers, Daily Doubles)

### Core Features Delivered

| Feature | User Benefit | Technical Challenge |
|---------|-------------|---------------------|
| **Game Board Display** | See all questions at once | Rendering 30+ items efficiently |
| **Multi-player Support** | Play with 3-4 friends | Tracking state for each player |
| **Score Tracking** | No manual math needed | Real-time updates, negative scores |
| **Game Creation** | Make custom trivia | CRUD operations, form validation |
| **Daily Doubles** | Adds excitement | Special logic, wagering system |
| **Session Management** | Multiple games possible | Separating template vs. active game |

---

## 3. Major Components Explained

Let's break down each major part of the system:

### 3.1 Frontend (React Application)

**What it is**: The visual interface users see and interact with in their web browser.

**Built with**: React - a JavaScript library for building user interfaces

**Think of it like**: The storefront of a shop - it's what customers see and interact with

#### Frontend Sub-Components:

##### **Pages** (`frontend/src/pages/`)
Full screens that users navigate to. Like different rooms in a building.
- `GameBoardPage.jsx` - The main game board (most important page)
- `GameManagementPage.jsx` - List of all games you can play
- `GameEditorPage.jsx` - Create or edit games
- `DashboardPage.jsx` - Home page after login
- `LoginPage.jsx`, `RegisterPage.jsx` - User authentication
- `FriendsPage.jsx` - Social features

##### **Components** (`frontend/src/components/`)
Reusable pieces that pages are built from. Like LEGO blocks.

```
components/
├── game/              ← Game-specific pieces
│   ├── GameBoard.jsx       - The 6x5 grid of questions
│   ├── GameCard.jsx        - Individual clue card
│   ├── QuestionModal.jsx   - Pop-up showing question
│   ├── ScorePanel.jsx      - Player scores display
│   └── HostControlPanel.jsx - Host controls
│
├── layout/            ← Page structure
│   ├── Layout.jsx          - Wrapper for all pages
│   └── Header.jsx          - Top navigation bar
│
├── common/            ← Shared utilities
│   └── LoadingSpinner.jsx  - Loading indicator
│
└── auth/              ← Authentication
    └── ProtectedRoute.jsx  - Blocks unauthorized access
```

##### **Context** (`frontend/src/context/`)
Shared state that many components need. Like a bulletin board everyone can read.
- `AuthContext.jsx` - Who is logged in? What's their info?
- `GameContext.jsx` - Current game data, session data, scores

##### **API Layer** (`frontend/src/api/`)
Functions that talk to the backend. Like a phone to call the kitchen.
- `client.js` - Base configuration (like saving the phone number)
- `gameApi.js` - Game-related calls (create, edit, delete games)
- `sessionApi.js` - Active gameplay calls (start game, answer question)
- `authApi.js` - Login, register, logout
- `friendApi.js`, `shareApi.js`, `userApi.js` - Social features

---

### 3.2 Backend (Node.js/Express API)

**What it is**: A server that handles requests, processes data, and responds

**Built with**:
- Node.js (JavaScript runtime)
- Express (web framework)
- Prisma (database toolkit)

**Think of it like**: The kitchen of a restaurant - receives orders, prepares them, sends them out

#### Backend Sub-Components:

##### **Routes** (`backend/src/routes/`)
Define URL paths and which controller handles them. Like a menu mapping items to recipes.

```javascript
// Example: When someone goes to /api/games, what happens?
GET    /api/games     → gameController.getAllGames()
POST   /api/games     → gameController.createGame()
GET    /api/games/:id → gameController.getGameById()
```

Files:
- `gameRoutes.js` - Game CRUD operations
- `sessionRoutes.js` - Active gameplay endpoints
- `categoryRoutes.js` - Category operations
- `questionRoutes.js` - Question operations
- `playerRoutes.js` - Player management

##### **Controllers** (`backend/src/controllers/`)
Handle HTTP requests and responses. Like a waiter taking orders and bringing food.

Controllers:
1. Extract data from the request (what did the user ask for?)
2. Call a service to do the work
3. Send back a response (here's your food!)

Files:
- `gameController.js`
- `sessionController.js`
- `categoryController.js`
- `questionController.js`
- `playerController.js`

##### **Services** (`backend/src/services/`)
Business logic and database operations. Like chefs cooking the actual food.

Services:
1. Talk to the database (via Prisma)
2. Apply business rules (e.g., "can't have negative scores below -1000")
3. Return data to the controller

Files:
- `gameService.js` - Game CRUD + logic
- `sessionService.js` - Session management, complex game rules
- `categoryService.js`, `questionService.js`, `playerService.js`

##### **Middleware** (`backend/src/middleware/`)
Functions that run before controllers. Like quality checks before serving food.

- `validate.js` - Check if incoming data is valid
- `errorHandler.js` - Catch errors and format responses
- `notFoundHandler.js` - Handle requests to non-existent routes

##### **Config & Utils**
- `config/database.js` - Database connection setup
- `utils/validationSchemas.js` - Rules for valid data (using Joi)

---

### 3.3 Database (PostgreSQL + Prisma)

**What it is**: Permanent storage for all game data

**Built with**:
- PostgreSQL (database engine)
- Prisma (ORM - Object Relational Mapping tool)

**Think of it like**: A filing cabinet with organized drawers and folders

#### Database Tables (Models):

```
┌─────────────────────────────────────────────────────┐
│                   DATABASE SCHEMA                   │
└─────────────────────────────────────────────────────┘

GAME CONTENT (Templates)          ACTIVE GAMEPLAY (Sessions)
═══════════════════════           ═══════════════════════════

┌──────────┐                      ┌──────────────┐
│   Game   │                      │ GameSession  │
├──────────┤                      ├──────────────┤
│ id       │──┐                   │ id           │──┐
│ title    │  │                   │ gameId       │  │
│ desc     │  │                   │ status       │  │
└──────────┘  │                   │ startedAt    │  │
              │                   └──────────────┘  │
              │                                     │
         ┌────▼─────┐                         ┌────▼─────┐
         │ Category │                         │  Player  │
         ├──────────┤                         ├──────────┤
         │ id       │──┐                      │ id       │──┐
         │ gameId   │  │                      │ name     │  │
         │ name     │  │                      │ score    │  │
         └──────────┘  │                      └──────────┘  │
                       │                                    │
                  ┌────▼────┐                     ┌─────────▼────────┐
                  │Question │                     │ AnswerAttempt    │
                  ├─────────┤                     ├──────────────────┤
                  │ id      │◄────────────────────│ questionId       │
                  │ clue    │                     │ playerId         │
                  │ answer  │                     │ isCorrect        │
                  │ points  │                     │ pointsAwarded    │
                  └─────────┘                     └──────────────────┘
```

**Key Insight**: We separate **game templates** (reusable) from **active sessions** (one-time):
- **Game/Category/Question** = Template you can reuse
- **GameSession/Player/AnswerAttempt** = Specific instance of playing

This is like having a recipe (template) that you can cook (play) many times.

---

## 4. How Data Flows Through the System

Let's trace what happens when a user clicks on a question in the game board:

### Example Flow: User Clicks a $400 Question

```
┌─────────────────────────────────────────────────────────────────┐
│  STEP-BY-STEP: What Happens When You Click a Question          │
└─────────────────────────────────────────────────────────────────┘

1. USER ACTION (Frontend - Browser)
   ═══════════════════════════════════
   User clicks "$400" card in "History" category

   📍 File: GameBoard.jsx
   ↓
   <GameCard onClick={() => handleQuestionClick(question)}>

2. REACT EVENT HANDLER
   ═══════════════════
   📍 File: GameBoardPage.jsx

   handleQuestionClick(question) {
     // Open modal to show the question
     setSelectedQuestion(question)
     setShowModal(true)
   }
   ↓

3. MODAL DISPLAYS
   ═══════════════
   📍 File: QuestionModal.jsx

   Shows:
   - The clue text
   - Input for answer
   - Buttons for each player
   ↓

4. USER SUBMITS ANSWER
   ═══════════════════
   User types "What is World War 2?" and clicks "Submit"

   📍 File: QuestionModal.jsx
   ↓
   handleSubmit() called
   ↓

5. API CALL TO BACKEND
   ═══════════════════
   📍 File: frontend/src/api/sessionApi.js

   axios.post(`/api/sessions/${sessionId}/answer`, {
     questionId: 42,
     playerId: 7,
     response: "What is World War 2?",
     isCorrect: true
   })

   ↓ HTTP Request crosses the network ↓

6. BACKEND RECEIVES REQUEST
   ═══════════════════════════
   📍 File: backend/src/routes/sessionRoutes.js

   POST /api/sessions/:id/answer → sessionController.submitAnswer
   ↓

7. MIDDLEWARE VALIDATION
   ═══════════════════════
   📍 File: backend/src/middleware/validate.js

   Checks: Is the data valid?
   - Is questionId a number?
   - Is playerId a number?
   - Is response a string?

   ✓ If valid → continue
   ✗ If invalid → return 400 error
   ↓

8. CONTROLLER PROCESSES
   ═══════════════════
   📍 File: backend/src/controllers/sessionController.js

   async submitAnswer(req, res) {
     const { questionId, playerId, response, isCorrect } = req.body

     // Call the service to do the real work
     const result = await sessionService.submitAnswer(...)

     // Send response back
     res.json(result)
   }
   ↓

9. SERVICE APPLIES BUSINESS LOGIC
   ═══════════════════════════════
   📍 File: backend/src/services/sessionService.js

   - Look up the question to get point value
   - Calculate points (positive if correct, negative if wrong)
   - Update player's score in database
   - Mark question as answered
   - Create AnswerAttempt record
   ↓

10. DATABASE OPERATIONS
    ═══════════════════
    📍 Prisma talks to PostgreSQL

    BEGIN TRANSACTION
      UPDATE players SET score = score + 400 WHERE id = 7
      INSERT INTO answer_attempts (playerId, questionId, isCorrect, pointsAwarded)
      VALUES (7, 42, true, 400)
    COMMIT TRANSACTION
    ↓

11. RESPONSE BACK TO FRONTEND
    ══════════════════════════
    Backend sends JSON:
    {
      success: true,
      player: { id: 7, name: "Alice", score: 1200 },
      question: { id: 42, answered: true }
    }

    ↓ HTTP Response crosses network ↓

12. FRONTEND UPDATES STATE
    ═══════════════════════
    📍 File: GameBoardPage.jsx

    - Update player score in state
    - Mark question as answered
    - Close modal
    - Re-render components
    ↓

13. UI RE-RENDERS
    ═════════════
    React automatically updates:
    - ScorePanel shows new score: 1200
    - GameCard grays out answered question
    - Modal closes

    ✓ User sees updated score immediately!
```

### Key Insights from This Flow:

1. **Separation of Concerns**: Each layer has one job
   - UI handles display
   - Controller handles HTTP
   - Service handles logic
   - Database handles storage

2. **Validation Happens Early**: Check data before doing expensive operations

3. **Transactions Keep Data Consistent**: Update score and create attempt together (all or nothing)

4. **State Updates Trigger Re-renders**: React automatically updates what users see

---

## 5. Folder Structure & File Relationships

### The Complete Tree with Explanations

```
jeopardy-game/
│
├── backend/                          ← Server-side code (Node.js)
│   ├── prisma/
│   │   ├── schema.prisma            ← Database blueprint (defines tables)
│   │   └── seed.js                  ← Sample data for testing
│   │
│   ├── src/
│   │   ├── app.js                   ← 🚀 ENTRY POINT - Server starts here
│   │   │
│   │   ├── config/
│   │   │   └── database.js          ← Database connection setup
│   │   │
│   │   ├── routes/                  ← URL mappings (like a phone directory)
│   │   │   ├── gameRoutes.js        ← /api/games/* routes
│   │   │   ├── sessionRoutes.js     ← /api/sessions/* routes
│   │   │   ├── categoryRoutes.js
│   │   │   ├── questionRoutes.js
│   │   │   └── playerRoutes.js
│   │   │
│   │   ├── controllers/             ← Request handlers (like waiters)
│   │   │   ├── gameController.js    ← Handles game-related requests
│   │   │   ├── sessionController.js ← Handles session-related requests
│   │   │   ├── categoryController.js
│   │   │   ├── questionController.js
│   │   │   └── playerController.js
│   │   │
│   │   ├── services/                ← Business logic (like chefs)
│   │   │   ├── gameService.js       ← Game operations + database
│   │   │   ├── sessionService.js    ← Complex game logic
│   │   │   ├── categoryService.js
│   │   │   ├── questionService.js
│   │   │   └── playerService.js
│   │   │
│   │   ├── middleware/              ← Pre-processing functions
│   │   │   ├── validate.js          ← Validates request data
│   │   │   ├── errorHandler.js      ← Catches and formats errors
│   │   │   └── notFoundHandler.js   ← Handles 404s
│   │   │
│   │   └── utils/
│   │       └── validationSchemas.js ← Rules for valid data (Joi schemas)
│   │
│   ├── .env                         ← Environment variables (secrets!)
│   └── package.json                 ← Dependencies and scripts
│
└── frontend/                         ← Client-side code (React)
    ├── src/
    │   ├── main.jsx                 ← 🚀 ENTRY POINT - React starts here
    │   ├── App.jsx                  ← Root component (routing setup)
    │   │
    │   ├── pages/                   ← Full page components
    │   │   ├── GameBoardPage.jsx    ← 🎮 Main game interface
    │   │   ├── GameManagementPage.jsx ← List/manage games
    │   │   ├── GameEditorPage.jsx   ← Create/edit games
    │   │   ├── DashboardPage.jsx    ← Home page
    │   │   ├── FriendsPage.jsx      ← Social features
    │   │   └── auth/
    │   │       ├── LoginPage.jsx
    │   │       ├── RegisterPage.jsx
    │   │       └── ForgotPasswordPage.jsx
    │   │
    │   ├── components/              ← Reusable pieces
    │   │   ├── game/
    │   │   │   ├── GameBoard.jsx    ← The 6x5 grid
    │   │   │   ├── GameCard.jsx     ← Individual clue card
    │   │   │   ├── QuestionModal.jsx ← Pop-up for questions
    │   │   │   ├── ScorePanel.jsx   ← Score display
    │   │   │   ├── PlayerSetup.jsx  ← Add players form
    │   │   │   └── HostControlPanel.jsx ← Game controls
    │   │   │
    │   │   ├── layout/
    │   │   │   ├── Layout.jsx       ← Page wrapper
    │   │   │   └── Header.jsx       ← Top navigation
    │   │   │
    │   │   ├── common/
    │   │   │   └── LoadingSpinner.jsx
    │   │   │
    │   │   └── auth/
    │   │       └── ProtectedRoute.jsx ← Auth guard
    │   │
    │   ├── context/                 ← Shared state (React Context)
    │   │   ├── AuthContext.jsx      ← User login state
    │   │   └── GameContext.jsx      ← Game data state
    │   │
    │   ├── api/                     ← Backend communication
    │   │   ├── client.js            ← Axios config (base URL, headers)
    │   │   ├── index.js             ← Exports all APIs
    │   │   ├── gameApi.js           ← Game endpoints
    │   │   ├── sessionApi.js        ← Session endpoints
    │   │   ├── authApi.js           ← Auth endpoints
    │   │   ├── friendApi.js
    │   │   ├── shareApi.js
    │   │   └── userApi.js
    │   │
    │   └── styles/                  ← CSS files
    │       └── *.css
    │
    ├── index.html                   ← HTML shell (React renders into this)
    ├── vite.config.js               ← Build tool configuration
    └── package.json                 ← Dependencies and scripts
```

### File Relationship Diagram

```
┌───────────────────────────────────────────────────────────────┐
│                    HOW FILES WORK TOGETHER                    │
└───────────────────────────────────────────────────────────────┘

BACKEND FLOW
════════════

app.js  ──registers──>  routes/gameRoutes.js
                            │
                            │ maps URL to
                            ↓
                       controllers/gameController.js
                            │
                            │ calls
                            ↓
                       services/gameService.js
                            │
                            │ uses
                            ↓
                       @prisma/client (database)


FRONTEND FLOW
═════════════

main.jsx  ──renders──>  App.jsx  ──provides routing──>  pages/GameBoardPage.jsx
                                                              │
                                                              │ uses
                                                              ↓
                                                         components/game/GameBoard.jsx
                                                              │
                                                              │ uses
                                                              ↓
                                                         api/sessionApi.js
                                                              │
                                                              │ calls
                                                              ↓
                                                         BACKEND API
```

### Import Relationships

Understanding **who imports who** is crucial:

```javascript
// Example: How GameBoardPage.jsx connects to everything

// 1. Import React hooks
import { useState, useEffect } from 'react'

// 2. Import routing
import { useParams, useNavigate } from 'react-router-dom'

// 3. Import context (shared state)
import { useGame } from '../context/GameContext'

// 4. Import API functions
import { getSession, submitAnswer } from '../api/sessionApi'

// 5. Import child components
import GameBoard from '../components/game/GameBoard'
import ScorePanel from '../components/game/ScorePanel'
import QuestionModal from '../components/game/QuestionModal'

// Now this page can use all of these!
```

**Key insight**: Files import from "lower" layers, never the other way around:
- Pages import components ✓
- Components import API functions ✓
- API functions import client config ✓
- But components never import pages ✗

---

## 6. Build Order & Learning Roadmap

If you were building this from scratch, here's the logical order and why:

### Phase 1: Foundation (Week 1-2 for a beginner)

#### Step 1.1: Database Schema First
**File**: `backend/prisma/schema.prisma`

**Why start here?**
- Data structure drives everything else
- Hard to change later
- Forces you to think about what you're building

**What you learn**:
- Data modeling
- Relationships (one-to-many, foreign keys)
- Database design principles

**Analogy**: You wouldn't build a house without knowing how many rooms it needs.

---

#### Step 1.2: Backend Foundation
**Files to build in order**:
1. `backend/src/config/database.js` - Connect to database
2. `backend/src/app.js` - Basic Express server
3. `backend/src/middleware/errorHandler.js` - Catch errors
4. `backend/src/middleware/notFoundHandler.js` - Handle 404s

**Why this order?**
- You need database connection before you can query
- You need a server before you can add routes
- Middleware catches errors from all routes, so build it early

**What you learn**:
- How Node.js servers work
- Express middleware pattern
- Error handling

---

#### Step 1.3: First CRUD Resource (Games)
**Files to build in order**:
1. `backend/src/services/gameService.js` - Database operations
2. `backend/src/controllers/gameController.js` - HTTP handlers
3. `backend/src/routes/gameRoutes.js` - URL mappings
4. `backend/src/utils/validationSchemas.js` - Validation rules
5. `backend/src/middleware/validate.js` - Validation middleware

**Why games first?**
- Simplest resource (no complex relationships yet)
- You'll learn the pattern once, then repeat for other resources

**What you learn**:
- CRUD operations (Create, Read, Update, Delete)
- Layered architecture (routes → controllers → services)
- Input validation
- RESTful API design

**Test it**: Use Postman or curl to create a game

---

### Phase 2: Complete Backend (Week 3-4)

#### Step 2.1: Add Remaining Resources
Build in this order (each follows the same pattern as games):
1. Categories (depends on Games)
2. Questions (depends on Categories)
3. Sessions (depends on Games)
4. Players (depends on Sessions)

**Why this order?**
- Each resource depends on the previous one
- You're learning by repetition - same pattern, new data

**What you learn**:
- Working with relationships
- Cascade deletes
- Data integrity

---

#### Step 2.2: Complex Session Logic
**File**: `backend/src/services/sessionService.js`

**Why after basic CRUD?**
- Needs all the pieces to be in place
- Most complex logic in the app
- Handles scoring, answer validation, state management

**What you learn**:
- Complex business logic
- Transactions
- State machines (WAITING → IN_PROGRESS → COMPLETED)

---

### Phase 3: Frontend Foundation (Week 5-6)

#### Step 3.1: React Setup & Routing
**Files to build**:
1. `frontend/src/main.jsx` - Entry point
2. `frontend/src/App.jsx` - Root component with routing
3. `frontend/src/components/layout/Layout.jsx` - Page wrapper
4. `frontend/src/components/layout/Header.jsx` - Navigation

**Why start here?**
- Need routing before you can build pages
- Layout wraps all pages, so build it first

**What you learn**:
- React basics (components, JSX)
- React Router
- Component composition

---

#### Step 3.2: API Layer
**Files to build**:
1. `frontend/src/api/client.js` - Axios configuration
2. `frontend/src/api/gameApi.js` - Game endpoints
3. `frontend/src/api/sessionApi.js` - Session endpoints

**Why before UI?**
- UI needs data from API
- Test API functions independently first

**What you learn**:
- HTTP requests with Axios
- Async/await
- API abstraction

---

#### Step 3.3: Context (State Management)
**Files to build**:
1. `frontend/src/context/AuthContext.jsx` - User state
2. `frontend/src/context/GameContext.jsx` - Game state

**Why before pages?**
- Pages will need to read/update this shared state
- Easier to build context first, then consume it

**What you learn**:
- React Context API
- Global state management
- Custom hooks (useAuth, useGame)

---

### Phase 4: Core Features (Week 7-9)

#### Step 4.1: Game Management Pages
**Files to build in order**:
1. `frontend/src/pages/GameManagementPage.jsx` - List games
2. `frontend/src/pages/GameEditorPage.jsx` - Create/edit games

**Why these first?**
- Need games before you can play them
- Simpler than gameplay page
- Forms teach you controlled components

**What you learn**:
- React forms
- CRUD in UI
- Lists and keys
- Conditional rendering

---

#### Step 4.2: Game Board Components
**Files to build in order**:
1. `frontend/src/components/game/GameCard.jsx` - Individual card
2. `frontend/src/components/game/GameBoard.jsx` - Grid of cards
3. `frontend/src/components/game/ScorePanel.jsx` - Scores display
4. `frontend/src/components/game/PlayerSetup.jsx` - Add players
5. `frontend/src/components/game/QuestionModal.jsx` - Question popup
6. `frontend/src/components/game/HostControlPanel.jsx` - Controls

**Why this order?**
- Small to large (card → board)
- Each builds on the previous

**What you learn**:
- Component reusability
- Props passing
- Event handling
- Modals/dialogs

---

#### Step 4.3: Game Board Page (The Big One!)
**File**: `frontend/src/pages/GameBoardPage.jsx`

**Why last?**
- Uses ALL the components you built
- Most complex state management
- Orchestrates the entire game

**What you learn**:
- Complex state management
- Multiple useEffects
- Component composition
- Real-time updates

---

### Phase 5: Polish (Week 10+)

#### Authentication, Social Features, Styling
- Auth pages (Login, Register)
- Protected routes
- Friends system
- Sharing features
- CSS polish

**Why last?**
- Core functionality works first
- These are enhancements
- Easier to add once you understand the system

---

### Learning Priorities for Beginners

**Focus on understanding these FIRST**:
1. ✅ How a request flows from browser to database and back
2. ✅ What each layer does (routes, controllers, services)
3. ✅ How React components render and re-render
4. ✅ How props vs state work
5. ✅ Async/await and Promises

**Come back to these LATER**:
- ⏸️ Advanced Prisma features
- ⏸️ Complex validation patterns
- ⏸️ Performance optimization
- ⏸️ Authentication internals

---

## 7. Key Concepts You'll Learn

### JavaScript Concepts

#### 1. **Async/Await**
```javascript
// You'll see this EVERYWHERE in this codebase
async function getGame(id) {
  const game = await gameService.findById(id)  // Wait for database
  return game
}
```
**Why it matters**: Network and database operations take time. Async/await lets you wait for them without freezing the app.

---

#### 2. **Destructuring**
```javascript
// You'll see this in almost every file
const { title, description } = req.body

// Instead of:
const title = req.body.title
const description = req.body.description
```
**Why it matters**: Cleaner code, less repetition

---

#### 3. **Arrow Functions**
```javascript
// Traditional function
function handleClick(event) { }

// Arrow function (you'll see this more)
const handleClick = (event) => { }
```
**Why it matters**: Shorter syntax, different `this` behavior (important in React)

---

#### 4. **Spread Operator**
```javascript
// You'll see this in React setState
setPlayers([...players, newPlayer])  // Add to array without mutating

// Copying objects
const updatedGame = { ...game, title: 'New Title' }
```
**Why it matters**: Immutability - don't change original data, create new copies

---

### React Concepts

#### 1. **Components**
```javascript
// A component is just a function that returns JSX
function GameCard({ question, onClick }) {
  return <div onClick={onClick}>{question.clue}</div>
}
```
**Why it matters**: Everything in React is components

---

#### 2. **Props**
```javascript
// Parent passes data down to child
<GameCard question={myQuestion} onClick={handleClick} />

// Child receives it as props
function GameCard({ question, onClick }) {
  // Can use question and onClick here
}
```
**Why it matters**: How components communicate (parent → child)

---

#### 3. **State**
```javascript
// State is data that changes over time
const [score, setScore] = useState(0)

// Update state
setScore(score + 100)  // Component re-renders with new score
```
**Why it matters**: Makes UI reactive to data changes

---

#### 4. **Effects**
```javascript
// Run code when component mounts or when dependencies change
useEffect(() => {
  fetchGameData()  // Fetch data when page loads
}, [])  // Empty array = run once on mount
```
**Why it matters**: Handling side effects (data fetching, subscriptions, etc.)

---

### Backend Concepts

#### 1. **Middleware**
```javascript
// Functions that run before your route handler
app.use(express.json())  // Parse JSON bodies
app.use(errorHandler)    // Catch errors

// Custom middleware
const validate = (schema) => (req, res, next) => {
  // Validate req.body against schema
  // If valid: next()
  // If invalid: send error
}
```
**Why it matters**: Reusable logic that runs for many routes

---

#### 2. **Routes vs Controllers vs Services**
```javascript
// ROUTE: Maps URL to controller
router.get('/games/:id', gameController.getById)

// CONTROLLER: Handles HTTP
async getById(req, res) {
  const game = await gameService.findById(req.params.id)
  res.json(game)
}

// SERVICE: Business logic + database
async findById(id) {
  return await prisma.game.findUnique({ where: { id } })
}
```
**Why it matters**: Separation of concerns - each layer has one job

---

#### 3. **Prisma ORM**
```javascript
// Instead of writing SQL:
// SELECT * FROM games WHERE id = 5

// You write:
await prisma.game.findUnique({
  where: { id: 5 }
})
```
**Why it matters**: Safer, easier database queries with TypeScript support

---

### Architecture Concepts

#### 1. **RESTful API**
```
GET    /api/games      → List all games
POST   /api/games      → Create a game
GET    /api/games/:id  → Get one game
PUT    /api/games/:id  → Update a game
DELETE /api/games/:id  → Delete a game
```
**Why it matters**: Standard way to design APIs everyone understands

---

#### 2. **MVC Pattern** (Model-View-Controller)
```
Model      = Services + Prisma (data)
View       = React Components (UI)
Controller = Express Controllers (glue between model and view)
```
**Why it matters**: Organized code is maintainable code

---

#### 3. **Client-Server Architecture**
```
Client (Frontend)  ←──HTTP──→  Server (Backend)  ←──SQL──→  Database
```
**Why it matters**: Foundation of all web apps

---

## Next Steps

This guide gives you the big picture. Now we'll go through **every single file** and add detailed comments explaining:
- What each line does
- Why it was written that way
- What concepts it demonstrates
- How it connects to other files

Ready to dive into the code? Let's start with the backend foundation!

