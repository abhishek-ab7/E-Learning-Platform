# SkillNest — Full-Stack Connection Audit Prompt
## Backend + Database + Frontend: Complete Verification

---

## 🤖 MODEL: `Claude Opus 4.6 (Thinking)`
**Why Opus**: This is a full-stack audit that requires holding the entire
system in memory simultaneously — every API contract, every Prisma model,
every frontend call, every env var. One missed mismatch breaks the app
silently. Opus finds what Sonnet skips.

---

## HOW TO USE THIS PROMPT

Give this entire prompt to your IDE in ONE go.
Tell it: "Do not write any new code. Only audit, verify, and report.
Give me a structured report of every issue found."

---

---

# THE PROMPT (give this to your IDE / Opus)

```
You are performing a complete full-stack connection audit for SkillNest.
Do NOT write new features. Do NOT refactor anything.
Your ONLY job is to audit, verify, and produce a structured report.

Read every file listed below. Cross-reference everything.
Report every mismatch, missing piece, broken contract, or risk you find.

---

## AUDIT SCOPE — READ ALL OF THESE FILES

### Environment files:
- apps/api/.env
- apps/web/.env.local
- apps/api/src/config/env.ts          (Zod validation schema)

### Database:
- apps/api/prisma/schema.prisma
- apps/api/prisma/migrations/          (all migration files)

### Backend entry points:
- apps/api/src/server.ts
- apps/api/src/app.ts
- apps/api/src/config/db.ts

### All backend route files:
- apps/api/src/modules/auth/auth.routes.ts
- apps/api/src/modules/courses/courses.routes.ts
- apps/api/src/modules/lessons/lessons.routes.ts
- apps/api/src/modules/enrolments/enrolments.routes.ts
- apps/api/src/modules/progress/progress.routes.ts
- apps/api/src/modules/live-sessions/live-sessions.routes.ts
- apps/api/src/modules/quizzes/quizzes.routes.ts
- apps/api/src/modules/certificates/certificates.routes.ts
- apps/api/src/modules/payments/payments.routes.ts
- apps/api/src/modules/reviews/reviews.routes.ts
- apps/api/src/modules/chat/chat.routes.ts
- apps/api/src/modules/admin/admin.routes.ts

### All backend service files:
- apps/api/src/modules/auth/auth.service.ts
- apps/api/src/modules/courses/courses.service.ts
- apps/api/src/modules/lessons/lessons.service.ts
- apps/api/src/modules/enrolments/enrolments.service.ts
- apps/api/src/modules/progress/progress.service.ts
- apps/api/src/modules/live-sessions/live-sessions.service.ts
- apps/api/src/modules/quizzes/quizzes.service.ts
- apps/api/src/modules/certificates/certificates.service.ts
- apps/api/src/modules/payments/payments.service.ts
- apps/api/src/modules/reviews/reviews.service.ts
- apps/api/src/modules/chat/chat.service.ts
- apps/api/src/modules/admin/admin.service.ts

### All backend Zod schemas:
- apps/api/src/modules/auth/auth.schema.ts
- apps/api/src/modules/courses/courses.schema.ts
- apps/api/src/modules/lessons/lessons.schema.ts
- apps/api/src/modules/quizzes/quizzes.schema.ts
- apps/api/src/modules/payments/payments.schema.ts

### Middleware:
- apps/api/src/middleware/auth.middleware.ts
- apps/api/src/middleware/role.middleware.ts
- apps/api/src/middleware/error.middleware.ts
- apps/api/src/middleware/validate.middleware.ts

### Shared types:
- packages/types/src/index.ts

### Frontend API layer:
- apps/web/src/lib/api.ts              (Axios instance)
- apps/web/src/lib/auth.ts
- apps/web/src/store/auth.store.ts

### Frontend middleware:
- apps/web/src/middleware.ts

### Frontend role config:
- apps/web/src/lib/roleRoutes.ts
- apps/web/src/lib/session.ts

### Frontend API call files (wherever fetch/axios calls live):
- apps/web/src/components/dashboard/StudentDashboard.tsx
- apps/web/src/components/dashboard/InstructorDashboard.tsx
- apps/web/src/components/dashboard/AdminDashboard.tsx
- apps/web/src/components/courses/StudentCoursesView.tsx
- apps/web/src/components/courses/InstructorCoursesView.tsx
- apps/web/src/app/(portal)/dashboard/page.tsx
- apps/web/src/app/(portal)/courses/page.tsx
- (include any other file that calls api.get / api.post / api.put / api.delete / fetch)

---

## AUDIT CHECKLIST — CHECK EVERY SINGLE ITEM

### ─── SECTION 1: ENVIRONMENT VARIABLES ───────────────────────────

1.1 Every variable in apps/api/src/config/env.ts Zod schema
    → must exist in apps/api/.env
    Report any variable that is in the schema but missing from .env

1.2 Every variable in .env must be in env.ts schema
    Report any variable in .env not validated by Zod (dead config)

1.3 apps/web/.env.local must contain:
    - NEXT_PUBLIC_API_URL
    - NEXT_PUBLIC_RAZORPAY_KEY_ID
    - JWT_SECRET (for server-side session.ts jose verification)
    Report any missing

1.4 NEXT_PUBLIC_API_URL value must match the port in apps/api/src/server.ts
    (e.g. if server listens on 5000, URL must be http://localhost:5000)

1.5 CLIENT_URL in apps/api/.env must match the Next.js dev port
    (typically http://localhost:3000)

---

### ─── SECTION 2: DATABASE ─────────────────────────────────────────

2.1 Every model in prisma/schema.prisma must have a corresponding
    migration file. Check migrations/ folder — no model should be
    missing from migrations.

2.2 Every Prisma model field used in service files must exist in schema.
    Cross-check every prisma.modelName.create({ data: { ... } }) call
    against the schema fields. Report any field used in service
    that doesn't exist in schema.

2.3 Every relation used in service files (include: { ... }) must be
    defined as a relation in schema.prisma.
    Example: if courses.service.ts does
    include: { instructor: true, modules: true }
    — both instructor and modules must be relations on Course model.

2.4 Every @@unique constraint used in service logic must exist in schema.
    Example: if enrolments.service.ts checks for duplicate enrolment
    by [studentId, courseId] — schema must have @@unique([studentId, courseId])

2.5 Prisma client import in every service file must be:
    import { prisma } from '@/config/db'  (the singleton)
    NOT: import { PrismaClient } from '@prisma/client' (creates new connection each time)
    Report any service using direct PrismaClient instantiation.

2.6 DATABASE_URL format must be valid postgresql:// URL.
    Check it is not accidentally set to a local SQLite path.

---

### ─── SECTION 3: BACKEND ROUTES ──────────────────────────────────

3.1 Every route module must be mounted in apps/api/src/app.ts.
    List all modules mounted and report any module that has a
    routes file but is NOT mounted in app.ts.

3.2 Check route prefix consistency:
    Expected prefixes:
    - /api/auth
    - /api/courses
    - /api/lessons
    - /api/enrolments
    - /api/progress
    - /api/live-sessions
    - /api/quizzes
    - /api/certificates
    - /api/payments
    - /api/reviews
    - /api/chat
    - /api/admin
    Report any module mounted at wrong prefix or missing /api prefix.

3.3 For every route in every routes file, verify:
    a) The controller function it calls exists in the corresponding
       controller file
    b) The controller function calls the corresponding service method
    c) The service method uses prisma (not raw SQL)
    d) Protected routes have the `protect` middleware applied
    e) Role-restricted routes have `requireRole(...)` applied

3.4 Check HTTP method correctness:
    - GET for reads (no body mutations)
    - POST for creates
    - PUT/PATCH for updates (PATCH preferred for partial updates)
    - DELETE for deletes
    Report any route using wrong HTTP method for its operation.

3.5 Check route parameter naming consistency:
    If frontend calls /api/courses/:courseId
    backend route must define :courseId (not :id or :course_id)
    Cross-reference every frontend API call with backend route params.

---

### ─── SECTION 4: AUTH FLOW ────────────────────────────────────────

4.1 JWT signing in auth.service.ts:
    - Access token must use JWT_SECRET, expire in 15m
    - Refresh token must use JWT_REFRESH_SECRET, expire in 7d
    - Payload must include: sub (userId), email, role, name
    Report if any field is missing from payload — frontend session.ts
    and middleware both depend on role being in the token.

4.2 JWT verification in auth.middleware.ts:
    - Must use JWT_SECRET (same as signing)
    - Must attach full user object to req.user including: id, email, role
    - Must handle TokenExpiredError and JsonWebTokenError separately
    Report if req.user is missing any field that controllers depend on.

4.3 Cookie setup in frontend auth.store.ts:
    - skillnest-token must be set after login
    - skillnest-role must be set after login
    - Both must be cleared on logout
    - skillnest-token must be updated on token refresh
    Report if any of these are missing.

4.4 Axios interceptor in apps/web/src/lib/api.ts:
    - Request interceptor must attach Authorization: Bearer {accessToken}
    - Response interceptor must catch 401 and call /api/auth/refresh
    - After refresh, must retry original request
    - After failed refresh, must logout and redirect
    - isRefreshing flag must prevent duplicate refresh calls
    Report any missing piece in the interceptor chain.

4.5 Next.js middleware.ts cookie reading:
    - Reads skillnest-role cookie (not httpOnly — must be readable)
    - Reads skillnest-token cookie
    Report if cookies are set as httpOnly in frontend (middleware cannot read httpOnly).

4.6 Server-side session in apps/web/src/lib/session.ts:
    - Uses jose jwtVerify with JWT_SECRET from env
    - Returns null on invalid/expired token (does not throw)
    - Payload fields match what auth.service.ts puts in the token
    Report any mismatch between token payload fields and what session.ts tries to read.

---

### ─── SECTION 5: API CONTRACT (Frontend ↔ Backend) ───────────────

For every API call in the frontend, verify the backend can handle it.

5.1 AUTH ENDPOINTS — verify all 7 exist and frontend calls correct URLs:
    Frontend call → Backend route
    POST /api/auth/register        → exists?
    POST /api/auth/login           → exists?
    POST /api/auth/refresh         → exists?
    POST /api/auth/logout          → exists?
    GET  /api/auth/me              → exists?
    POST /api/auth/verify-otp      → exists?
    POST /api/auth/resend-otp      → exists?

5.2 COURSE ENDPOINTS:
    GET  /api/courses              → list with filters
    GET  /api/courses/:courseId    → single course detail
    POST /api/courses              → create (instructor only)
    PUT  /api/courses/:courseId    → update (instructor only)
    DELETE /api/courses/:courseId  → delete (instructor only)
    PATCH /api/courses/:courseId/publish → publish/unpublish

5.3 LESSON ENDPOINTS:
    GET  /api/lessons/course/:courseId    → all lessons for course
    POST /api/lessons                     → create lesson
    PUT  /api/lessons/:lessonId           → update lesson
    DELETE /api/lessons/:lessonId         → delete lesson
    PATCH /api/lessons/reorder            → reorder lessons

5.4 ENROLMENT ENDPOINTS:
    POST /api/enrolments                  → enrol student
    GET  /api/enrolments/my              → student's enrolments
    GET  /api/enrolments/course/:courseId → instructor: who enrolled
    GET  /api/enrolments/check/:courseId  → is student enrolled?

5.5 PROGRESS ENDPOINTS:
    POST /api/progress/complete           → mark lesson complete
    GET  /api/progress/course/:courseId   → course progress %
    GET  /api/progress/all               → all enrolled progress

5.6 LIVE SESSION ENDPOINTS:
    POST /api/live-sessions              → create session (instructor)
    GET  /api/live-sessions/upcoming     → upcoming sessions
    GET  /api/live-sessions/:sessionId/join → get WebRTC token
    PATCH /api/live-sessions/:sessionId/end → end session

5.7 QUIZ ENDPOINTS:
    POST /api/quizzes                    → create quiz
    POST /api/quizzes/:quizId/questions  → add questions
    POST /api/quizzes/:quizId/attempt    → submit attempt
    GET  /api/quizzes/:quizId/result     → get my result
    GET  /api/quizzes/:quizId/attempts   → all attempts (instructor)

5.8 CERTIFICATE ENDPOINTS:
    POST /api/certificates/generate/:courseId → generate on completion
    GET  /api/certificates/my                 → student's certificates
    GET  /api/certificates/:certId/download   → download PDF

5.9 PAYMENT ENDPOINTS:
    POST /api/payments/create-order      → create Razorpay order
    POST /api/payments/verify            → verify payment signature
    POST /api/payments/webhook           → Razorpay webhook
    GET  /api/payments/history           → payment history

5.10 REVIEW ENDPOINTS:
    POST /api/reviews                    → submit review (post completion)
    GET  /api/reviews/course/:courseId   → all reviews for course
    GET  /api/reviews/course/:courseId/rating → average rating

5.11 CHAT ENDPOINTS:
    GET  /api/chat/course/:courseId      → get thread
    POST /api/chat/course/:courseId      → send message
    GET  /api/chat/course/:courseId/messages → get messages

5.12 ADMIN ENDPOINTS:
    GET  /api/admin/users                → all users
    PATCH /api/admin/users/:userId/status → suspend/activate
    GET  /api/admin/instructors/pending  → pending approvals
    PATCH /api/admin/instructors/:userId/approve → approve
    PATCH /api/admin/instructors/:userId/reject  → reject
    GET  /api/admin/courses              → all courses
    PATCH /api/admin/courses/:courseId/flag → flag course
    GET  /api/admin/revenue              → platform revenue
    POST /api/admin/announcements        → send announcement

    For every endpoint above:
    - Does the backend route exist with exact this path and method?
    - Does it have correct middleware (protect + requireRole)?
    - Does the frontend call it with the exact same path?
    Report every mismatch.

---

### ─── SECTION 6: REQUEST/RESPONSE SHAPE ─────────────────────────

6.1 Every backend route must return ApiResponse envelope:
    { success: boolean, message: string, data: T }
    Check every controller — does it use the success() helper?
    Report any controller returning raw res.json() without the envelope.

6.2 Frontend API calls must handle the envelope correctly:
    const result = await api.post('/auth/login', data)
    const { user, accessToken } = result.data.data  ← must unwrap .data.data
    NOT: result.data.user  ← wrong — skips the envelope
    Report any frontend call that doesn't unwrap the envelope correctly.

6.3 Error responses: check every frontend catch block
    Must read: error.response?.data?.message
    NOT: error.message  ← this gives axios error, not the API error
    Report any frontend component with wrong error reading.

6.4 Pagination: every list endpoint (GET /api/courses, GET /api/admin/users)
    must accept page and limit query params
    and return: { items: [], total: number, page: number, limit: number }
    Report any list endpoint missing pagination.

---

### ─── SECTION 7: SOCKET.IO ────────────────────────────────────────

7.1 Socket server initialization:
    - io must be initialized in apps/api/src/sockets/index.ts
    - Must be attached to the HTTP server (not express app directly)
    - CORS origin must match CLIENT_URL from env
    Report if Socket.io is attached incorrectly.

7.2 Socket auth:
    - On connection event, server must verify JWT from socket.handshake.auth.token
    - If invalid: socket.disconnect(true)
    - If valid: attach socket.data.user = { id, role, email }
    Report if socket authentication is missing.

7.3 WebRTC events — verify these exact event names exist in:
    apps/api/src/sockets/webrtc.socket.ts:
    - video:offer
    - video:answer
    - video:ice
    - video:end
    Report any missing event.

7.4 Chat events — verify in apps/api/src/sockets/chat.socket.ts:
    - chat:message
    - chat:read
    Report any missing event.

7.5 Notification events:
    - session:starting  (5 min before session)
    - notification:new
    Report any missing event.

7.6 Frontend Socket.io connection:
    Find where frontend initializes socket connection.
    Must send: { auth: { token: accessToken } }
    Must handle connection_error event
    Must disconnect on logout
    Report if any of these are missing.

---

### ─── SECTION 8: SHARED TYPES CONTRACT ──────────────────────────

8.1 Every interface in packages/types/src/index.ts that is used
    in the frontend must have matching field names with what the
    backend actually returns.

    Specifically check:
    - PublicUser interface fields vs what /api/auth/me returns
    - AuthResponseDTO fields vs what /api/auth/login returns
    - CourseFilters fields vs what GET /api/courses query params accept

8.2 UserRole enum values must be identical in:
    - packages/types/src/index.ts
    - prisma/schema.prisma Role enum
    - auth.service.ts role assignment
    - middleware.ts role checks
    - roleRoutes.ts ROLE_FALLBACK keys
    Any mismatch (e.g. 'student' vs 'STUDENT') will break silently.

8.3 Every DTO interface used in frontend form submissions must match
    the backend Zod schema field names exactly.
    Example: if frontend sends { name, email, password, role }
    backend Zod schema must expect { name, email, password, role }
    — not { fullName, email, password, userRole }
    Report every field name mismatch.

---

### ─── SECTION 9: CORS AND HEADERS ───────────────────────────────

9.1 Backend CORS config in app.ts:
    - origin must be env.CLIENT_URL (not '*')
    - credentials: true must be set (required for cookies)
    Report if credentials: true is missing — auth cookies won't work.

9.2 Frontend Axios instance:
    - withCredentials: true must be set
    Report if missing.

9.3 Helmet config:
    - Must not block WebRTC connections
    - contentSecurityPolicy should allow Cloudinary video URLs
    Report if helmet is blocking legitimate requests.

9.4 Razorpay webhook route:
    - Must use express.raw() middleware (not express.json())
      for the webhook endpoint specifically
      because Razorpay signature verification requires raw body
    Report if webhook route uses json() parser.

---

### ─── SECTION 10: THIRD-PARTY INTEGRATIONS ──────────────────────

10.1 CLOUDINARY:
    - cloudinary.config() called with CLOUDINARY_CLOUD_NAME,
      CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
    - Upload function returns url and public_id
    - public_id stored in Lesson.cloudinaryId field (for deletions)
    - Frontend Cloudinary video URL format correct for the player
    Report any missing config or field.

10.2 RAZORPAY:
    - new Razorpay({ key_id, key_secret }) initialized with env vars
    - Order creation returns id, amount, currency
    - Payment verification uses crypto.createHmac to verify signature:
      hmac = HMAC-SHA256(razorpay_order_id + '|' + razorpay_payment_id, key_secret)
      Must compare with razorpay_signature using timingSafeEqual
    - Frontend uses NEXT_PUBLIC_RAZORPAY_KEY_ID (not secret key)
    Report any security issue or missing verification step.

10.3 NODEMAILER:
    - Transporter created with MAIL_HOST, MAIL_PORT, MAIL_USER, MAIL_PASS
    - sendOtpEmail function exists and is called from auth.service.ts
    - OTP email contains the 6-digit code clearly
    - Ethereal preview URL logged to console in development
    Report if mailer is not connected to auth service.

10.4 PDFKIT (certificates):
    - Server-side PDF generation in certificates.service.ts
    - Writes to a buffer (not a file on disk) — use pipe to buffer
    - Returns buffer as res with Content-Type: application/pdf
    - Stored URL in Certificate.pdfUrl after generation
    Report if PDF is written to disk instead of buffer.

---

### ─── SECTION 11: SECURITY AUDIT ────────────────────────────────

11.1 Password handling:
    - bcrypt with saltRounds: 12 in register
    - Password field NEVER returned in any API response
    - select: { password: false } or explicit field exclusion in every
      prisma query that returns a user object
    Report any query that could leak the password field.

11.2 Refresh token:
    - Stored as bcrypt hash in database (not plaintext)
    - Compared with bcryptjs.compare() not === equality
    Report if refresh token is stored or compared in plaintext.

11.3 OTP:
    - Stored as plaintext string in database (this is acceptable for OTPs)
    - BUT: otpExpiry must be checked — expired OTP must be rejected
    - OTP must be cleared from DB after successful verification
    Report if expiry check is missing or OTP not cleared after use.

11.4 Role elevation:
    - Registration endpoint must NOT allow role: 'ADMIN'
      Zod schema must only accept 'STUDENT' | 'INSTRUCTOR'
    - Admin role can only be set directly in the database
    Report if admin role can be self-assigned via register.

11.5 Enrolment access control:
    - Lesson access must check enrolment: student must be enrolled
      in the course before they can access lessons
    - Check in enrolments.service.ts: checkAccess(studentId, courseId)
    - This must be called in lesson controller before returning content
    Report if lesson access is not gated by enrolment check.

11.6 Instructor ownership:
    - Course update/delete must verify req.user.id === course.instructorId
    - Lesson create/update/delete must verify the lesson's course
      belongs to req.user (instructor)
    Report any endpoint missing ownership verification.

11.7 Admin-only routes:
    - All /api/admin/* routes must have requireRole(UserRole.ADMIN)
    - No admin route should be accessible by STUDENT or INSTRUCTOR
    Report any admin route missing the role guard.

---

### ─── SECTION 12: MISSING FILES CHECK ───────────────────────────

12.1 Check if these files exist. Report any that are missing entirely:

Backend:
  □ apps/api/src/utils/asyncHandler.ts
  □ apps/api/src/utils/response.ts
  □ apps/api/src/utils/jwt.ts
  □ apps/api/src/utils/mailer.ts
  □ apps/api/src/utils/cloudinary.ts
  □ apps/api/src/sockets/index.ts
  □ apps/api/src/sockets/chat.socket.ts
  □ apps/api/src/sockets/webrtc.socket.ts
  □ apps/api/src/config/db.ts
  □ apps/api/src/config/env.ts

Frontend:
  □ apps/web/src/lib/api.ts
  □ apps/web/src/lib/session.ts
  □ apps/web/src/lib/roleRoutes.ts
  □ apps/web/src/store/auth.store.ts
  □ apps/web/src/hooks/useAuth.ts
  □ apps/web/src/components/portal/RoleGuard.tsx
  □ apps/web/src/middleware.ts

Database:
  □ apps/api/prisma/schema.prisma
  □ apps/api/prisma/migrations/ (at least one migration)

---

## OUTPUT FORMAT

After reading every file and checking every item above,
produce a report in this exact structure:

═══════════════════════════════════════════════
SKILLNEST FULL-STACK AUDIT REPORT
═══════════════════════════════════════════════

SECTION 1 — ENVIRONMENT VARIABLES
  ✅ PASS: [item]
  ❌ FAIL: [item] — [exact problem] — [file:line if possible]
  ⚠️  WARN: [item] — [potential issue]

SECTION 2 — DATABASE
  [same format]

SECTION 3 — BACKEND ROUTES
  [same format]

SECTION 4 — AUTH FLOW
  [same format]

SECTION 5 — API CONTRACT
  [same format — list every endpoint]

SECTION 6 — REQUEST/RESPONSE SHAPE
  [same format]

SECTION 7 — SOCKET.IO
  [same format]

SECTION 8 — SHARED TYPES
  [same format]

SECTION 9 — CORS AND HEADERS
  [same format]

SECTION 10 — THIRD-PARTY INTEGRATIONS
  [same format]

SECTION 11 — SECURITY
  [same format]

SECTION 12 — MISSING FILES
  [same format]

───────────────────────────────────────────────
SUMMARY
───────────────────────────────────────────────
Total PASS:  [n]
Total FAIL:  [n]  ← these MUST be fixed before continuing
Total WARN:  [n]  ← fix before production

CRITICAL FAILURES (app will not work without fixing these):
  1. [description] — [file to fix]
  2. [description] — [file to fix]

HIGH PRIORITY (auth/security issues):
  1. [description] — [file to fix]

MEDIUM PRIORITY (functionality issues):
  1. [description] — [file to fix]

LOW PRIORITY (warnings, best practices):
  1. [description] — [file to fix]
───────────────────────────────────────────────
RECOMMENDED FIX ORDER:
  Step 1: [fix this first]
  Step 2: [then this]
  ...

Do not skip any section.
Do not guess — only report what you can verify from the actual files.
If a file does not exist, report it as FAIL in Section 12.
```

