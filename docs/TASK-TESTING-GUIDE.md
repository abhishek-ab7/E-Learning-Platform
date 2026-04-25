# SkillNest — Task Testing Guide (Week 1, Days 1–7)

> **Frontend:** `http://localhost:3000` | **Backend:** `http://localhost:5000`

---

## DAY 1 — Setup + Railway

### T1.1 GitHub Repo Private
Go to GitHub → SkillNest repo → Settings → confirm **Private**.
✅ PASS: Repo is private with frontend/ and backend/ at root.

### T1.2 Next.js 14 Stack
```bash
cat frontend/package.json | grep '"next"'   # → "14.x.x"
ls frontend/tsconfig.json frontend/tailwind.config.js frontend/.eslintrc.json
```
✅ PASS: All 4 config files exist, Next.js 14.

### T1.3 Frontend Folder Structure
```bash
ls frontend/app frontend/components frontend/lib frontend/hooks frontend/types
```
✅ PASS: All 5 directories exist.

### T1.4 Backend Folder Structure
```bash
ls backend/src/routes backend/src/controllers backend/src/middleware backend/src/config
```
✅ PASS: All 4 directories exist.

### T1.5 Health Endpoint
```bash
curl http://localhost:5000/health
```
✅ PASS: `{"status":"ok"}` returned.

### T1.6 Railway Backend Live
Open `https://<railway-url>/health` in browser.
✅ PASS: Returns `{"status":"ok"}` from public URL.

### T1.7 .env.example Committed
```bash
cat backend/.env.example   # Keys present, NO real values
cat frontend/.env.example  # Keys present, NO real values
```
✅ PASS: Both files have keys with empty/placeholder values.

### T1.8 .env in .gitignore
```bash
grep "\.env" backend/.gitignore
grep "\.env" frontend/.gitignore
```
✅ PASS: `.env` appears in both gitignore files.

### T1.9 README Complete
Open README.md. Check for:
- [ ] Project description
- [ ] Local setup steps
- [ ] Env vars documented
- [ ] Railway backend URL
- [ ] GitHub URL
✅ PASS: All 5 items present.

---

## DAY 2 — Authentication API

### T2.1 Register Student
```http
POST /api/auth/register
{"name":"Test Student","email":"student@test.com","password":"TestPass123!","role":"STUDENT"}
```
✅ PASS: `201` + user + token.

### T2.2 Duplicate Email
Send same request again.
✅ PASS: `409` + `EMAIL_EXISTS` error code.

### T2.3 Login Valid
```http
POST /api/auth/login
{"email":"student@test.com","password":"TestPass123!"}
```
✅ PASS: `200` + accessToken + refreshToken.

### T2.4 Login Wrong Password
```http
POST /api/auth/login
{"email":"student@test.com","password":"wrongpass"}
```
✅ PASS: `401 Unauthorized`.

### T2.5 Get Me (Authenticated)
```http
GET /api/auth/me
Authorization: Bearer <token>
```
✅ PASS: `200` + user object with role field.

### T2.6 Get Me (No Token)
```http
GET /api/auth/me
```
✅ PASS: `401 Unauthorized`.

### T2.7 Refresh Token
```http
POST /api/auth/refresh-token
{"refreshToken":"<refresh_token>"}
```
✅ PASS: `200` + new accessToken.

### T2.8 Logout
```http
POST /api/auth/logout
Authorization: Bearer <token>
```
✅ PASS: `200`. Old refresh token now rejected.

### T2.9 Send OTP
```http
POST /api/auth/send-otp
Authorization: Bearer <unverified_token>
```
✅ PASS: `200`. Email sent.

### T2.10 Verify OTP
```http
POST /api/auth/verify-otp
Authorization: Bearer <token>
{"otp":"<6-digit-code>"}
```
✅ PASS: `200` + is_verified: true.

### T2.11 Role Middleware
Use student token on instructor endpoint:
```http
GET /api/instructor/stats
Authorization: Bearer <student_token>
```
✅ PASS: `403 Forbidden`.

---

## DAY 3 — Auth Pages

### T3.1 Login Page
1. Go to `http://localhost:3000/login`
2. Verify 3 tabs: Student | Instructor | Admin
3. Submit wrong password → inline error shown
4. Submit correct → spinner → redirect to dashboard
✅ PASS: All 4 steps work.

### T3.2 Register Page
1. `http://localhost:3000/register`
2. Submit empty → field errors appear
3. Fill valid data → redirect to `/verify-otp`
✅ PASS.

### T3.3 Instructor Register
1. `http://localhost:3000/register/instructor`
2. Instructor-specific fields (expertise/bio) visible
✅ PASS.

