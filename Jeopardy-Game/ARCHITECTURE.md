# Jeopardy Game Architecture

This document describes the architecture of the Jeopardy web app, with the no-auth, friends, sharing, and admin-whitelisted public games requirements. Sections first written as "Target" are now implemented; everything below was re-verified against the code on 2026-10-06.

## Overview

The app is a React + Vite frontend backed by a Node.js/Express API and a SQLite database managed through Prisma (`backend/prisma/schema.prisma:8-11`; the 7-table Postgres migration in `prisma/migrations_postgres/` predates users and sharing and is not used). The system is split into two apps:

- `frontend/`: SPA UI, routing, and API client.
- `backend/`: REST API, data access, and gameplay logic.

## Goals

- No traditional authentication (no passwords, no OAuth).
- Lightweight user identity (username profile stored locally) to enable friends and sharing.
- Public games are only visible if the game owner is whitelisted by an admin.
- Admin can grant or revoke public publishing access for any user.

## Runtime Topology

- Browser (React) talks to Express API at `/api`.
- Express uses Prisma to read/write SQLite.

```
Browser (React) -> /api -> Express routes -> Services -> Prisma -> SQLite
```

## Frontend Architecture

### Entry and Routing

- `frontend/src/main.jsx`: App bootstrap, router, context providers.
- `frontend/src/App.jsx`: Route definitions and page wiring.

### State Management

- `GameContext`: session/gameplay state (current session, players, active question).
- `UserContext`: current user identity stored in localStorage, shared across pages (mounted in `main.jsx:12`).
- `AuthContext.jsx`, `api/authApi.js`, `components/auth/ProtectedRoute.jsx`, and `pages/auth/*` are leftovers from a login-based version; nothing mounts or routes them, and the backend has no `/api/auth` routes.

### API Client

- `frontend/src/api/client.js`: Axios client, base URL `/api`.
- Adds `X-User-Id` header when a local user is selected, and `X-Admin-Key` when one is saved.
- Known bug: the response interceptor (`client.js:34`) returns the whole Axios response, so callers that read `response.data` get the `{ success, data }` envelope rather than the payload.
- Exposes typed API wrappers in `frontend/src/api/*`.

### Key UI Pages

- `HomePage`: landing and quick actions.
- `DashboardPage`: summary of user-owned games and shared games.
- `GameEditorPage`: create/edit game grid, share permissions, and public toggle.
- `GameSetupPage`/`GameBoardPage`: gameplay flows.
- `FriendsPage`: search users, manage friend requests and friendships.

## Backend Architecture

### Entry

- `backend/src/app.js`: Express app with routes and middleware.

### Layers

- Routes: `backend/src/routes/*`
- Controllers: `backend/src/controllers/*`
- Services: `backend/src/services/*`
- Data access: `backend/src/config/database.js` (Prisma client)

### Middleware

- `requireUser.js`: `requireUser` (401 unless `X-User-Id` names an existing user) and `optionalUser`
- `requireAdmin.js`: compares `X-Admin-Key` with `ADMIN_KEY`
- `validate.js`: Joi request validation
- `errorHandler.js`: centralized error responses
- `notFoundHandler.js`: 404

## Data Model

Prisma models (high-level):

- `User`: id, username, avatarUrl?, createdAt, canPublishPublic (bool)
- `Game`: id, ownerId, title, description, isPublic, isActive
- `Category`: id, gameId, name, displayOrder
- `Question`: id, categoryId, clueText, answer, pointValue, isDailyDouble
- `GameShare`: id, gameId, userId, canEdit
- `FriendRequest`: id, senderId, receiverId, status
- `Friendship`: id, userId, friendId
- `GameSession`, `Player`, `Round`, `AnswerAttempt`: gameplay state
- `SessionQuestion`: one row per question a session has answered or skipped (`@@unique([sessionId, questionId])`)

## API Surface

All endpoints are under `/api`: 40 routes across 8 routers mounted in `backend/src/app.js:60-67`, plus `GET /api/health`.

### Users

- `GET /users/search?q=...` -> list users (for adding friends)
- `GET /users/:id` -> user profile
- `POST /users` -> create a local profile (username)

### Friends

