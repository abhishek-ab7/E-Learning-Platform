# SkillNest — Complete API Testing Guide

> **Base URL:** `http://localhost:5000` (local) or Railway URL (production)
> All authenticated endpoints require: `Authorization: Bearer <access_token>`

---

## 🔐 AUTH API — `/api/auth`

---

### 1. POST /api/auth/register

**Purpose:** Register a new user (Student, Instructor, or Admin)

**Request:**
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "password": "SecurePass123!",
  "role": "STUDENT"
}
```

**Valid roles:** `STUDENT` | `INSTRUCTOR` | `ADMIN`

**Success Response (201):**
```json
{
  "user": {
    "id": "clx1234...",
    "name": "Priya Sharma",
    "email": "priya@example.com",
    "role": "STUDENT",
    "is_verified": false,
    "avatar": null
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Error Responses:**
| Status | Code | Condition |
|--------|------|-----------|
| 400 | `VALIDATION_ERROR` | Missing/invalid fields |
| 409 | `EMAIL_EXISTS` | Email already registered |

---

### 2. POST /api/auth/login

**Purpose:** Login with email + password

**Request:**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "priya@example.com",
  "password": "SecurePass123!"
}
```

**Success Response (200):**
```json
{
  "user": {
    "id": "clx1234...",
    "name": "Priya Sharma",
    "email": "priya@example.com",
    "role": "STUDENT",
    "is_verified": true
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Error Responses:**
| Status | Code | Condition |
|--------|------|-----------|
| 400 | `VALIDATION_ERROR` | Missing email/password |
| 401 | `INVALID_CREDENTIALS` | Wrong password |
| 404 | `USER_NOT_FOUND` | Email not registered |

---

### 3. POST /api/auth/refresh-token

**Purpose:** Exchange refresh token for a new access token

**Request:**
```http
POST /api/auth/refresh-token
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Success Response (200):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...(new)...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...(rotated)..."
}
```

**Error Responses:**
| Status | Code | Condition |
|--------|------|-----------|
| 401 | `INVALID_TOKEN` | Token expired or tampered |
| 401 | `TOKEN_REUSED` | Refresh token already used (rotation) |

---

### 4. POST /api/auth/logout

**Purpose:** Invalidate the current refresh token

**Request:**
```http
POST /api/auth/logout
Authorization: Bearer <access_token>
```

**Success Response (200):**
```json
{
  "message": "Logged out successfully"
}
```

---

### 5. GET /api/auth/me

**Purpose:** Get the current authenticated user's profile

**Request:**
```http
GET /api/auth/me
Authorization: Bearer <access_token>
```

**Success Response (200):**
```json
{
  "id": "clx1234...",
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "role": "STUDENT",
  "is_verified": true,
  "avatar": "https://cdn.example.com/avatar.jpg",
  "bio": null,
  "expertise": null,
  "created_at": "2026-04-24T06:00:00Z"
}
```

**Error Responses:**
| Status | Code | Condition |
|--------|------|-----------|
| 401 | `UNAUTHORIZED` | Missing or invalid token |

---

### 6. POST /api/auth/send-otp

**Purpose:** Send a 6-digit OTP to the user's email for verification

**Request:**
```http
POST /api/auth/send-otp
Authorization: Bearer <access_token>
```

**Success Response (200):**
```json
{
  "message": "OTP sent to priya@example.com"
}
```

---

### 7. POST /api/auth/verify-otp

**Purpose:** Verify OTP and mark user as verified

**Request:**
```http
POST /api/auth/verify-otp
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "otp": "482917"
}
```

**Success Response (200):**
```json
{
  "message": "Email verified successfully",
  "user": {
    "id": "clx1234...",
    "is_verified": true
  }
}
```

**Error Responses:**
| Status | Code | Condition |
|--------|------|-----------|
| 400 | `INVALID_OTP` | Wrong OTP code |
| 410 | `OTP_EXPIRED` | OTP expired (> 10 min) |

---

## 📚 COURSES API — `/api/courses`

---

### 8. GET /api/courses

**Purpose:** Paginated list of published courses with optional filters

**Request:**
```http
GET /api/courses?level=beginner&is_free=false&sort=rating&page=1&limit=12
```

**Query Parameters:**
| Param | Type | Values | Description |
|-------|------|--------|-------------|
| `page` | number | default 1 | Page number |
| `limit` | number | default 12, max 50 | Results per page |
| `sort` | string | `rating` `newest` `popular` `price_asc` `price_desc` | Sort order |
| `level` | string | `beginner` `intermediate` `advanced` | Course level |
| `is_free` | boolean | `true` `false` | Free courses only |
| `category_id` | string | category UUID | Filter by category |
| `price_min` | number | e.g. `0` | Min price in ₹ |
| `price_max` | number | e.g. `2000` | Max price in ₹ |
| `rating_min` | number | `3.0` `3.5` `4.0` `4.5` | Min average rating |
| `duration` | string | `short` `medium` `long` | <3h / 3-10h / >10h |

**Success Response (200):**
```json
{
  "data": [
    {
      "id": "clxcourse001...",
      "title": "Complete React Developer Course",
      "description": "Learn React from scratch...",
      "cover_image": "https://cdn.example.com/react-course.jpg",
      "price": "999.00",
      "is_free": false,
      "rating": "4.7",
      "enrolment_count": 3420,
      "duration_minutes": 1440,
      "level": "beginner",
      "language": "English",
      "created_at": "2026-01-15T10:00:00Z",
      "category": {
        "id": "clxcat001...",
        "name": "Web Development",
        "slug": "web-development"
      },
      "instructor": {
        "id": "clxinst001...",
        "name": "Rahul Mehta",
        "avatar": "https://cdn.example.com/rahul.jpg"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 47,
    "total_pages": 4,
    "has_next": true,
    "has_prev": false
  }
}
```

---

### 9. GET /api/courses/search

**Purpose:** Full-text search across title, description, and instructor name

**Request:**
```http
GET /api/courses/search?q=javascript&page=1&limit=12
```

**Query Parameters:**
| Param | Required | Description |
|-------|----------|-------------|
| `q` | ✅ | Search query (min 2 chars) |
| `page` | optional | default 1 |
| `limit` | optional | default 12 |

**Success Response (200):**
```json
{
  "query": "javascript",
  "data": [...same structure as course list...],
  "pagination": { "page": 1, "limit": 12, "total": 8, "total_pages": 1, "has_next": false, "has_prev": false }
}
```

**Error Responses:**
| Status | Code | Condition |
|--------|------|-----------|
| 400 | `QUERY_TOO_SHORT` | Query less than 2 characters |

---

### 10. GET /api/courses/:id

**Purpose:** Full course detail — modules, lessons, instructor stats, enrolment check

**Request (Unauthenticated):**
```http
GET /api/courses/clxcourse001...
```

**Request (Authenticated — shows is_enrolled):**
```http
GET /api/courses/clxcourse001...
Authorization: Bearer <access_token>
```

**Success Response (200):**
```json
{
  "id": "clxcourse001...",
  "title": "Complete React Developer Course",
  "description": "Master React, Hooks, Redux...",
  "cover_image": "https://cdn.example.com/react.jpg",
  "price": "999.00",
  "is_free": false,
  "is_published": true,
  "rating": "4.7",
  "enrolment_count": 3420,
  "duration_minutes": 1440,
  "level": "beginner",
  "language": "English",
  "created_at": "2026-01-15T10:00:00Z",
  "category": { "id": "...", "name": "Web Development", "slug": "web-development" },
  "instructor": {
    "id": "clxinst001...",
    "name": "Rahul Mehta",
    "bio": "Senior developer with 10 years experience...",
    "avatar": "https://cdn.example.com/rahul.jpg",
    "total_courses": 5,
    "total_students": 12500,
    "average_rating": "4.8"
  },
  "modules": [
    {
      "id": "clxmod001...",
      "title": "Getting Started with React",
      "display_order": 1,
      "lessons": [
        {
          "id": "clxles001...",
          "title": "What is React?",
          "duration_minutes": 12,
          "display_order": 1,
          "is_free_preview": true,
          "video_url": "https://cdn.cloudinary.com/video/intro.mp4"
        },
        {
          "id": "clxles002...",
          "title": "Setting Up Development Environment",
          "duration_minutes": 18,
          "display_order": 2,
          "is_free_preview": false,
          "video_url": null
        }
      ]
    }
  ],
  "tags": ["react", "javascript", "frontend", "hooks"],
  "review_count": 128,
  "is_enrolled": false
}
```

**Note:** `video_url` is `null` for non-free-preview lessons when `is_enrolled=false`.

**Error Responses:**
| Status | Code | Condition |
|--------|------|-----------|
| 404 | `COURSE_NOT_FOUND` | Course doesn't exist or unpublished |

---

### 11. GET /api/courses/:id/reviews

**Purpose:** Paginated reviews for a course (public)

**Request:**
```http
GET /api/courses/clxcourse001.../reviews?page=1&limit=10
```

**Success Response (200):**
```json
{
  "course_id": "clxcourse001...",
  "average_rating": "4.7",
  "data": [
    {
      "id": "clxrev001...",
      "rating": 5,
      "review_text": "Absolutely fantastic course! Learned so much.",
      "created_at": "2026-03-10T14:30:00Z",
      "student": {
        "id": "clxuser001...",
        "name": "Ananya Singh",
        "avatar": "https://cdn.example.com/ananya.jpg"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 128,
    "total_pages": 13,
    "has_next": true,
    "has_prev": false
  }
}
```

---

### 12. POST /api/courses/:id/reviews

**Purpose:** Submit a review (enrolled students only)

**Request:**
```http
POST /api/courses/clxcourse001.../reviews
Authorization: Bearer <enrolled_student_token>
Content-Type: application/json

{
  "rating": 5,
  "review_text": "Best course I've ever taken! Clear explanations and great projects."
}
```

**Fields:**
| Field | Required | Values |
|-------|----------|--------|
| `rating` | ✅ | Integer 1-5 |
| `review_text` | optional | String or null |

**Success Response (201):**
```json
{
  "id": "clxrev002...",
  "rating": 5,
  "review_text": "Best course I've ever taken!",
  "created_at": "2026-04-24T12:00:00Z",
  "course_id": "clxcourse001...",
  "new_course_rating": "4.72",
  "student": {
    "id": "clxuser001...",
    "name": "Priya Sharma",
    "avatar": null
  }
}
```

**Error Responses:**
| Status | Code | Condition |
|--------|------|-----------|
| 400 | `INVALID_RATING` | Rating not 1-5 integer |
| 401 | `UNAUTHORIZED` | Not logged in |
| 403 | `NOT_ENROLLED` | Student not enrolled in course |
| 404 | `COURSE_NOT_FOUND` | Course not found |
| 409 | `ALREADY_REVIEWED` | Student already reviewed this course |

---

## 🗂️ CATEGORIES API — `/api/categories`

---

### 13. GET /api/categories

**Purpose:** All categories with course counts (public)

**Request:**
```http
GET /api/categories
```

**Success Response (200):**
```json
[
  {
    "id": "clxcat001...",
    "name": "Web Development",
    "slug": "web-development",
    "icon": "🌐",
    "course_count": 24
  },
  {
    "id": "clxcat002...",
    "name": "Data Science",
    "slug": "data-science",
    "icon": "📊",
    "course_count": 15
  },
  {
    "id": "clxcat003...",
    "name": "Mobile Development",
    "slug": "mobile-development",
    "icon": "📱",
    "course_count": 8
  }
]
```

---

## 👨‍🏫 INSTRUCTOR API — `/api/instructor`

---

### 14. GET /api/instructor/:id  *(Public)*

**Purpose:** Public instructor profile with their top courses and stats

**Request:**
```http
GET /api/instructor/clxinst001...
```

**Success Response (200):**
```json
{
  "id": "clxinst001...",
  "name": "Rahul Mehta",
  "bio": "Senior Full Stack Developer with 10 years of experience building production apps...",
  "avatar": "https://cdn.example.com/rahul.jpg",
  "expertise": ["React", "Node.js", "TypeScript", "AWS"],
  "member_since": "2025-06-01T00:00:00Z",
  "total_courses": 5,
  "total_students": 12500,
  "average_rating": "4.8",
  "courses": [
    {
      "id": "clxcourse001...",
      "title": "Complete React Developer Course",
      "cover_image": "https://cdn.example.com/react.jpg",
      "price": "999.00",
      "is_free": false,
      "rating": "4.7",
      "enrolment_count": 3420,
      "duration_minutes": 1440,
      "level": "beginner",
      "category": { "id": "...", "name": "Web Development", "slug": "web-development" }
    }
  ]
}
```

**Error Responses:**
| Status | Code | Condition |
|--------|------|-----------|
| 404 | `INSTRUCTOR_NOT_FOUND` | ID not found or not an instructor |

---

### 15. GET /api/instructor/stats  *(Protected — Instructor only)*

**Purpose:** Instructor's own dashboard stats

**Request:**
```http
GET /api/instructor/stats
Authorization: Bearer <instructor_token>
```

**Success Response (200):**
```json
{
  "total_students": 12500,
  "total_revenue": 8750000,
  "average_rating": 4.8,
  "active_courses": 5
}
```

**Error Responses:**
| Status | Code | Condition |
|--------|------|-----------|
| 401 | `UNAUTHORIZED` | Not logged in |
| 403 | `FORBIDDEN` | Logged in but not an instructor |

---

### 16. GET /api/instructor/courses  *(Protected — Instructor only)*

**Purpose:** Instructor's own courses (all, including drafts)

**Request:**
```http
GET /api/instructor/courses
Authorization: Bearer <instructor_token>
```

**Success Response (200):**
```json
[
  {
    "id": "clxcourse001...",
    "title": "Complete React Developer Course",
    "description": "...",
    "cover_image": "https://cdn.example.com/react.jpg",
    "price": "999.00",
    "is_free": false,
    "is_published": true,
    "rating": "4.7",
    "enrolment_count": 3420,
    "duration_minutes": 1440,
    "level": "beginner",
    "language": "English",
    "created_at": "2026-01-15T10:00:00Z",
    "category": { "id": "...", "name": "Web Development", "slug": "web-development" },
    "instructor": { "id": "...", "name": "Rahul Mehta", "avatar": "..." }
  }
]
```

---

## 🎓 STUDENT API — `/api/student`

---

### 17. GET /api/student/courses  *(Protected — Student only)*

**Purpose:** List of courses the authenticated student is enrolled in

**Request:**
```http
GET /api/student/courses
Authorization: Bearer <student_token>
```

**Success Response (200):**
```json
[
  {
    "id": "clxenrol001...",
    "enrolled_at": "2026-03-01T10:00:00Z",
    "progress_percent": 45,
    "course": {
      "id": "clxcourse001...",
      "title": "Complete React Developer Course",
      "cover_image": "https://cdn.example.com/react.jpg",
      "instructor": { "name": "Rahul Mehta" },
      "duration_minutes": 1440,
      "level": "beginner"
    }
  }
]
```

---

## 🔍 EDGE CASE TEST MATRIX

| Test | Endpoint | Expect |
|------|----------|--------|
| No auth token | `GET /api/auth/me` | 401 |
| Student accesses instructor stats | `GET /api/instructor/stats` | 403 |
| Invalid course ID | `GET /api/courses/fake-id` | 404 |
| Unpublished course | `GET /api/courses/<draft-id>` | 404 |
| Review without enrolment | `POST /api/courses/:id/reviews` | 403 |
| Duplicate review | `POST /api/courses/:id/reviews` (2nd time) | 409 |
| Rating out of range | `POST /api/courses/:id/reviews {"rating":6}` | 400 |
| Search query too short | `GET /api/courses/search?q=a` | 400 |
| Instructor profile (student ID) | `GET /api/instructor/<student-id>` | 404 |
| Expired access token | Any protected route | 401 |
| Used refresh token | `POST /api/auth/refresh-token` | 401 |

---

## 📮 POSTMAN QUICK SETUP

### Environment Variables
```
BASE_URL = http://localhost:5000
ACCESS_TOKEN = (set after login)
REFRESH_TOKEN = (set after login)
COURSE_ID = (copy from list courses)
INSTRUCTOR_ID = (copy from course detail)
```

### Collection Order for Full Flow Test
1. `POST {{BASE_URL}}/api/auth/register` — save token
2. `POST {{BASE_URL}}/api/auth/send-otp`
3. `POST {{BASE_URL}}/api/auth/verify-otp`
4. `GET {{BASE_URL}}/api/categories` — save a category_id
5. `GET {{BASE_URL}}/api/courses` — save a course id
6. `GET {{BASE_URL}}/api/courses/{{COURSE_ID}}` — verify is_enrolled=false
7. `GET {{BASE_URL}}/api/courses/search?q=react`
8. `GET {{BASE_URL}}/api/courses/{{COURSE_ID}}/reviews`
9. `GET {{BASE_URL}}/api/instructor/{{INSTRUCTOR_ID}}`
10. `GET {{BASE_URL}}/api/student/courses` — verify enrolled list
11. `POST {{BASE_URL}}/api/auth/refresh-token`
12. `POST {{BASE_URL}}/api/auth/logout`

---

## 🟢 HTTP STATUS CODE REFERENCE

| Status | Meaning | When |
|--------|---------|------|
| 200 | OK | Successful GET, PUT |
| 201 | Created | Successful POST (new resource) |
| 400 | Bad Request | Missing/invalid fields |
| 401 | Unauthorized | Missing/expired/invalid token |
| 403 | Forbidden | Valid token, wrong role/permission |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Duplicate resource |
| 410 | Gone | OTP expired |
| 500 | Server Error | Unexpected backend error |
