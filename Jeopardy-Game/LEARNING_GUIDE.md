# 🎓 Jeopardy Game - Complete Learning Guide

> **Your Learning Journey**: This guide will help you understand not just *what* the code does, but *why* it was built this way and *how* you can build similar projects yourself.

> **Accuracy note (verified against the code on 2026-10-06).** Parts of this guide were written for an
> earlier version of the app that had password/Google login and ran on PostgreSQL. The code in this
> repository does neither:
> - **Database:** `backend/prisma/schema.prisma:8-11` uses `provider = "sqlite"`, and the only applied
>   migration is `prisma/migrations/20260127214805_sqlite_init` (all 12 tables). The older
>   `prisma/migrations_postgres/` folder creates only 7 tables (no users, shares, friends) and is an
>   archive, not a working path. This snapshot has no `backend/.env.example`; create `backend/.env`
>   with `DATABASE_URL="file:./dev.db"` (a `postgresql://` URL is rejected for a SQLite datasource).
> - **Identity:** there is no login. `frontend/src/main.jsx:12` mounts `UserProvider` (username-only
>   profiles), `frontend/src/api/client.js:19-22` sends the stored id as `X-User-Id`, and
>   `backend/src/middleware/requireUser.js:3-27` trusts that header. `AuthContext.jsx`, `authApi.js`,
>   `components/auth/ProtectedRoute.jsx`, and `pages/auth/*` are leftover files: nothing mounts or routes
>   them, and the backend has no `/api/auth` routes (`backend/src/app.js:60-67`).
>
> Sections below are corrected where they named those files. Section 8 lists verified bugs and
> design weaknesses worth studying.

---

