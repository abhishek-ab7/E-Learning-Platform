import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { CourseDetailResponse } from '@/types/course.types';

export function useCourseDetail(courseId: string) {
  return useQuery<CourseDetailResponse>({
    queryKey: ['course', courseId],
    queryFn: async () => {
      const { data } = await api({ method: 'GET', url: `/api/courses/${courseId}` });
      return data;
    },
    enabled: !!courseId,
    staleTime: 2 * 60 * 1000,  // 2 minutes — course detail changes rarely
    retry: (failureCount, error: unknown) => {
      // Don't retry on 404
      const status = (error as { response?: { status?: number } })?.response?.status;
      if (status === 404) return false;
      return failureCount < 2;
    },
  });
}
