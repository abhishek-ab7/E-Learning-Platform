import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { CourseListItem } from '@/types/course.types';

export interface EnrolmentItem {
  id: string;
  enrolled_at: string;
  progress_percent: number;
  course: CourseListItem;
}

export function useEnrolledCourses() {
  return useQuery<EnrolmentItem[]>({
    queryKey: ['enrolled-courses'],
    queryFn: async () => {
      const { data } = await api({ method: 'GET', url: '/api/students/courses' });
      return data;
    },
  });
}
