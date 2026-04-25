import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { CourseReviewsResponse } from '@/types/course.types';

export function useCourseReviews(courseId: string, page = 1, limit = 5) {
  return useQuery<CourseReviewsResponse>({
    queryKey: ['course-reviews', courseId, page],
    queryFn: async () => {
      const { data } = await api({
        method: 'GET',
        url: `/api/courses/${courseId}/reviews?page=${page}&limit=${limit}`
      });
      return data;
    },
    enabled: !!courseId,
    staleTime: 5 * 60 * 1000,
  });
}
