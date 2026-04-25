import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';

export interface Review {
  id: string;
  rating: number;
  comment: string;
  user: {
    full_name: string;
  };
  created_at: string;
}

export interface ReviewListResponse {
  reviews: Review[];
  total: number;
  page: number;
  limit: number;
}

export function useCourseReviews(courseId: string, page = 1, limit = 5) {
  return useQuery<ReviewListResponse>({
    queryKey: ['reviews', courseId, page],
    queryFn: async () => {
      const { data } = await api({
        method: 'GET',
        url: `/api/courses/${courseId}/reviews?page=${page}&limit=${limit}`,
      });
      return data as ReviewListResponse;
    },
    enabled: !!courseId,
  });
}

export function useCreateReview(courseId: string) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (reviewData: { rating: number; comment: string }) => {
      const { data } = await api({
        method: 'POST',
        url: `/api/courses/${courseId}/reviews`,
        data: reviewData,
      });
      return data;
    },
    onSuccess: () => {
      // Refetch reviews for this course
      queryClient.invalidateQueries({ queryKey: ['reviews', courseId] });
      // Also invalidate course detail to update avg rating
      queryClient.invalidateQueries({ queryKey: ['course', courseId] });
    },
  });
}
