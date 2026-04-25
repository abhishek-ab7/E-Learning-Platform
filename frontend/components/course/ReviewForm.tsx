'use client';

import { useState } from 'react';
import { useCreateReview } from '@/hooks/useReviews';

interface ReviewFormProps {
  courseId: string;
  onSuccess?: () => void;
}

export default function ReviewForm({ courseId, onSuccess }: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const { mutate: createReview, isPending, error } = useCreateReview(courseId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    
    createReview(
      { rating, comment },
      {
        onSuccess: () => {
          setRating(0);
          setComment('');
          onSuccess?.();
        },
      }
    );
  };

  return (
    <div className="bg-surface-container-low rounded-2xl p-6 md:p-8 border border-outline-variant/10 shadow-sm relative overflow-hidden group">
      {/* Decorative background glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-700" aria-hidden="true" />
      
      <h3 className="text-xl font-['Sora'] font-bold text-on-surface mb-6 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
        Leave a Review
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        {/* Star Rating */}
        <div>
          <label id="rating-label" className="text-sm font-medium text-on-surface-variant mb-3 block">
            How would you rate this course?
          </label>
          <div 
            className="flex items-center gap-1.5" 
            role="radiogroup" 
            aria-labelledby="rating-label"
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40 ${
                  star <= (hoverRating || rating)
                    ? 'text-yellow-400 bg-yellow-400/10'
                    : 'text-on-surface-variant/40 bg-surface-container'
                }`}
                aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                aria-checked={rating === star}
                role="radio"
              >
                <span className={`material-symbols-outlined text-[24px] ${star <= (hoverRating || rating) ? 'fill-current' : ''}`}>
                  star
                </span>
              </button>
            ))}
            <span className="ml-3 text-sm font-bold text-on-surface min-w-[3rem]" aria-hidden="true">
              {rating > 0 ? `${rating}.0` : '--'}
            </span>
          </div>
        </div>

        {/* Comment Textarea */}
        <div>
          <label htmlFor="review-comment" className="text-sm font-medium text-on-surface-variant mb-2 block">
            Write your feedback (optional)
          </label>
          <div className="relative">
            <textarea
              id="review-comment"
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us what you liked or what could be improved..."
              className="w-full bg-surface-container border border-outline-variant/15 rounded-xl px-4 py-3 text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all resize-none font-body text-sm leading-relaxed"
            />
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="text-red-400 text-xs flex items-center gap-2 bg-red-400/10 p-3 rounded-lg border border-red-400/20">
            <span className="material-symbols-outlined text-[16px]">error</span>
            {(error as any)?.response?.data?.message || 'Failed to submit review. Are you enrolled?'}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={rating === 0 || isPending}
          className={`w-full py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
            rating === 0 || isPending
              ? 'bg-surface-container-highest text-on-surface-variant/40 cursor-not-allowed'
              : 'bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-[0_8px_32px_-8px_rgba(124,58,237,0.4)] hover:shadow-[0_12px_48px_-8px_rgba(124,58,237,0.6)] hover:-translate-y-0.5 active:translate-y-0'
          }`}
        >
          {isPending ? (
            <>
              <div className="w-5 h-5 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Submit Review
              <span className="material-symbols-outlined text-[18px]">send</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