### T3.4 OTP Verify Page
1. `http://localhost:3000/verify-otp`
2. Typing digit auto-advances to next box
3. After 60s "Resend OTP" activates
4. Wrong OTP → error shown
5. Correct OTP → redirect to dashboard
✅ PASS: All 5 behaviors.

### T3.5 Protected Routes Redirect
1. Clear cookies/localStorage
2. Go to `/dashboard`
✅ PASS: Redirected to `/login`.

### T3.6 Role-Based Dashboard Redirect
| Role | Expected |
|------|----------|
| STUDENT | `/dashboard` |
| INSTRUCTOR | `/instructor/dashboard` |
| ADMIN | `/admin/dashboard` |
✅ PASS: Each role routes correctly.

### T3.7 Token Auto-Refresh
Wait for access token to expire. Make authenticated request.
✅ PASS: Request succeeds (interceptor refreshed token automatically).

### T3.8 Google OAuth "Coming Soon"
1. Go to `/login`
2. Click "Continue with Google"
✅ PASS: Toast "Coming soon" appears, no redirect.

---

## DAY 4 — Design System + Components

### T4.1 Tailwind Colour Tokens
```bash
grep -E "primary-dark|primary-light|success|warning|instructor|admin" frontend/tailwind.config.js
```
✅ PASS: All 6 tokens found.

### T4.2 Component Showcase
Go to `http://localhost:3000/dev/components`
✅ PASS: Page loads, all sections visible.

### T4.3 Button All Variants
On `/dev/components` → Button section:
- Primary, Secondary, Danger, Ghost all render with distinct styles
- Loading buttons show spinning SVG
- Disabled button is dimmed and not clickable
✅ PASS.

### T4.4 Input All States
On `/dev/components` → Input section:
- Default: label + placeholder
- Error: red border + error message below
- Helper text: grey text below field
- Prefix icon: icon appears inside left of input
✅ PASS: All 4 states render.

### T4.5 Card Component
On `/dev/components` → Card section:
- Basic card: padded content area, rounded border
- Card with header: title + subtitle + action button in header
- Hoverable: `-translate-y-0.5 shadow-md` on hover
✅ PASS: All 3 variants.

### T4.6 Modal — All Behaviors
On `/dev/components` → Modal section:
1. Click "Open Basic Modal" → modal slides in
2. Click grey backdrop → modal closes
3. Open modal, press `Escape` → modal closes
4. Open modal, press Tab repeatedly → focus cycles INSIDE modal only
5. Click X button → modal closes
6. Click "Open Confirm Modal" → small danger modal with Cancel/Delete
✅ PASS: All 6 behaviors.

### T4.7 Badge Variants
On `/dev/components` → Badge section:
Default, Completed, Secondary, Outline all render.
✅ PASS.

### T4.8 Skeleton
On `/dev/components` → Skeleton section:
- CourseCardSkeleton renders pulse animation
- Inline shapes render
✅ PASS.

### T4.9 Pagination Interactive
On `/dev/components` → Pagination section:
- Click Next → page increments
- Click Prev → page decrements
- Current page highlighted
✅ PASS.

### T4.10 Colour Swatches
On `/dev/components` bottom:
8 colour boxes visible: primary, primary-dark, primary-light, success, warning, error, instructor, admin.
✅ PASS.

### T4.11 Sidebar + TopNav
Login → dashboard:
- Logo in sidebar
- Nav items with icons
- Active item highlighted
- TopNav: page title + notification bell + avatar
- Mobile (375px): sidebar collapses
✅ PASS.

---

## DAY 5 — Course APIs + Seed

### T5.1 List Courses
```http
GET /api/courses
```
✅ PASS: `{data:[...], pagination:{page,limit,total,total_pages}}`.

### T5.2 Filter by Level + Free
```http
GET /api/courses?level=beginner&is_free=true
```
✅ PASS: All results are beginner + free.

### T5.3 Filter by Price Range
```http
GET /api/courses?price_min=0&price_max=500
```
✅ PASS: All prices ≤ 500.

### T5.4 Filter by Rating
```http
GET /api/courses?rating_min=4.0
```
✅ PASS: All ratings ≥ 4.0.

### T5.5 Filter by Duration
```http
GET /api/courses?duration=short
```
✅ PASS: duration_minutes < 180 for all results.

### T5.6 Course Detail (Unauthenticated)
```http
GET /api/courses/<course-id>
```
✅ PASS: Full course object, video_url=null on paid lessons, is_enrolled=false.

### T5.7 Search Courses
```http
GET /api/courses/search?q=javascript
```
✅ PASS: Results contain "javascript" in title/description/instructor.

### T5.8 Search Too Short
```http
GET /api/courses/search?q=a
```
✅ PASS: `400` + `QUERY_TOO_SHORT`.

### T5.9 Categories
```http
GET /api/categories
```
✅ PASS: Array with `id,name,slug,icon,course_count`.