- `GET /friends` -> list current user friends
- `GET /friends/requests` -> received/sent requests
- `POST /friends/request/:userId` -> send request
- `POST /friends/accept/:requestId` -> accept
- `POST /friends/decline/:requestId` -> decline
- `DELETE /friends/:friendId` -> remove

### Games

- `GET /games` -> current user's games
- `GET /games/shared` -> games shared with current user
- `GET /games/public` -> games owned by whitelisted users and marked public
- `GET /games/:id` -> game with categories/questions
- `POST /games` -> create game
- `PUT /games/:id` -> update game
- `DELETE /games/:id` -> soft-delete
- `POST /games/:id/categories` -> add category
- `POST /games/:id/shares` -> share with friend
- `GET /games/:id/shares` -> current shares
- `PUT /games/:id/shares/:shareId` -> update permissions

### Categories/Questions

- `PUT /categories/:id` -> update category
- `DELETE /categories/:id` -> delete category
- `POST /categories/:id/questions` -> add question
- `GET /questions/:id` -> read question (no identity check)
- `PUT /questions/:id` -> update question
- `DELETE /questions/:id` -> delete question

### Sessions

- `POST /sessions` -> create session
- `GET /sessions/:id` -> full session state
- `POST /sessions/:id/players` -> add player
- `DELETE /sessions/:id/players/:playerId` -> remove player
- `PUT /sessions/:id/start` -> start session
- `PUT /sessions/:id/select` -> select a question
- `POST /sessions/:id/answer` -> submit answer
- `POST /sessions/:id/skip` -> mark question skipped
- `PUT /sessions/:id/score` -> adjust score
- `PUT /sessions/:id/end` -> end session

None of the session routes use `requireUser`.

### Players

- `PUT /players/:id` -> update player
- `DELETE /players/:id` -> remove player
- `GET /players/:id/history` -> answer history

### Admin (Whitelist)

- `PUT /admin/users/:id/public-access` -> grant/revoke public publishing

Admin endpoints require `X-Admin-Key` header that matches `ADMIN_KEY` on the server.

## Key Flows

### Identity (No Auth)

1) User enters a username in the app.
2) Frontend creates/loads a `User` and stores `userId` in localStorage.
3) API requests include `X-User-Id` for context.

### Sharing

1) User adds friends (friend requests, accepts).
2) Game owner shares a game with a friend and sets permissions.
3) `GET /games/shared` shows shared games for the current user.

### Public Games

1) Admin grants `canPublishPublic` for a user via admin endpoint.
2) Game owner toggles `isPublic` in editor.
3) `GET /games/public` lists only public games from whitelisted owners.

## Local Development

- Backend: `npm install`, `npm run db:migrate`, `npm run db:seed`, `npm run dev`
- `DATABASE_URL` must be a SQLite URL such as `file:./dev.db` (`schema.prisma:8-11` reads it with `provider = "sqlite"`). This snapshot ships no `backend/.env.example`, so create `backend/.env` by hand.
- Frontend: `npm install`, `npm run dev`

Set `.env` in `backend/`:

- `DATABASE_URL=...`
- `ADMIN_KEY=...`
- `CORS_ORIGIN=http://localhost:5173`

## Testing

- Backend lists Jest and Supertest in `devDependencies` but has no tests. `app.js:83-88` calls `app.listen` at import time, so a Supertest suite would first need the app exported without listening.
- Frontend has no test setup, and this snapshot has no executable tests at all.
- Known gap without a test: `GameSetupPage.jsx:57` and `:69` build the new list from the `players` value captured at render (`setPlayers([...players, ...])`, `setPlayers(players.filter(...))`). If two add/remove requests resolve before a re-render, one change can be lost. The functional form `setPlayers((current) => ...)` avoids this.

## Roadmap

Done: no-auth identity, friends/share/public endpoints and UI, admin whitelist.

Remaining, in priority order (evidence in `LEARNING_GUIDE.md` section 8):

- Unwrap the response envelope in `client.js:34`.
- Put `requireUser` plus an ownership check on session and player routes, `GET /questions/:id`, and `POST /sessions`.
- Make `submitAnswer` reject a second correct answer by replacing the `SessionQuestion` upsert with a create.
- Add tests for key API routes and gameplay state.
