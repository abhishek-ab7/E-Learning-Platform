import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { CourseFilters, CourseListResponse } from '@/types/course.types';

// Build query params string from filters object
function buildParams(filters: CourseFilters): Record<string, string> {
  const params: Record<string, string> = {
    page:  String(filters.page),
    limit: String(filters.limit),
    sort:  filters.sort,
  };
  if (filters.category_id) params.category_id = filters.category_id;
  if (filters.price_min !== undefined) params.price_min = String(filters.price_min);
  if (filters.price_max !== undefined) params.price_max = String(filters.price_max);
  if (filters.rating_min !== undefined) params.rating_min = String(filters.rating_min);
  if (filters.duration)    params.duration  = filters.duration;
  if (filters.is_free !== undefined) params.is_free = String(filters.is_free);
  if (filters.level)       params.level     = filters.level;
  if (filters.q)           params.q         = filters.q;
  return params;
}

export function useCourses(filters: CourseFilters) {
  return useQuery<CourseListResponse>({
    queryKey: ['courses', filters],
    queryFn: async () => {
      const params = new URLSearchParams(buildParams(filters));
      const endpoint = filters.q
        ? `/api/courses/search?${params}`
        : `/api/courses?${params}`;
      const { data } = await api({ method: 'GET', url: endpoint });
      return data as CourseListResponse;
    },
    placeholderData: (prev) => prev,
  });
}

export function useCourseDetail(courseId: string) {
  return useQuery<import('@/types/course.types').CourseDetailResponse>({
    queryKey: ['course', courseId],
    queryFn: async () => {
      const { data } = await api({ method: 'GET', url: `/api/courses/${courseId}` });
      return data;
    },
    enabled: !!courseId,
  });
}
