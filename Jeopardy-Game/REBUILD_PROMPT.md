# Jeopardy Game - Rebuild Prompt (Convex DB)

Use this prompt to rebuild the Jeopardy game from scratch with Convex as the backend/database.

---

## PROJECT OVERVIEW

Build a full-stack **Jeopardy-style trivia game** web application. The app allows users to **create custom Jeopardy games** with categories and questions, **play them live** with multiple players (on one screen, host-controlled), and **share games** with friends. Think of it as a "Jeopardy game maker and player."

**Tech Stack:**
- **Frontend:** React 18 + Vite + React Router v6
- **Backend/Database:** Convex (replaces Express + Prisma + SQLite)
- **Styling:** Vanilla CSS with CSS custom properties (design token system)
- **No additional UI libraries** - all components are custom-built

**Key Architectural Shift:** The original app used a traditional REST API (Express) with Prisma ORM talking to SQLite. With Convex, the backend becomes Convex functions (queries, mutations, actions) and the frontend uses Convex's React hooks for real-time data. There is no separate Express server.

---

## DATA MODEL

Define these tables in `convex/schema.ts`. All IDs are Convex `Id<"tableName">` types.

### Core Game Content

**users**
- `username`: string (unique - enforce via index)
- `avatarUrl`: string (optional)
- `canPublishPublic`: boolean (default: false) - admin-granted permission to make games public
- `createdAt`: number (timestamp)

**games**
- `ownerId`: Id<"users">
- `title`: string
- `description`: string (optional)
- `isActive`: boolean (default: true) - soft delete flag
- `isPublic`: boolean (default: false) - publicly browsable
- `createdAt`: number
- `updatedAt`: number

**categories**
- `gameId`: Id<"games">
- `name`: string
- `displayOrder`: number (0-5, for column ordering)
- `createdAt`: number
- `updatedAt`: number

**questions**
- `categoryId`: Id<"categories">
- `clueText`: string - the clue shown to players
- `answer`: string - the correct response
- `pointValue`: number - (200, 400, 600, 800, 1000)
- `isDailyDouble`: boolean (default: false)
- `createdAt`: number
- `updatedAt`: number

### Gameplay / Sessions

**gameSessions**
- `gameId`: Id<"games">
- `status`: string - "WAITING" | "IN_PROGRESS" | "COMPLETED"
- `startedAt`: number
- `endedAt`: number (optional)

**players**
- `sessionId`: Id<"gameSessions">
- `name`: string
- `score`: number (default: 0, can go negative)
- `displayOrder`: number (1-6)
- `isActive`: boolean (default: true) - soft delete
- `color`: string - auto-assigned hex color from palette: ["#E5B80B", "#3B82F6", "#EF4444", "#10B981", "#8B5CF6", "#F97316"]
- `createdAt`: number

**rounds**
- `sessionId`: Id<"gameSessions">
- `roundType`: string - "JEOPARDY" | "DOUBLE_JEOPARDY" | "FINAL_JEOPARDY"
- `isComplete`: boolean (default: false)
- `createdAt`: number

**answerAttempts**
- `playerId`: Id<"players">
- `questionId`: Id<"questions">
- `response`: string (optional) - what the player said
- `isCorrect`: boolean
- `pointsAwarded`: number (positive if correct, negative if wrong)
- `attemptedAt`: number

**sessionQuestions**
- `sessionId`: Id<"gameSessions">
- `questionId`: Id<"questions">
- `status`: string - "ANSWERED" | "SKIPPED"
- `createdAt`: number
- Unique constraint: one record per (sessionId, questionId)

### Social / Sharing

**gameShares**
- `gameId`: Id<"games">
- `userId`: Id<"users">
- `canEdit`: boolean (default: false) - view-only vs edit permission
- `createdAt`: number
- Unique constraint: one record per (gameId, userId)

**friendRequests**
- `senderId`: Id<"users">
- `receiverId`: Id<"users">
- `status`: string - "PENDING" | "ACCEPTED" | "DECLINED"
- `createdAt`: number
- `updatedAt`: number
- Unique constraint: one record per (senderId, receiverId)

**friendships**
- `userId`: Id<"users">
- `friendId`: Id<"users">
- `createdAt`: number
- Unique constraint: one record per (userId, friendId)
- **Important:** When a friend request is accepted, TWO friendship records are created (one in each direction) so lookups are simple: query where userId = currentUser