---

## AFTER THE REPORT — FIX ORDER

Once Opus gives you the report, create fix batches in this priority:

### Fix Batch A — CRITICAL (app won't start / auth broken)
Give Opus: "Fix only the CRITICAL FAILURES listed in the report.
Show me every file change needed."

### Fix Batch B — HIGH (security / auth issues)
Give Opus: "Fix the HIGH PRIORITY items from the report."

### Fix Batch C — MEDIUM (broken features)
Give Opus: "Fix the MEDIUM PRIORITY items."

### Fix Batch D — LOW (polish / best practices)
Give Sonnet: "Fix the LOW PRIORITY items."

---

## MANUAL VERIFICATION AFTER FIXES

Run these yourself after all fixes are applied:

```bash
# 1. Type check both apps
pnpm typecheck

# 2. Lint both apps
pnpm lint

# 3. Prisma schema valid
cd apps/api && pnpm prisma validate

# 4. Start both servers
pnpm dev

# 5. Test in Postman — run in this exact order:
POST /api/auth/register     → save userId
POST /api/auth/verify-otp   → verify email
POST /api/auth/login        → save accessToken
GET  /api/auth/me           → confirm user returned with role
GET  /api/courses           → confirm list returned
POST /api/courses           → with instructor token
GET  /api/courses/:id       → confirm detail

# 6. Test role protection:
GET /api/admin/users with STUDENT token → must return 403
POST /api/courses with STUDENT token → must return 403
DELETE /api/courses/:id with wrong instructor → must return 403

# 7. Test frontend:
- Login as student → /dashboard shows StudentDashboard
- Login as instructor → /dashboard shows InstructorDashboard
- Login as admin → /dashboard shows AdminDashboard
- Student visits /create → redirected to /dashboard
- Token expiry simulation → auto-refresh works
```

---

*SkillNest | Full-Stack Audit | Run before every major feature phase*
