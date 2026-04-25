// These mirror the backend API response shapes exactly

export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';

export type CourseSortOption = 'rating' | 'newest' | 'price_asc' | 'price_desc' | 'popular';

export type DurationFilter = 'short' | 'medium' | 'long';  // <3h, 3-10h, >10h

export interface CourseInstructor {
  id: string;
  name: string;
  avatar: string | null;
}

export interface CourseCategory {
  id: string;
  name: string;
  slug: string;
}

export interface CourseListItem {
  id: string;
  title: string;
  description: string;
  cover_image: string | null;
  price: string;           // Decimal as string e.g. "2499.00"
  is_free: boolean;
  rating: string;          // e.g. "4.80"
  enrolment_count: number;
  duration_minutes: number;
  level: CourseLevel;
  language: string;
  created_at: string;
  category: CourseCategory;
  instructor: CourseInstructor;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface CourseListResponse {
  data: CourseListItem[];
  pagination: PaginationMeta;
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  course_count: number;
}

export interface CategoryListResponse {
  data: CategoryItem[];
}

// ─── Course Detail types ──────────────────────────────────────────────────────

export interface LessonDetail {
  id: string;
  title: string;
  duration_minutes: number;
  display_order: number;
  is_free_preview: boolean;
  video_url: string | null;   // null unless enrolled (or free preview)
}

export interface ModuleWithLessons {
  id: string;
  title: string;
  display_order: number;
  lessons: LessonDetail[];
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

export interface CourseDetailResponse {
  id: string;
  title: string;
  description: string;
  cover_image: string | null;
  price: string;
  is_free: boolean;
  is_published: boolean;
  rating: string;
  enrolment_count: number;
  duration_minutes: number;
  level: CourseLevel;
  language: string;
  created_at: string;
  updated_at: string;
  category: CourseCategory;
  instructor: InstructorProfile;
  modules: ModuleWithLessons[];
  tags: string[];
  review_count: number;
  is_enrolled: boolean;
}

export interface ReviewItem {
  id: string;
  rating: number;
  review_text: string | null;
  created_at: string;
  student: {
    id: string;
    name: string;
    avatar: string | null;
  };
}

export interface CourseReviewsResponse {
  course_id: string;
  average_rating: string;
  data: ReviewItem[];
  pagination: PaginationMeta;
}

export interface CourseFilters {
  page: number;
  limit: number;
  category_id?: string;
  price_min?: number;
  price_max?: number;
  rating_min?: number;
  duration?: DurationFilter;
  is_free?: boolean;
  level?: CourseLevel;
  sort: CourseSortOption;
  q?: string;
}
