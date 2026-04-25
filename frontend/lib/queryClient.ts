import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime:        60 * 1000,  // 1 minute — courses don't change every second
      gcTime:           5 * 60 * 1000, // 5 minutes in cache
      retry:            2,
      refetchOnWindowFocus: false,
    },
  },
});