## Table of Contents
1. [System Architecture Overview](#1-system-architecture-overview)
2. [The Problem This Solves](#2-the-problem-this-solves)
3. [Major Components Explained](#3-major-components-explained)
4. [How Data Flows Through the System](#4-how-data-flows-through-the-system)
5. [Folder Structure & File Relationships](#5-folder-structure--file-relationships)
6. [Build Order & Learning Roadmap](#6-build-order--learning-roadmap)
7. [Key Concepts You'll Learn](#7-key-concepts-youll-learn)
8. [Verified Weaknesses and Practice](#8-verified-weaknesses-and-practice)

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
│  React App       │◄────────────►│  Express API     │◄─────►│  SQLite      │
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
- `GameBoardPage.jsx` - The main game board (most important page), route `play/:sessionId`
- `GameSetupPage.jsx` - Add players and create the session, route `setup/:gameId`
- `GameEditorPage.jsx` - Create or edit games, plus sharing (`games/new`, `games/:gameId/edit`)
- `MyGamesPage.jsx`, `SharedGamesPage.jsx`, `PublicGamesPage.jsx` - Game lists
- `DashboardPage.jsx` - Home page once a profile exists
- `FriendsPage.jsx`, `ProfilePage.jsx`, `AdminPage.jsx` - Social, profile, and whitelist admin

The route table is `frontend/src/App.jsx:19-81`. `GameManagementPage.jsx` and `pages/auth/*` exist on
disk but no route renders them.

##### **Components** (`frontend/src/components/`)
Reusable pieces that pages are built from. Like LEGO blocks.

```
components/
├── game/              ← Game-specific pieces
│   ├── GameBoard.jsx       - The 6x5 grid of questions
│   ├── GameCard.jsx        - A game's summary card in the game lists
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
└── user/              ← Profile guard
    └── RequireUser.jsx     - Sends visitors without a profile away from protected pages
```

(`components/auth/ProtectedRoute.jsx` is an unused leftover from the login-based version.)

##### **Context** (`frontend/src/context/`)
Shared state that many components need. Like a bulletin board everyone can read.
- `UserContext.jsx` - Which local profile is active? Reads/writes `userId` in localStorage.
- `GameContext.jsx` - Current game data, session data, scores
- `AuthContext.jsx` - Unused leftover (token-based login); `main.jsx` never mounts it.

##### **API Layer** (`frontend/src/api/`)
Functions that talk to the backend. Like a phone to call the kitchen.
- `client.js` - Base configuration (like saving the phone number)
- `gameApi.js` - Game-related calls (create, edit, delete games)
- `sessionApi.js` - Active gameplay calls (start game, answer question)
- `friendApi.js`, `shareApi.js`, `userApi.js` - Social features
- `adminApi.js` - Whitelist admin calls (sent with `X-Admin-Key`)
- `authApi.js` - Unused leftover: it calls `/auth/*` endpoints the backend does not have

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
// Real lines from backend/src/routes/gameRoutes.js:14-26
router.get('/', requireUser, gameController.getMyGames);
router.get('/public', gameController.getPublicGames);
router.get('/:id', optionalUser, gameController.getGameById);
router.post('/', requireUser, validate(gameSchema), gameController.createGame);
```

Notice the middleware chain: `requireUser` (401 without a valid `X-User-Id`), then optional `validate`,
then the controller.

Files (8 routers, mounted in `backend/src/app.js:60-67`):
- `gameRoutes.js` - Game CRUD, categories, sharing
- `sessionRoutes.js` - Active gameplay endpoints (no `requireUser` on any of them)
- `categoryRoutes.js`, `questionRoutes.js` - Board content edits
- `playerRoutes.js` - Player management
- `userRoutes.js`, `friendRoutes.js` - Profiles and friends
- `adminRoutes.js` - Public-publishing whitelist (guarded by `requireAdmin`)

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
2. Apply business rules (e.g., "only the owner may share a game": `assertIsOwner` in
   `gameService.js:308-325`; "a question can be resolved once per session": `sessionService.js:189-191`)
3. Return data to the controller

Files:
- `gameService.js` - Game CRUD, permissions (`buildGamePermissions`, `assertCanEditGame`)
- `sessionService.js` - Session management, scoring, answered-question tracking
- `categoryService.js`, `questionService.js`, `playerService.js`
- `userService.js`, `friendService.js` - Profiles, friend requests, friendship checks

##### **Middleware** (`backend/src/middleware/`)
Functions that run before controllers. Like quality checks before serving food.

- `requireUser.js` - `requireUser` (401 unless `X-User-Id` names a real user) and `optionalUser`
- `requireAdmin.js` - Compares `X-Admin-Key` with `ADMIN_KEY`
- `validate.js` - Check if incoming data is valid
- `errorHandler.js` - Catch errors and format responses
- `notFoundHandler.js` - Handle requests to non-existent routes

##### **Config & Utils**
- `config/database.js` - Database connection setup
- `utils/validationSchemas.js` - Rules for valid data (using Joi)

---

### 3.3 Database (SQLite + Prisma)

**What it is**: Permanent storage for all game data

**Built with**:
- SQLite (a single database file; `schema.prisma:8-11`)
- Prisma (ORM - Object Relational Mapping tool)

The diagram below shows the gameplay core only. The schema has 12 models; the other five are `User`,
`GameShare`, `FriendRequest`, `Friendship`, and `SessionQuestion` (which records each question a
session has answered or skipped, `schema.prisma:206-217`).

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

   📍 File: GameBoard.jsx:40-44
   ↓
   the cell's onClick calls the onQuestionSelect prop from the page

2. REACT EVENT HANDLER
   ═══════════════════
   📍 File: GameBoardPage.jsx:49-51

   const handleQuestionSelect = (question) => {
     actions.selectQuestion(question);   // GameContext reducer action
   };
   ↓

3. MODAL DISPLAYS
   ═══════════════
   📍 File: QuestionModal.jsx

   Shows the clue; the HOST reads the players' spoken answers and
   clicks "correct" or "incorrect" for a player. Nobody types an answer.
   ↓

4. HOST JUDGES THE ANSWER
   ══════════════════════
   📍 File: GameBoardPage.jsx:62-78 (handleCorrectAnswer)
   ↓

5. API CALL TO BACKEND
   ═══════════════════
   📍 File: GameBoardPage.jsx:67-71 via frontend/src/api/sessionApi.js:26-27

   sessionApi.submitAnswer(sessionId, {
     playerId,
     questionId: question.id,
     isCorrect: true      // decided by the host, trusted by the server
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

   📍 submitAnswer, sessionService.js:153-240
   - Reject unless the session exists and is WAITING or IN_PROGRESS
     (assertSessionActive, lines 22-29); flip WAITING → IN_PROGRESS
   - Read question, player, and any SessionQuestion row (lines 167-183)
   - Reject if the question is not in this session's game, the player
     is not active here, or the question was already resolved (185-191)
   - Points = +pointValue if correct, -pointValue if wrong (193)
   - Mark the question ANSWERED only when correct (215-232)
   ↓

10. DATABASE OPERATIONS
    ═══════════════════
    📍 prisma.$transaction(operations), sessionService.js:234

    One transaction runs, in order:
      answerAttempt.create   (the attempt record)
      player.update          (score: { increment: pointsAwarded })
      sessionQuestion.upsert (only when isCorrect)
    ↓

11. RESPONSE BACK TO FRONTEND
    ══════════════════════════
    sessionController.js:117 sends:
    {
      success: true,
      data: { answerAttempt, player, pointsAwarded }
    }

    ↓ HTTP Response crosses network ↓

12. FRONTEND UPDATES STATE
    ═══════════════════════
    📍 File: GameBoardPage.jsx:73-74

    - actions.updateScore(playerId, question.pointValue)
      (the page recomputes the score locally; it ignores the
       server's returned player)
    - handleCloseQuestion() marks the question answered and closes the modal
    ↓

13. UI RE-RENDERS
    ═════════════
    React automatically updates:
    - ScorePanel shows new score: 1200
    - GameBoard grays out the answered cell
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
│   │   ├── schema.prisma            ← Database blueprint (12 models, SQLite)
│   │   ├── migrations/              ← The live SQLite migration
│   │   ├── migrations_postgres/     ← Archived 7-table Postgres migration (not used)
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
│   │   │   ├── categoryRoutes.js, questionRoutes.js, playerRoutes.js
│   │   │   └── userRoutes.js, friendRoutes.js, adminRoutes.js
│   │   │
│   │   ├── controllers/             ← Request handlers (like waiters)
│   │   │   ├── gameController.js    ← Handles game-related requests
│   │   │   ├── sessionController.js ← Handles session-related requests
│   │   │   └── one controller per remaining router (8 in total)
│   │   │
│   │   ├── services/                ← Business logic (like chefs)
│   │   │   ├── gameService.js       ← Game operations + permission checks
│   │   │   ├── sessionService.js    ← Complex game logic
│   │   │   └── category/question/player/user/friendService.js
│   │   │                              (no adminService: adminController uses userService)
│   │   │
│   │   ├── middleware/              ← Pre-processing functions
│   │   │   ├── requireUser.js       ← Resolves X-User-Id into req.user
│   │   │   ├── requireAdmin.js      ← Checks X-Admin-Key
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
    │   ├── pages/                   ← Full page components (12 routed in App.jsx)
    │   │   ├── GameBoardPage.jsx    ← 🎮 Main game interface
    │   │   ├── GameSetupPage.jsx    ← Add players, create session
    │   │   ├── GameEditorPage.jsx   ← Create/edit games
    │   │   ├── DashboardPage.jsx    ← Home page
    │   │   ├── FriendsPage.jsx      ← Social features
    │   │   ├── GameManagementPage.jsx ← Unrouted leftover
    │   │   └── auth/                ← Unrouted leftovers from the login version
    │   │       ├── LoginPage.jsx
    │   │       ├── RegisterPage.jsx
    │   │       └── ForgotPasswordPage.jsx
    │   │
    │   ├── components/              ← Reusable pieces
    │   │   ├── game/
    │   │   │   ├── GameBoard.jsx    ← The 6x5 grid
    │   │   │   ├── GameCard.jsx     ← Game summary card (list pages)
    │   │   │   ├── QuestionModal.jsx ← Pop-up for questions
    │   │   │   ├── ScorePanel.jsx   ← Score display
    │   │   │   ├── PlayerSetup.jsx  ← Unused (GameSetupPage has its own form)
    │   │   │   └── HostControlPanel.jsx ← Game controls
    │   │   │
    │   │   ├── layout/
    │   │   │   ├── Layout.jsx       ← Page wrapper
    │   │   │   └── Header.jsx       ← Top navigation
    │   │   │
    │   │   ├── common/
    │   │   │   └── LoadingSpinner.jsx
    │   │   │
    │   │   ├── user/
    │   │   │   └── RequireUser.jsx  ← Profile guard (redirects to /profile)
    │   │   └── auth/
    │   │       └── ProtectedRoute.jsx ← Unused leftover
    │   │
    │   ├── context/                 ← Shared state (React Context)
    │   │   ├── UserContext.jsx      ← Active local profile
    │   │   ├── GameContext.jsx      ← Game data state
    │   │   └── AuthContext.jsx      ← Unused leftover (never mounted)
    │   │
    │   ├── api/                     ← Backend communication
    │   │   ├── client.js            ← Axios config (base URL, headers)
    │   │   ├── index.js             ← Exports all APIs
    │   │   ├── gameApi.js           ← Game endpoints
    │   │   ├── sessionApi.js        ← Session endpoints
    │   │   ├── authApi.js           ← Unused leftover (backend has no /auth)
    │   │   ├── adminApi.js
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
                                                         │                │
                                                 renders │                │ calls
                                                         ↓                ↓
                                     components/game/GameBoard.jsx   api/sessionApi.js
                                     (props only, no API calls)           │
                                                                          ↓
                                                                     BACKEND API
```

Only pages and contexts import from `api/`; no file under `components/` does (check:
`grep -rln "from '../../api" frontend/src/components` prints nothing).

### Import Relationships

Understanding **who imports who** is crucial:

```javascript
// The real imports, GameBoardPage.jsx:1-10

import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { sessionApi } from '../api';                 // barrel file api/index.js
import { useGame } from '../context/GameContext';
import GameBoard from '../components/game/GameBoard';
import ScorePanel from '../components/game/ScorePanel';
import QuestionModal from '../components/game/QuestionModal';
import HostControlPanel from '../components/game/HostControlPanel';
import LoadingSpinner from '../components/common/LoadingSpinner';
import './GameBoardPage.css';
```

**Key insight**: Files import from "lower" layers, never the other way around:
- Pages import components ✓
- Pages and contexts import API objects ✓ (components here stay presentational)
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
1. `frontend/src/context/UserContext.jsx` - Active profile (`useUser`, line 77)
2. `frontend/src/context/GameContext.jsx` - Game state (`useGame`, line 193)

**Why before pages?**
- Pages will need to read/update this shared state
- Easier to build context first, then consume it

**What you learn**:
- React Context API
- Global state management
- Custom hooks (useUser, useGame)

---

### Phase 4: Core Features (Week 7-9)

#### Step 4.1: Game Management Pages
**Files to build in order**:
1. `frontend/src/pages/MyGamesPage.jsx` - List your games (uses `GameCard`)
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
1. `frontend/src/components/game/GameBoard.jsx` - Category columns of clickable value cells
2. `frontend/src/components/game/ScorePanel.jsx` - Scores display
3. `frontend/src/components/game/QuestionModal.jsx` - Clue popup with host judging buttons
4. `frontend/src/components/game/HostControlPanel.jsx` - Controls

(`GameCard.jsx` belongs to the game-list pages in Step 4.1; `PlayerSetup.jsx` is not imported anywhere.)

**Why this order?**
- Small to large (board → modal → controls)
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

#### Profiles, Social Features, Styling
- Profile page and the `RequireUser` guard (no passwords in this version)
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
- ⏸️ Real authentication (this app has none; see section 8)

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
function ClueCell({ question, onClick }) {
  return <div onClick={onClick}>{question.pointValue}</div>
}
```
**Why it matters**: Everything in React is components

---

#### 2. **Props**
```javascript
// Parent passes data down to child
<ClueCell question={myQuestion} onClick={handleClick} />

// Child receives it as props
function ClueCell({ question, onClick }) {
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

## 8. Verified Weaknesses and Practice

Each item below was checked against the code on 2026-10-06. They are good material for a code
review discussion because each has a concrete fix and a clear trade-off.

| # | Finding | Evidence | Why it matters |
|---|---------|----------|----------------|
| 1 | The API client never unwraps the `{ success, data }` envelope | `frontend/src/api/client.js:34` returns `response` unchanged; controllers send `{ success: true, data }` (e.g. `userController.js:11`); pages then read `response.data` (e.g. `context/UserContext.jsx:34-35` stores `response.data.id`, which is `undefined`) | Every page receives the envelope, not the payload. The related copy of this app in elirc/curse unwraps with `(response) => response.data`. |
| 2 | Identity is a client-chosen header | `requireUser.js:3-27` trusts `X-User-Id`; user ids are autoincrement integers (`schema.prisma`, `User.id`) | Anyone can act as user 1, 2, 3... with `curl -H "X-User-Id: 1"`. Fine for a party game on a LAN; not acceptable once games are private. |
| 3 | Gameplay routes have no identity check | `sessionRoutes.js` and `playerRoutes.js` never use `requireUser` | Anyone who can reach the API can change scores in any session (`PUT /api/sessions/:id/score`). |
| 4 | Private game content leaks through side doors | `getGameById` enforces `canView` (`gameService.js:99-110`), but `GET /api/questions/:id` (`questionRoutes.js:12`, `questionService.js:11-18`) and `POST /api/sessions` (`sessionService.js:43-75`, which returns every question with its answer) only check that the row exists | Authorization must be enforced on every path to the data, not only on the main read. |
| 5 | Shared editors can soft-delete | `deleteGame` requires the owner (`gameService.js:188-195`), but `updateGame` accepts `isActive` from any editor (`gameService.js:159-185`, note line 162) | Two routes reach the same state change with different rules. |
| 6 | A correct answer can be awarded twice | `submitAnswer` checks for an existing `SessionQuestion` (`sessionService.js:167-191`) and later writes it with `upsert` (`sessionService.js:217`) in a second transaction (`:234`) | Two concurrent "correct" requests both pass the check; `upsert` updates instead of failing, so both players get the points. A plain `create` would let the `@@unique([sessionId, questionId])` constraint reject the second one. |
| 7 | The admin key lives in localStorage and is compared with `!==` | `pages/AdminPage.jsx:19`, `api/client.js:23-26`, `requireAdmin.js:12` | Any XSS can read it; `crypto.timingSafeEqual` is the usual comparison for secrets. |
| 8 | The app cannot be imported by a test without starting a server | `app.js:83-86` calls `app.listen` at module load, then `module.exports = app` (`:88`) | Supertest (already in `devDependencies`) works best with an exported app and a separate `server.js` that listens. |

### Practice (no install needed for the checks)

**1. Prove finding 1 from source.** Goal: show that the envelope reaches the pages.
**Check:** `grep -n "(response) =>" frontend/src/api/client.js` prints `34:    (response) => response,`, and
`grep -n "data: user" backend/src/controllers/userController.js` prints line 11. Then explain in one
sentence what `localStorage.getItem('userId')` contains after `createProfile` runs.

**2. Map every route to its guard.** Goal: build a table of all routes with their middleware.
**Check:** `grep -c "router\.\(get\|post\|put\|delete\)" backend/src/routes/*Routes.js` gives
admin 1, category 3, friend 6, game 11, player 3, question 3, session 10, user 3: 40 routes. Router-level
`router.use(requireUser)` / `router.use(requireAdmin)` guard all of friend and admin; `optionalUser` is
not a guard. Your count of routes with no guard should be 19 (game 2, question 1, player 3, session 10,
user 3).

**3. Design the fix for finding 6.** Goal: write the change you would make to `submitAnswer` so that the
second concurrent correct answer is rejected. Hint: replace the `upsert` with `create`; the existing
`errorHandler.js:12-16` already turns Prisma error `P2002` into a 409.
**Check:** your design must keep wrong answers repeatable (several players can be wrong on one clue),
so the `SessionQuestion` row is still written only when `isCorrect` is true.

This guide gives you the big picture. Now we'll go through **every single file** and add detailed comments explaining:
- What each line does
- Why it was written that way
- What concepts it demonstrates
- How it connects to other files

Ready to dive into the code? Let's start with the backend foundation!

