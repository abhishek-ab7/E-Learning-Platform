import { Prisma } from '@prisma/client';
import { ParsedCourseFilters } from '../types/course.types';

// Converts sort string into Prisma orderBy clause for Course queries
export function buildCourseOrderBy(
  sort: ParsedCourseFilters['sort']
): Prisma.CourseOrderByWithRelationInput {
  switch (sort) {
    case 'newest':     return { created_at: 'desc' };
    case 'price_asc':  return { price: 'asc' };
    case 'price_desc': return { price: 'desc' };
    case 'popular':    return { enrolment_count: 'desc' };
    case 'rating':
    default:           return { rating: 'desc' };
  }
}
