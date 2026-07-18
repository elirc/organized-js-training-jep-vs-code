# Jeopardy! Web Game

A full-stack Jeopardy game web application with a React frontend and Node.js/Express backend.

## Features

- Classic Jeopardy gameplay with 6 categories and 5 point values each
- Multi-player support with score tracking
- Game creation and editing
- Friend requests and game sharing
- Public games curated by admin-approved creators
- Responsive UI for desktop and tablet

## Tech Stack

### Backend
- Node.js + Express
- PostgreSQL
- Prisma ORM
- Joi validation

### Frontend
- React 18 + Vite
- React Router
- Axios
- Custom CSS design system

## Project Structure

```
jeopardy-game/
  backend/
    prisma/
      schema.prisma
      seed.js
    src/
      config/
      controllers/
      middleware/
      routes/
      services/
      utils/
      app.js
  frontend/
    src/
      api/
      components/
      context/
      pages/
      styles/
      App.jsx
      main.jsx
```

## Local Development

### Backend Setup

1. `cd backend`
2. `npm install`
3. Create `.env` from `.env.example` and set:
   - `DATABASE_URL=postgresql://...`
   - `ADMIN_KEY=your-admin-key`
4. Run migrations: `npm run db:migrate`
5. Seed data: `npm run db:seed`
6. Start API: `npm run dev`

API runs at `http://localhost:3001`

### Frontend Setup

1. `cd frontend`
2. `npm install`
3. Start app: `npm run dev`

App runs at `http://localhost:5173`

## No-Auth Profiles

This project uses lightweight profiles instead of full authentication.

- Create a profile in the UI (username only).
- The app stores `userId` in localStorage and sends it as `X-User-Id` on requests.

## Public Game Whitelist

Only admin-approved users can publish public games.

- Set `ADMIN_KEY` in the backend `.env`.
- Use the Admin page to grant or revoke public publishing access.
- Public games appear in `/games/public` only if the owner is whitelisted.

## Useful Scripts

### Backend
- `npm run dev` - dev server with hot reload
- `npm run start` - production server
- `npm run db:migrate` - Prisma migrations
- `npm run db:seed` - seed sample data
- `npm run db:studio` - Prisma Studio

### Frontend
- `npm run dev` - dev server
- `npm run build` - build for production
- `npm run preview` - preview production build

## Docs

See `ARCHITECTURE.md` for system overview, data model, and API contracts.
