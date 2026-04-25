# Project Plan: Core Backend Logic (Auth & Error Handling)

## Context
- **Project**: SkillNest Education
- **Task**: Implement User models, global error handling, and robust authentication.
- **Constraints**: 
  - JWT access (15m) + refresh (7d) strategy.
  - Refresh tokens stored in DB.
  - Strict error format: `{ error: { message: string, code: string } }`.
  - Passwords NEVER exposed in API.
  - JWT payload: `{ userId, role }`.

## Phase 1: Database & Schema (Agent: `database-architect`)
1. **Schema Definition**: Add `User` and `RefreshToken` models to `prisma/schema.prisma`.
   - `User`: id, email, password, role (enum), timestamps.
   - `RefreshToken`: id, token, userId, expiresAt, createdAt.
2. **Migration**: Run `prisma format` and `prisma db push`.

## Phase 2: Core Infrastructure (Agent: `backend-specialist`)
1. **Error Handling**: 
   - Create `src/utils/AppError.ts`.
   - Update `src/server.ts` global error middleware to format errors strictly.
2. **Auth Service**: 
   - Create `src/services/auth.service.ts` for hashing passwords and signing JWTs.
3. **Middleware**:
   - Create `src/middleware/auth.middleware.ts` to verify access tokens.

## Phase 3: Auth Routes & Controllers (Agent: `backend-specialist`)
1. **Controllers**: Create `src/controllers/auth.controller.ts` (Register, Login, Refresh, Logout).
2. **Routes**: Create `src/routes/auth.route.ts`.
3. **Wiring**: Mount `/auth` routes in `src/server.ts`.

## Phase 4: Security & Validation (Agent: `security-auditor`)
1. Ensure password fields are omitted from all controller responses using a `sanitizeUser` helper.
2. Verify HttpOnly cookies are used for refresh tokens (if selected), or strict validation is applied.
3. Ensure token expiry logic is impenetrable.