### Indexes to Define
- `users.by_username` on `username`
- `games.by_owner` on `ownerId`
- `games.by_public` on `isPublic`
- `categories.by_game` on `gameId`
- `questions.by_category` on `categoryId`
- `gameSessions.by_game` on `gameId`
- `players.by_session` on `sessionId`
- `rounds.by_session` on `sessionId`
- `answerAttempts.by_player` on `playerId`
- `answerAttempts.by_question` on `questionId`
- `sessionQuestions.by_session` on `sessionId`
- `sessionQuestions.by_session_question` on `[sessionId, questionId]`
- `gameShares.by_game` on `gameId`
- `gameShares.by_user` on `userId`
- `gameShares.by_game_user` on `[gameId, userId]`
- `friendRequests.by_sender` on `senderId`
- `friendRequests.by_receiver` on `receiverId`
- `friendRequests.by_pair` on `[senderId, receiverId]`
- `friendships.by_user` on `userId`
- `friendships.by_pair` on `[userId, friendId]`

---

## CONVEX FUNCTIONS TO IMPLEMENT

Organize into files by domain: `convex/games.ts`, `convex/users.ts`, `convex/sessions.ts`, `convex/friends.ts`, `convex/admin.ts`

### Users (`convex/users.ts`)
- **`create`** (mutation): Create user with username. Validate username is unique (2-30 chars).
- **`getById`** (query): Get user by ID.
- **`search`** (query): Search users by username substring (case-insensitive). Return max 20 results, exclude a given userId if provided.

### Games (`convex/games.ts`)
- **`getUserGames`** (query): Get all active games owned by a user. Include category count.
- **`getSharedGames`** (query): Get all games shared with a user (via gameShares). Include canEdit flag and owner info.
- **`getPublicGames`** (query): Get all public games where the owner has `canPublishPublic = true`.
- **`getById`** (query): Get full game with all categories and their questions (sorted by pointValue). Include permission info (isOwner, canEdit) for the requesting user.
- **`create`** (mutation): Create game with title. Auto-create 6 empty categories named "Category 1" through "Category 6" with displayOrder 0-5.
- **`update`** (mutation): Update title, description, isPublic. Verify ownership or edit permission.
- **`remove`** (mutation): Soft-delete (set isActive=false). Owner only.

### Categories (`convex/categories.ts`)
- **`update`** (mutation): Update name and/or displayOrder. Verify user can edit parent game.
- **`remove`** (mutation): Hard-delete category and all its questions. Verify edit permission.
- **`addQuestion`** (mutation): Add question to category with clueText, answer, pointValue, isDailyDouble. Verify edit permission.

### Questions (`convex/questions.ts`)
- **`getById`** (query): Get question with category info.
- **`update`** (mutation): Update clueText, answer, pointValue, isDailyDouble. Verify edit permission.
- **`remove`** (mutation): Hard-delete question. Verify edit permission.

### Sessions (`convex/sessions.ts`)
- **`create`** (mutation): Create session for a game in WAITING status. Auto-create 3 rounds (JEOPARDY, DOUBLE_JEOPARDY, FINAL_JEOPARDY).
- **`getById`** (query): Get session with full game data, active players (with answer history), rounds, and answered question IDs.
- **`addPlayer`** (mutation): Add player to session. Auto-assign displayOrder (next available) and color from palette.
- **`removePlayer`** (mutation): Soft-delete player (set isActive=false).
- **`start`** (mutation): Set status to IN_PROGRESS.
- **`submitAnswer`** (mutation): Create answerAttempt record, update player score (+pointValue if correct, -pointValue if incorrect). If correct, create sessionQuestion with ANSWERED status. This should be atomic.
- **`skipQuestion`** (mutation): Create/update sessionQuestion with SKIPPED status.
- **`adjustScore`** (mutation): Manually adjust a player's score by a given amount.
- **`end`** (mutation): Set status to COMPLETED and endedAt timestamp. Return players sorted by score descending.

### Friends (`convex/friends.ts`)
- **`getFriends`** (query): Get all friends for a user (query friendships where userId = current user, return the friend user objects).
- **`getRequests`** (query): Get pending friend requests (both sent and received) for a user.
- **`sendRequest`** (mutation): Create friend request. Validate: can't send to self, can't send if already friends, upsert if existing request.
- **`acceptRequest`** (mutation): Set request status to ACCEPTED. Create two bidirectional friendship records. Only the receiver can accept.
- **`declineRequest`** (mutation): Set status to DECLINED. Only receiver can decline.
- **`removeFriend`** (mutation): Delete both friendship records (bidirectional).

