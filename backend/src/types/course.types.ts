import { CourseLevel } from '@prisma/client';

// ─── Query param types ────────────────────────────────────────────────────────

export interface CourseListQuery {
  page?: string;
  limit?: string;
  category_id?: string;
  price_min?: string;
  price_max?: string;
  rating_min?: string;
  duration?: string;     // "short" (<3h), "medium" (3–10h), "long" (>10h)
  is_free?: string;      // "true" | "false"
  level?: CourseLevel;
  sort?: 'rating' | 'newest' | 'price_asc' | 'price_desc' | 'popular';
  q?: string;            // full-text search
}

export interface ParsedCourseFilters {
  page: number;
  limit: number;
  category_id?: string;
  price_min?: number;
  price_max?: number;
  rating_min?: number;
  duration_min?: number;
  duration_max?: number;
  is_free?: boolean;
  level?: CourseLevel;
  sort: 'rating' | 'newest' | 'price_asc' | 'price_desc' | 'popular';
  q?: string;
}

// ─── Response shapes ──────────────────────────────────────────────────────────

export interface CourseListItem {
  id: string;
  title: string;
  description: string;
  cover_image: string | null;
  price: string;           // Decimal → string for JSON (prevents float precision loss)
  is_free: boolean;
  rating: string;
  enrolment_count: number;
  duration_minutes: number;
  level: CourseLevel;
  language: string;
  created_at: Date;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  instructor: {
    id: string;
    name: string;
    avatar: string | null;
  };
}

export interface LessonPublic {
  id: string;
  title: string;
  duration_minutes: number;
  display_order: number;
  is_free_preview: boolean;
  // video_url is intentionally omitted — only sent when student is enrolled
}

export interface ModuleWithLessons {
  id: string;
  title: string;
  display_order: number;
  lessons: LessonPublic[];
}

export interface InstructorProfile {
  id: string;
  name: string;
  bio: string | null;
  avatar: string | null;
  total_courses: number;
  total_students: number;
  average_rating: string;
}

export interface CourseDetail extends CourseListItem {
  is_published: boolean;
  modules: ModuleWithLessons[];
  instructor: InstructorProfile;
  tags: string[];
  review_count: number;
  // is_enrolled is added dynamically based on the requesting user
  is_enrolled?: boolean;
}

export interface ReviewPublic {
  id: string;
  rating: number;
  review_text: string | null;
  created_at: Date;
  student: {
    id: string;
    name: string;
    avatar: string | null;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
    has_next: boolean;
    has_prev: boolean;
  };
}
