'use client';

import { useCourseReviews } from '@/hooks/useReviews';

interface ReviewListProps {
  courseId: string;
}

export default function ReviewList({ courseId }: ReviewListProps) {
  const { data, isLoading, error } = useCourseReviews(courseId);

  if (isLoading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse flex gap-4 p-4 rounded-2xl bg-surface-container-low">
            <div className="w-12 h-12 rounded-full bg-surface-container" />
            <div className="flex-1 space-y-3">
              <div className="h-4 bg-surface-container rounded w-1/4" />
              <div className="h-3 bg-surface-container rounded w-full" />
              <div className="h-3 bg-surface-container rounded w-5/6" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-on-surface-variant/60 text-sm italic py-8 text-center">
        Failed to load reviews.
      </div>
    );
  }

  if (!data?.reviews?.length) {
    return (
      <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-2xl p-12 text-center">
        <span className="material-symbols-outlined text-[48px] text-on-surface-variant/20 mb-4">
          rate_review
        </span>
        <p className="text-on-surface-variant font-medium">No reviews yet.</p>
        <p className="text-sm text-on-surface-variant/60 mt-1">Be the first to share your experience!</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {data.reviews.map((review) => (
        <div key={review.id} className="group">
          <div className="flex items-start gap-4">
            {/* User Avatar Placeholder */}
            <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold shrink-0">
              {review.user.full_name.charAt(0)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <h4 className="font-bold text-on-surface truncate">
                  {review.user.full_name}
                </h4>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-0.5 text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span 
                        key={star} 
                        className={`material-symbols-outlined text-[16px] ${star <= review.rating ? 'fill-current' : 'opacity-20'}`}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-on-surface-variant/40 uppercase tracking-wider">
                    {new Date(review.created_at).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
              </div>
              
              <p className="text-sm text-on-surface-variant leading-relaxed font-body">
                {review.comment}
              </p>
            </div>
          </div>
          <div className="h-[1px] w-full bg-gradient-to-r from-outline-variant/10 via-outline-variant/5 to-transparent mt-8 group-last:hidden" />
        </div>
      ))}

      {data.total > data.limit && (
        <button className="w-full py-3 rounded-xl border border-outline-variant/15 text-sm font-semibold text-on-surface hover:bg-surface-container transition-colors mt-4">
          Load More Reviews
        </button>
      )}
    </div>
  );
}
