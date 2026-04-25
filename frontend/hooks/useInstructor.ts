import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { CourseListItem } from '@/types/course.types';

export interface InstructorStats {
  total_students: number;
  total_revenue: number;
  average_rating: number;
  active_courses: number;
}

export function useInstructorStats() {
  return useQuery<InstructorStats>({
    queryKey: ['instructor-stats'],
    queryFn: async () => {
      const { data } = await api({ method: 'GET', url: '/api/instructor/stats' });
      return data;
    },
  });
}

export function useInstructorCourses() {
  return useQuery<CourseListItem[]>({
    queryKey: ['instructor-courses'],
    queryFn: async () => {
      const { data } = await api({ method: 'GET', url: '/api/instructor/courses' });
      return data;
    },
  });
}