### T5.10 Course Reviews
```http
GET /api/courses/<course-id>/reviews?page=1&limit=10
```
✅ PASS: Paginated reviews with student objects.

### T5.11 Post Review (Not Enrolled)
```http
POST /api/courses/<course-id>/reviews
Authorization: Bearer <student-not-enrolled>
{"rating":5,"review_text":"Great!"}
```
✅ PASS: `403` + `NOT_ENROLLED`.

### T5.12 Seed Data Count
```bash
cd backend && npm run seed
curl "http://localhost:5000/api/courses" | grep total
```
✅ PASS: total ≥ 10.

---

## DAY 6 — Student Home / Course Browse

### T6.1 Page Load
Login as Student → go to `/courses`.
✅ PASS: Hero + CategoryStrip + SearchBar + CourseGrid all visible.

### T6.2 Hero Banner
On `/courses`:
- Headline text visible
- Subheadline text visible
- Centred search bar in hero area
- Enrolment/student count stat
✅ PASS.

### T6.3 Category Strip
- "All Courses" pill is purple/primary by default
- Click a category → pill turns purple, grid filters
- Strip is horizontally scrollable
✅ PASS.

### T6.4 Search Debounce (300ms)
Type "react" — grid doesn't update on every keystroke; waits ~300ms after you stop typing.
✅ PASS.

### T6.5 Course Card Elements
Each card shows: cover image, title, instructor, rating stars, student count, price, duration.
✅ PASS: All 7 elements.

### T6.6 Responsive Grid
- 375px → 1 column
- 768px → 2 columns
- 1280px → 3 columns
✅ PASS.

### T6.7 Filter Panel (Immediate)
Toggle free-only → grid updates. Select rating → grid updates. No Apply button needed.
✅ PASS.

### T6.8 Results Count
Apply filter → "Showing X of Y courses" updates.
✅ PASS.

### T6.9 Pagination
Click Next/Prev → page changes. Current page highlighted.
✅ PASS.

### T6.10 Empty State
Search "xyzxyznonexistent" → empty state with illustration + "Clear filters" button.
✅ PASS.

### T6.11 Instructor Public Profile API
```http
GET /api/instructor/<instructor-id>
```
✅ PASS: `200` + name, bio, avatar, total_courses, total_students, average_rating, courses[].

### T6.12 Instructor 404
```http
GET /api/instructor/nonexistent-id
```
✅ PASS: `404` + `INSTRUCTOR_NOT_FOUND`.

---

## DAY 7 — Course Detail Page

### T7.1 Page Load
Click any course → `/courses/<id>` loads without error.
✅ PASS.

### T7.2 Course Hero
Cover image + title + description + instructor name/avatar all visible.
✅ PASS.

### T7.3 Stats Strip
Rating, review count, student count, last updated, language all visible.
✅ PASS.

### T7.4 Curriculum Accordion
1. First module open by default
2. Click closed module → smooth open animation
3. Click open module → smooth close animation
4. Free preview lessons show "Free Preview" badge
5. Locked lessons show 🔒 icon
6. Each lesson shows duration
7. "Show all X modules" button if > 3 modules
✅ PASS: All 7 behaviors.

### T7.5 What You'll Learn
Bullet list section present with learning outcomes.
✅ PASS.

### T7.6 Instructor Card
Avatar, name, bio, total students, total courses, average rating visible.
✅ PASS.

### T7.7 Reviews Section
Average rating prominent. Review cards show name + avatar + stars + text + date.
✅ PASS.

### T7.8 Sticky Sidebar (Desktop 1280px)
Right sidebar visible, stays visible while scrolling. Shows price + Enrol button.
✅ PASS.

### T7.9 Mobile Enrol Bar (375px)
Bottom sticky bar with price + Enrol button visible.
✅ PASS.

### T7.10 Enrolment Status Button
- Not enrolled → "Enrol Now"
- Enrolled → "Go to Course"
✅ PASS.

### T7.11 5 Different Courses
Navigate to 5 different `/courses/<id>` pages from seed data. All load correctly.
✅ PASS.

### T7.12 Invalid Course 404
Go to `/courses/totally-fake-id-abc`.
✅ PASS: 404 page shown.

---

## RESPONSIVE TESTING

Test at 375px / 768px / 1280px using Chrome DevTools:

| Page | 375px | 768px | 1280px |
|------|-------|-------|--------|
| /login | [ ] | [ ] | [ ] |
| /register | [ ] | [ ] | [ ] |
| /courses | [ ] | [ ] | [ ] |
| /courses/:id | [ ] | [ ] | [ ] |
| /dashboard | [ ] | [ ] | [ ] |
| /dev/components | [ ] | [ ] | [ ] |

No horizontal overflow. No overlapping elements. Text readable.