### Sharing (`convex/sharing.ts`)
- **`getShares`** (query): Get all shares for a game (who it's shared with and their permissions). Owner only.
- **`shareGame`** (mutation): Share game with a user. Requires: requester is owner, target user is a friend. Creates gameShare with canEdit flag. Upserts if share already exists.
- **`updateShare`** (mutation): Update canEdit permission on existing share. Owner only.

### Admin (`convex/admin.ts`)
- **`setPublicAccess`** (mutation): Set canPublishPublic on a user. Requires admin validation (use a Convex environment variable for the admin key).

---

## FRONTEND ARCHITECTURE

### Provider Hierarchy
```
<ConvexProvider>          ← Convex client
  <BrowserRouter>
    <UserProvider>        ← Current user profile (stored in localStorage)
      <GameProvider>      ← Active game state during gameplay
        <App />
      </GameProvider>
    </UserProvider>
  </BrowserRouter>
</ConvexProvider>
```

### Route Map
```
/                         → HomePage (public landing page)
/profile                  → ProfilePage (create/switch user profiles)
/admin                    → AdminPage (admin controls)
/dashboard                → DashboardPage (protected - user home)
/friends                  → FriendsPage (protected - friend management)
/games                    → MyGamesPage (protected - user's games)
/games/shared             → SharedGamesPage (protected - games shared with user)
/games/public             → PublicGamesPage (public - browse published games)
/games/new                → GameEditorPage (protected - create new game)
/games/:gameId/edit       → GameEditorPage (protected - edit existing game)
/setup/:gameId            → GameSetupPage (pre-game player setup)
/play/:sessionId          → GameBoardPage (active gameplay)
*                         → NotFoundPage (404)
```

**Route Protection:** A `RequireUser` wrapper component checks if a user profile exists (via UserContext). Redirects to `/profile` if not set.

### State Management

**UserContext** - Manages which user profile is active:
- `user`: { _id, username } | null
- `createProfile(username)` - creates user via Convex mutation, stores ID in localStorage
- `switchUser(userId)` - changes active profile
- `clearUser()` - removes profile
- Persists `userId` in localStorage, hydrates on app load

**GameContext** - Manages active game state during gameplay (useReducer pattern):
```
State:
  currentGame: { _id, title, categories[] }
  session: { _id, status, players[] }
  players: [{ _id, name, score, color }]
  currentRound: 'jeopardy' | 'double_jeopardy' | 'final_jeopardy'
  selectedQuestion: { _id, pointValue, clueText, answer }
  answeredQuestions: Set<questionId>
  activePlayerId: null | Id
  isLoading: boolean
  error: string | null

Actions:
  SET_CURRENT_GAME, SET_SESSION, SET_PLAYERS,
  SELECT_QUESTION, MARK_QUESTION_ANSWERED, CLEAR_QUESTION,
  UPDATE_SCORE, ADD_PLAYER, REMOVE_PLAYER,
  SET_CURRENT_ROUND, RESET_GAME
```

### Convex Integration Notes
- Replace all Axios API calls with Convex `useQuery()` and `useMutation()` hooks
- Queries are **real-time** by default in Convex - the UI auto-updates when data changes
- This means the game board, scores, and session state can update live without manual refetching
- Use `useQuery()` for reads (games lists, session state, friends lists)
- Use `useMutation()` for writes (create game, submit answer, add player, etc.)

---

## PAGE-BY-PAGE FUNCTIONALITY

### HomePage
- Public landing page with hero section
- Animated demo Jeopardy grid (CSS only, decorative)
- Feature highlights: Create, Share, Play, Browse Public Games
- CTA buttons: "Set Up Profile" and "Browse Games"

### ProfilePage
- **Create Profile:** Username input → creates user record, stores userId in localStorage
- **Switch Profile:** Search for existing users by username (debounced 300ms, min 2 chars), click to switch
- **Current Profile Display:** Shows avatar (first letter of username), username

### DashboardPage (protected)
- Welcome header with username
- Quick action buttons: Create Game, Browse Public, Manage Friends
- "My Games" section: first 4 games as cards, link to see all
- "Shared With Me" section: games shared by friends

### MyGamesPage (protected)
- Grid of all user's games as cards
- Each card shows: title, description preview, category count, public badge
- Edit button → navigates to /games/:id/edit
- Delete button → confirmation dialog → soft-delete
- Empty state with "Create Your First Game" CTA

### GameEditorPage (protected)
- **Two modes:** Create (no gameId param) and Edit (has gameId param)
- **Game metadata:** Title input, description textarea, public toggle
- **Auto-save with debouncing (1.5s):** Changes to title/description auto-save after 1.5 seconds of no typing. Shows save status indicator: "Saved", "Saving...", "Unsaved changes"
- **Category/Question Grid:** 6 columns (categories) x 5 rows (point values: 200, 400, 600, 800, 1000)
  - Category name headers are editable (click to edit inline)
  - Cells show checkmark if question exists, empty otherwise
  - Click cell to select it and open question form below the grid
- **Question Form (appears below grid when cell selected):**
  - Clue text textarea
  - Answer input
  - Save / Delete / Cancel buttons
- **Share Modal:** Button opens modal showing:
  - List of friends with "Share" button
  - Current shares with permission dropdown (View Only / Can Edit)

### GameSetupPage
- Loads game data, shows game title
- Player name input + "Add Player" button (Enter key supported)
- Player list showing name and color dot, with remove button
- Creates a game session on first player add
- "Start Game" button (requires at least 1 player) → navigates to /play/:sessionId

### GameBoardPage (core gameplay)
- **GameBoard component:** 6-column CSS Grid
  - Header row: category names
  - 5 value rows: $200, $400, $600, $800, $1000
  - Answered cells are grayed out and unclickable
  - Click an unanswered cell to open QuestionModal
- **ScorePanel component:** Shows all players sorted by displayOrder with name, color, and current score (formatted as currency). Negative scores shown in red.
- **QuestionModal component (the core gameplay UI):**
  - Shows point value and clue text
  - **Countdown timer:** 10 seconds default, visual countdown, auto-reveals answer at 0
  - **Keyboard buzzer system:** Press number keys 1-6 to select which player is buzzing in
  - **Buzz queue:** Tracks order of buzzes, shows queue to host
  - **Answer judging:** Host marks Correct or Incorrect
    - Correct: +points, question marked answered, modal closes
    - Incorrect: -points, player eliminated from this question, next in buzz queue gets a chance
  - **Skip button:** Skip question without resolution
  - **Answer reveal:** Shows answer (manual button or auto after timer)
- **HostControlPanel:** "End Game" button with confirmation
- **Game Over state:** When session status is COMPLETED, show final scores modal with players ranked by score, winner highlighted, "Return to Dashboard" button

### FriendsPage (protected)
- **Search section:** Search users by username (debounced 300ms), show results with status badges (Already Friends, Pending, Add Friend button)
- **Friend Requests section:** Incoming requests with Accept/Decline buttons, count badge
- **Friends List section:** All confirmed friends with avatar, username, and Remove button (with confirmation)

### PublicGamesPage
- Grid of public games from users with canPublishPublic permission
- Game cards show title, description, owner name, category count
- Play button on each card

### SharedGamesPage (protected)
- Grid of games shared with current user
- Shows owner name and edit permission status
- Edit button (if canEdit), Play button

### AdminPage
- Admin key input (stored in localStorage)
- User search → toggle canPublishPublic permission
- Grant/Revoke buttons

---

## KEY UI COMPONENTS

### GameCard
- Reusable card for game listings
- Props: game data, showEdit, showOwner, onDelete
- Shows: title, description, category count, owner (optional), public badge
- Action buttons: Play, Edit (conditional), Delete (conditional)

### LoadingSpinner
- Simple spinner with customizable message
- Used during all async data loads

### RequireUser
- Route guard component
- Checks UserContext for active user
- Redirects to /profile if none
- Shows LoadingSpinner while checking

### Layout + Header
- Layout wraps all pages with consistent structure
- Header has: logo (links to dashboard or home), nav links (Browse, Dashboard, My Games, Friends), user menu dropdown with profile switch/clear options

---

## DESIGN SYSTEM (CSS Custom Properties)

```css
:root {
  /* Primary - Jeopardy Blue */
  --color-primary: #060CE9;
  --color-primary-dark: #0408A3;
  --color-primary-light: #2F35F5;

  /* Accent - Jeopardy Gold */
  --color-gold: #D4AF37;
  --color-gold-light: #F0D875;
  --color-gold-dark: #9C7F27;

  /* Status */
  --color-correct: #22C55E;
  --color-incorrect: #EF4444;
  --color-warning: #F59E0B;

  /* Neutrals (dark theme) */
  --color-background: #0A0A1A;
  --color-surface: #1A1A3E;
  --color-surface-elevated: #2A2A5E;
  --color-text: #FFFFFF;
  --color-text-muted: #A0A0C0;
  --color-border: #3A3A6E;

  /* Typography */
  --font-display: 'Outfit', sans-serif;
  --font-serif: 'Cormorant Garamond', Georgia, serif;

  /* Font Scale: xs(0.75rem) sm(0.875) base(1) lg(1.125) xl(1.25) 2xl(1.5) 3xl(1.875) 4xl(2.25) 5xl(3) 6xl(3.75) */
  /* Spacing: 4px increment scale (0.25rem to 4rem) */
  /* Radius: sm(0.25) md(0.5) lg(0.75) xl(1) full(9999px) */
  /* Shadows: sm, md, lg, xl + blue glow + gold glow */
  /* Transitions: fast(150ms) normal(250ms) slow(400ms) */
}
```

**Button styles:** `.btn` base, `.btn-primary` (blue gradient), `.btn-gold` (gold gradient), `.btn-outline` (transparent), size variants `.btn-lg`/`.btn-sm`

**Animations:** fadeIn, slideUp, scaleIn, pulse, shimmer

**The overall vibe:** Dark theme, Jeopardy TV show aesthetic with blue backgrounds and gold accents. Clean, modern UI with subtle animations.

---

## BUSINESS RULES & LOGIC

### Access Control
- **Game ownership:** Only the owner can delete a game, manage shares, toggle public
- **Game editing:** Owner OR users with a gameShare where canEdit=true
- **Game sharing:** Only the owner can share. The target user must be a friend.
- **Public games:** Only visible if game.isPublic=true AND owner.canPublishPublic=true
- **Friend requirement:** Users must be friends before games can be shared between them
- **Sessions:** No auth required to play (anyone with the session link can participate)

### Game Creation Defaults
- New game gets 6 empty categories: "Category 1" through "Category 6"
- Each category has displayOrder 0-5
- Standard point values: 200, 400, 600, 800, 1000

### Session/Gameplay Flow
1. Create session (status: WAITING, auto-creates 3 round records)
2. Add players (auto-assign displayOrder and color from palette)
3. Start session (status: IN_PROGRESS)
4. For each question:
   - Player(s) buzz in via keyboard (1-6 keys)
   - Host judges answer
   - Correct: +pointValue to player score, question marked ANSWERED
   - Incorrect: -pointValue to player score, player eliminated for this question, next buzzer gets a chance
   - Skip: question marked SKIPPED
5. End session (status: COMPLETED, record endedAt)

### Scoring
- Correct answer: +pointValue (200/400/600/800/1000)
- Incorrect answer: -pointValue (scores CAN go negative)
- Manual score adjustments available for host corrections

### Friendship System
- Send request → PENDING status
- Accept → creates TWO friendship records (bidirectional) for easy querying
- Decline → updates request status
- Remove friend → deletes both directions
- Can't send request to yourself
- Can't send if already friends

### Soft Deletes
- Games use isActive flag (not hard deleted, preserves history)
- Players use isActive flag (can be removed mid-game but keep answer history)

---

## RESPONSIVE DESIGN NOTES

- Mobile breakpoint: 600px
- Tablet breakpoint: 900px
- Game board: always 6 columns (CSS Grid), cells scale with viewport
- Font sizes reduce on mobile
- Container max-width: 1400px

---

## EXTENSIBILITY CONSIDERATIONS

The architecture should support these future features without major refactoring:

1. **Real authentication** (Convex Auth or Clerk) - currently uses simple username profiles stored in localStorage
2. **Real-time multiplayer** - Convex's real-time queries make this natural; players could play from separate devices
3. **Daily Doubles** - the isDailyDouble field exists; UI for wager input needs to be built
4. **Final Jeopardy** - round records exist; need special UI for final round wagering
5. **Game templates/import** - ability to import question sets
6. **Player statistics/history** - answerAttempts table tracks all answers for stats
7. **Multiple rounds in UI** - round records exist but UI currently treats game as single round

---

## IMPLEMENTATION ORDER (Suggested)

### Phase 1: Foundation
1. Set up Convex project with schema
2. Implement user functions (create, getById, search)
3. Build UserContext + ProfilePage
4. Build Layout + Header + routing skeleton

### Phase 2: Game CRUD
5. Implement game functions (create, getUserGames, getById, update, remove)
6. Implement category/question functions
7. Build GameEditorPage with grid editor and auto-save
8. Build DashboardPage and MyGamesPage

### Phase 3: Gameplay
9. Implement session functions (create, addPlayer, start, submitAnswer, skip, end)
10. Build GameSetupPage
11. Build GameBoard component
12. Build QuestionModal with timer and buzzer system
13. Build ScorePanel and GameBoardPage
14. Build game-over flow

### Phase 4: Social
15. Implement friend functions
16. Build FriendsPage
17. Implement sharing functions
18. Add share modal to GameEditorPage
19. Build SharedGamesPage and PublicGamesPage

### Phase 5: Admin
20. Implement admin functions
21. Build AdminPage
