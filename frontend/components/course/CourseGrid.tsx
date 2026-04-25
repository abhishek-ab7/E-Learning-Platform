'use client';

import CourseCard from './CourseCard';
import { CourseCardSkeleton } from '@/components/ui/Skeleton';
import { CourseListItem } from '@/types/course.types';
import Button from '@/components/ui/Button';

interface CourseGridProps {
  courses: CourseListItem[];
  isLoading: boolean;
  isFetching: boolean;  // true during background refetch (pagination transition)
  hasFilters: boolean;  // true when any non-default filter is active
  onClearFilters: () => void;
  skeletonCount?: number;
}

// Skeleton count matches the grid layout default (12 cards = 4 rows of 3 on desktop)
const DEFAULT_SKELETON_COUNT = 12;

export default function CourseGrid({
  courses,
  isLoading,
  isFetching,
  hasFilters,
  onClearFilters,
  skeletonCount = DEFAULT_SKELETON_COUNT,
}: CourseGridProps) {

  // Grid classes:
  // mobile (375px):  1 column
  // tablet (768px):  2 columns
  // desktop (1280px): 3 columns
  const gridClass = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5';

  // ── Loading state: show skeleton grid ───────────────────────────────────────
  if (isLoading) {
    return (
      <div className={gridClass} aria-live="polite" aria-busy="true">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <CourseCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  // ── Empty state ─────────────────────────────────────────────────────────────
  if (courses.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-20 px-6 text-center"
        aria-live="polite"
      >
        {/* SVG illustration — geometric, no clipart */}
        <svg
          className="w-32 h-32 text-surface-container-highest mb-6"
          viewBox="0 0 128 128"
          fill="none"
          aria-hidden="true"
        >
          <rect x="16" y="24" width="96" height="12" rx="6" fill="currentColor"/>
          <rect x="16" y="44" width="80" height="8" rx="4" fill="currentColor"/>
          <rect x="16" y="60" width="88" height="8" rx="4" fill="currentColor"/>
          <rect x="16" y="76" width="64" height="8" rx="4" fill="currentColor"/>
          <circle cx="96" cy="88" r="24" fill="currentColor" opacity="0.3"/>
          <path d="M88 88l5 5 11-11" stroke="#958da1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <h3 className="text-xl font-semibold text-on-surface mb-2">No courses found</h3>
        <p className="text-on-surface-variant text-sm mb-6 max-w-sm">
          {hasFilters
            ? 'No courses match your current filters. Try adjusting your search or filters.'
            : 'No courses available yet. Check back soon!'}
        </p>
        {hasFilters && (
          <Button variant="secondary" onClick={onClearFilters}>
            Clear all filters
          </Button>
        )}
      </div>
    );
  }

  // ── Results grid ─────────────────────────────────────────────────────────────
  return (
    <div
      className={`${gridClass} ${isFetching ? 'opacity-60 transition-opacity duration-200' : ''}`}
      aria-live="polite"
      aria-busy={isFetching}
    >
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
