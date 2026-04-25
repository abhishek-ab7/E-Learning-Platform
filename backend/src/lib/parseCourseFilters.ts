import { CourseListQuery, ParsedCourseFilters } from '../types/course.types';
import { CourseLevel } from '@prisma/client';

const VALID_LEVELS: CourseLevel[] = ['beginner', 'intermediate', 'advanced'];
const VALID_SORTS = ['rating', 'newest', 'price_asc', 'price_desc', 'popular'] as const;

// Duration filter: converts named bucket to minute ranges
function parseDuration(duration?: string): { min?: number; max?: number } {
  if (!duration) return {};
  if (duration === 'short')  return { max: 180 };          // < 3 hours
  if (duration === 'medium') return { min: 180, max: 600 }; // 3–10 hours
  if (duration === 'long')   return { min: 600 };           // > 10 hours
  return {};
}

export function parseCourseFilters(query: CourseListQuery): ParsedCourseFilters {
  const page  = Math.max(1, parseInt(query.page  ?? '1',  10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(query.limit ?? '12', 10) || 12));

  const price_min  = query.price_min  ? parseFloat(query.price_min)  : undefined;
  const price_max  = query.price_max  ? parseFloat(query.price_max)  : undefined;
  const rating_min = query.rating_min ? parseFloat(query.rating_min) : undefined;

  const durationRange = parseDuration(query.duration);

  const is_free =
    query.is_free === 'true'  ? true  :
    query.is_free === 'false' ? false :
    undefined;

  const level =
    query.level && VALID_LEVELS.includes(query.level as CourseLevel)
      ? (query.level as CourseLevel)
      : undefined;

  const sort =
    VALID_SORTS.includes(query.sort as typeof VALID_SORTS[number])
      ? (query.sort as ParsedCourseFilters['sort'])
      : 'rating';

  return {
    page,
    limit,
    category_id: query.category_id,
    price_min:   !isNaN(price_min!)  ? price_min  : undefined,
    price_max:   !isNaN(price_max!)  ? price_max  : undefined,
    rating_min:  !isNaN(rating_min!) ? rating_min : undefined,
    duration_min: durationRange.min,
    duration_max: durationRange.max,
    is_free,
    level,
    sort,
    q: query.q?.trim() || undefined,
  };
}
