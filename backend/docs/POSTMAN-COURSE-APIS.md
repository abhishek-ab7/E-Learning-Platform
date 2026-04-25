# SkillNest Postman Collection: Course + Category APIs

This document outlines the API endpoints for Course Discovery and Category Management.

## Base URL
`{{base_url}}/api`

---

### 1. List Courses
**Endpoint:** `GET /courses`
**Description:** Returns a paginated list of published courses with multiple filtering and sorting options.

**Query Parameters:**
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `page` | `number` | `1` | Current page number. |
| `limit` | `number` | `12` | Number of items per page (Max: 50). |
| `category_id` | `string` | - | Filter by Category ID (CUID). |
| `price_min` | `number` | - | Minimum price filter. |
| `price_max` | `number` | - | Maximum price filter. |
| `rating_min` | `number` | - | Minimum rating filter (0.0 to 5.0). |
| `duration` | `enum` | - | `short` (<2h), `medium` (2-10h), `long` (>10h). |
| `is_free` | `boolean` | - | `true` for free courses, `false` for paid. |
| `level` | `enum` | - | `beginner`, `intermediate`, `advanced`. |
| `sort` | `enum` | `newest` | `rating`, `newest`, `price_asc`, `price_desc`, `popular`. |

**Example Request:**
`GET {{base_url}}/api/courses?rating_min=4&level=intermediate&sort=popular`

---

### 2. Search Courses
**Endpoint:** `GET /courses/search`
**Description:** Performs a full-text search across course titles, descriptions, and instructor names.

**Query Parameters:**
| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `q` | `string` | **Yes** | Search query (Minimum 2 characters). |
| `page` | `number` | No | Pagination page. |
| `limit` | `number` | No | Pagination limit. |

**Example Request:**
`GET {{base_url}}/api/courses/search?q=typescript`

---

### 3. Get Course Detail
**Endpoint:** `GET /courses/:id`
**Description:** Returns comprehensive details for a specific course, including its instructor and curriculum (modules and lessons).

**Authentication:**
- **Optional:** Include a `Bearer <token>` to check if the current user is enrolled (`is_enrolled: true`).
- If not enrolled, `video_url` for non-preview lessons will be hidden (null).

**Example Request:**
`GET {{base_url}}/api/courses/clsk1234567890abcdefg`

---

### 4. List Categories
**Endpoint:** `GET /categories`
**Description:** Returns a list of all course categories along with the count of published courses in each.

**Example Request:**
`GET {{base_url}}/api/categories`

---

### 5. Get Course Reviews
**Endpoint:** `GET /courses/:id/reviews`
**Description:** Returns a paginated list of reviews for a specific course, including student details and the course's average rating.

**Query Parameters:**
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `page` | `number` | `1` | Pagination page. |
| `limit` | `number` | `10` | Pagination limit (Max: 20). |

**Example Request:**
`GET {{base_url}}/api/courses/clsk1234567890abcdefg/reviews?page=1&limit=5`

---

### 6. Submit a Course Review ⭐
**Endpoint:** `POST /courses/:id/reviews`
**Description:** Submits a review for a course. Automatically recalculates and updates the course's cached average rating.

**Authentication:** **Required** — `Bearer <token>`. The user must be enrolled in the course.

**Request Body (JSON):**
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `rating` | `integer` | **Yes** | Rating score: `1` to `5` (inclusive). |
| `review_text` | `string` | No | Optional written review. Pass `null` or omit to leave blank. |

**Example Request Body:**
```json
{
  "rating": 5,
  "review_text": "Absolutely fantastic course. The TypeScript modules were especially clear."
}
```

**Responses:**
| Status | Code | Description |
| :--- | :--- | :--- |
| `201` | — | Review created. Returns the review object and `new_course_rating`. |
| `400` | `INVALID_RATING` | Rating is not an integer between 1 and 5. |
| `401` | `UNAUTHORIZED` | Missing or invalid Bearer token. |
| `403` | `NOT_ENROLLED` | Authenticated user is not enrolled in this course. |
| `404` | `COURSE_NOT_FOUND` | Course doesn't exist or is not published. |
| `409` | `ALREADY_REVIEWED` | User has already submitted a review for this course. |

**Example Response (201):**
```json
{
  "id": "rev_abc123",
  "rating": 5,
  "review_text": "Absolutely fantastic course.",
  "created_at": "2025-04-22T07:00:00.000Z",
  "course_id": "clsk1234567890abcdefg",
  "new_course_rating": "4.85",
  "student": {
    "id": "usr_xyz789",
    "name": "Alex Johnson",
    "avatar": null
  }
}
```

**Example Request:**
`POST {{base_url}}/api/courses/clsk1234567890abcdefg/reviews`

