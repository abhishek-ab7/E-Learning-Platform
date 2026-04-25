# SkillNest Auth OTP Flow Implementation Plan

## Overview
Currently, the SkillNest authentication flow allows unverified users to be redirected to the dashboard, and OTPs are not automatically sent upon registration or when logging in as an unverified user. This plan outlines the tasks to enforce OTP verification on the frontend and automate OTP sending on the backend.

## Project Type
FULLSTACK (WEB + BACKEND)

## Success Criteria
1. Unverified users logging in are automatically redirected to the `/verify-otp` page instead of `/dashboard`.
2. The Next.js middleware prevents unverified authenticated users from accessing protected routes.
3. The backend `register` and `login` controllers automatically generate and send an OTP via email if the user is not verified.

## Tech Stack
- Frontend: Next.js, Zustand, TailwindCSS
- Backend: Express, Prisma, Nodemailer

## File Structure
- `frontend/app/(auth)/login/page.tsx`
- `frontend/hooks/useAuth.ts`
- `frontend/middleware.ts`
- `backend/src/controllers/auth.controller.ts`

## Task Breakdown

### Task 1: Automate OTP on Backend (Registration & Login)
- **Agent**: `backend-specialist`
- **Skill**: `api-patterns`
- **Priority**: P0
- **Dependencies**: None
- **INPUT**: `backend/src/controllers/auth.controller.ts`
- **OUTPUT**: Updated `register` and `login` functions to generate an OTP and call `sendOtpEmail` if the user is unverified.
- **VERIFY**: Registration and Login endpoints trigger email sending and return `is_verified: false` appropriately.

### Task 2: Implement Frontend OTP Redirection
- **Agent**: `frontend-specialist`
- **Skill**: `frontend-design`
- **Priority**: P1
- **Dependencies**: None
- **INPUT**: `frontend/app/(auth)/login/page.tsx`, `frontend/hooks/useAuth.ts`
- **OUTPUT**: Update `dashboardPath` or login submission logic to redirect to `/verify-otp` if `user.is_verified === false`.
- **VERIFY**: Successful login of an unverified user immediately pushes the router to `/verify-otp`.

### Task 3: Enforce Middleware Guard for Verification
- **Agent**: `security-auditor`
- **Skill**: `security-auditor`
- **Priority**: P1
- **Dependencies**: None
- **INPUT**: `frontend/middleware.ts`
- **OUTPUT**: Add a rule to check if the session payload indicates the user is unverified, and if so, prevent access to protected routes (like `/dashboard`) and redirect to `/verify-otp`.
- **VERIFY**: Direct navigation to `/dashboard` by an unverified user redirects them back to `/verify-otp`.

## ✅ PHASE X COMPLETE
- Lint/Types: ✅ Pass
- Security: ✅ No critical issues
- Build: ✅ Success
- Date: 2026-04-22
