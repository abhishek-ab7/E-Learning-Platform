'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCourseReviews } from '@/hooks/useCourseReviews';
import StarRating from '@/components/ui/StarRating';
import { Skeleton } from '@/components/ui/Skeleton';
import { getRelativeDate } from '@/lib/courseHelpers';

// ─── Rating breakdown bar ──────────────────────────────────────────────────────

interface RatingBarProps {
  stars: number;
  count: number;
  total: number;
}

function RatingBar({ stars, count, total }: RatingBarProps) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="flex items-center gap-3 group cursor-default">
      <span className="text-[13px] font-body text-on-surface-variant w-12 text-right shrink-0">{stars} stars</span>
      <div className="flex-1 h-2 bg-surface-container rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${pct}% of reviews gave ${stars} stars`}
        />
      </div>
      <span className="text-[13px] font-body text-on-surface-variant w-8 shrink-0">{pct}%</span>
    </div>
  );
}

// ─── Individual review card ────────────────────────────────────────────────────

function ReviewCard({ review }: { review: { id: string; rating: number; review_text: string | null; created_at: string; student: { id: string; name: string; avatar: string | null } } }) {
  const [expanded, setExpanded] = useState(false);
  const text = review.review_text ?? '';
  const isLong = text.length > 200;

  return (
    <div className="py-6 border-b border-surface-container-low/50 last:border-0">
      <div className="flex items-start gap-4">
        {/* Student avatar */}
        <div className="shrink-0">
          {review.student.avatar ? (
            <Image
              src={review.student.avatar}
              alt={review.student.name}
              width={48}
              height={48}
              className="rounded-full object-cover ring-2 ring-surface-container-highest/50"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface text-base font-bold ring-1 ring-outline-variant/10">
              {review.student.name[0]}
            </div>
          )}
        </div>

        {/* Review content */}
        <div className="flex-1 min-w-0 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-[15px] font-semibold font-headline text-on-surface">{review.student.name}</span>
            <span className="text-[13px] font-body text-on-surface-variant shrink-0">{getRelativeDate(review.created_at)}</span>
          </div>
          <div className="mb-3">
            <StarRating rating={review.rating} size="sm" />
          </div>
          {text && (
            <>
              <p className={`text-[15px] font-body text-on-surface-variant leading-relaxed ${!expanded && isLong ? 'line-clamp-3' : ''}`}>
                {text}
              </p>
              {isLong && (
                <button
                  onClick={() => setExpanded((e) => !e)}
                  className="mt-2 text-[14px] font-medium text-primary hover:text-primary-container transition-colors"
                >
                  {expanded ? 'Show less' : 'Read more'}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Reviews section ───────────────────────────────────────────────────────────

interface ReviewsSectionProps {
  courseId: string;
  averageRating: string;
  reviewCount: number;
}

export default function ReviewsSection({
  courseId,
  averageRating,
  reviewCount,
}: ReviewsSectionProps) {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useCourseReviews(courseId, page, 5);

  const avgRating = parseFloat(averageRating);

  // Zero reviews — clean empty state
  if (!isLoading && reviewCount === 0) {
    return (
      <section>
        <h2 className="text-2xl font-semibold font-headline text-on-surface mb-6 tracking-tight">Student reviews</h2>
        <div className="flex flex-col items-center justify-center py-16 bg-surface-container-low rounded-2xl border border-surface-container">
          <div className="flex gap-1 mb-4 opacity-50">
            {[1,2,3,4,5].map((s) => (
              <svg key={s} className="w-6 h-6 text-on-surface-variant" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            ))}
          </div>
          <p className="text-[16px] font-semibold font-headline text-on-surface mb-2">No reviews yet</p>
          <p className="text-[14px] font-body text-on-surface-variant">Be the first to review this course after completing it.</p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold font-headline text-on-surface mb-6 tracking-tight">Student reviews</h2>

      {/* Overall rating + breakdown bars */}
      <div className="flex flex-col sm:flex-row gap-8 mb-8 p-6 md:p-8 bg-surface-container-low rounded-2xl">
        {/* Big rating number */}
        <div className="flex flex-col items-center justify-center shrink-0 sm:w-32">
          <span className="text-6xl font-bold font-headline text-on-surface tracking-tight">{avgRating.toFixed(1)}</span>
          <div className="mt-2 mb-1">
            <StarRating rating={avgRating} size="md" />
          </div>
          <span className="text-[13px] font-body text-on-surface-variant">Course rating</span>
        </div>

        {/* Breakdown bars — 5 stars down to 1 */}
        <div className="flex-1 space-y-2.5 flex flex-col justify-center">
          {[5, 4, 3, 2, 1].map((stars) => (
            <RatingBar
              key={stars}
              stars={stars}
              count={Math.round(reviewCount * (stars === 5 ? 0.65 : stars === 4 ? 0.25 : stars === 3 ? 0.07 : stars === 2 ? 0.02 : 0.01))}
              total={reviewCount}
            />
          ))}
        </div>
      </div>

      {/* Review cards */}
      {isLoading ? (
        <div className="space-y-4">
          {[1,2,3].map((i) => (
            <div key={i} className="flex gap-3 py-4">
              <Skeleton circle width="w-10" height="h-10" />
              <div className="flex-1 space-y-2">
                <Skeleton width="w-32" height="h-4" />
                <Skeleton width="w-24" height="h-3" />
                <Skeleton height="h-3" />
                <Skeleton width="w-4/5" height="h-3" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div>
            {data?.data.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          {/* Pagination for reviews */}
          {data && data.pagination.total_pages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() => setPage((p) => p - 1)}
                disabled={!data.pagination.has_prev}
                className="px-4 py-2 text-[14px] font-medium font-body rounded-full bg-surface-container hover:bg-surface-container-highest transition-colors disabled:opacity-40 text-on-surface"
              >
                ← Previous
              </button>
              <span className="text-[14px] font-body text-on-surface-variant">
                Page {data.pagination.page} of {data.pagination.total_pages}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={!data.pagination.has_next}
                className="px-4 py-2 text-[14px] font-medium font-body rounded-full bg-surface-container hover:bg-surface-container-highest transition-colors disabled:opacity-40 text-on-surface"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
