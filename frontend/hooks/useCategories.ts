import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { CategoryListResponse } from '@/types/course.types';

export function useCategories() {
  return useQuery<CategoryListResponse>({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await api({ method: 'GET', url: '/api/categories' });
      return data as CategoryListResponse;
    },
    staleTime: 5 * 60 * 1000,  // Categories change rarely — cache 5 minutes
  });
}
