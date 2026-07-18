# Jeopardy Game Architecture

This document describes the current and target architecture for the Jeopardy web app, with the no-auth, friends, sharing, and admin-whitelisted public games requirements.

## Overview

The app is a React + Vite frontend backed by a Node.js/Express API and a PostgreSQL database managed through Prisma. The system is split into two apps:

- `frontend/`: SPA UI, routing, and API client.
- `backend/`: REST API, data access, and gameplay logic.

## Goals (Target)

- No traditional authentication (no passwords, no OAuth).
- Lightweight user identity (username profile stored locally) to enable friends and sharing.
- Public games are only visible if the game owner is whitelisted by an admin.
- Admin can grant or revoke public publishing access for any user.

## Runtime Topology

- Browser (React) talks to Express API at `/api`.
- Express uses Prisma to read/write PostgreSQL.

```
Browser (React) -> /api -> Express routes -> Services -> Prisma -> PostgreSQL
```

## Frontend Architecture

### Entry and Routing

- `frontend/src/main.jsx`: App bootstrap, router, context providers.
- `frontend/src/App.jsx`: Route definitions and page wiring.

### State Management

- `GameContext`: session/gameplay state (current session, players, active question).
- `UserContext` (target): current user identity stored in localStorage, shared across pages.

### API Client

- `frontend/src/api/client.js`: Axios client, base URL `/api`.
- Adds `X-User-Id` header when a local user is selected.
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

- `validate.js`: Joi request validation
- `errorHandler.js`: centralized error responses
- `notFoundHandler.js`: 404

## Data Model (Target)

Prisma models (high-level):

- `User`: id, username, avatarUrl?, createdAt, canPublishPublic (bool)
- `Game`: id, ownerId, title, description, isPublic, isActive
- `Category`: id, gameId, name, displayOrder
- `Question`: id, categoryId, clueText, answer, pointValue, isDailyDouble
- `GameShare`: id, gameId, userId, canEdit
- `FriendRequest`: id, senderId, receiverId, status
- `Friendship`: id, userId, friendId
- `GameSession`, `Player`, `Round`, `AnswerAttempt`: gameplay state

## API Surface (Target)

All endpoints are under `/api`.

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
- `POST /categories/:id/questions` -> add question
- `PUT /questions/:id` -> update question
- `DELETE /questions/:id` -> delete question

### Sessions

- `POST /sessions` -> create session
- `GET /sessions/:id` -> full session state
- `POST /sessions/:id/players` -> add player
- `DELETE /sessions/:id/players/:playerId` -> remove player
- `PUT /sessions/:id/start` -> start session
- `POST /sessions/:id/answer` -> submit answer
- `POST /sessions/:id/skip` -> mark question skipped
- `PUT /sessions/:id/score` -> adjust score
- `PUT /sessions/:id/end` -> end session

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
- Frontend: `npm install`, `npm run dev`

Set `.env` in `backend/`:

- `DATABASE_URL=...`
- `ADMIN_KEY=...`
- `CORS_ORIGIN=http://localhost:5173`

## Testing

- Backend has Jest and Supertest configured but no tests yet.
- Frontend has no test setup yet.

## Roadmap

- Implement no-auth user identity + header-based context.
- Build friends/share/public endpoints and UI wiring.
- Add admin whitelist flow.
- Add tests for key API routes and gameplay state.
