'use client';

import { useState, useCallback } from 'react';
import { useCourses } from '@/hooks/useCourses';
import { useDebounce } from '@/hooks/useDebounce';
import { CourseFilters } from '@/types/course.types';
import HeroBanner from '@/components/course/HeroBanner';
import CategoryStrip from '@/components/course/CategoryStrip';
import FilterPanel from '@/components/course/FilterPanel';
import CourseGrid from '@/components/course/CourseGrid';
import Pagination from '@/components/ui/Pagination';

// Default filter state — centralised so reset is consistent
const DEFAULT_FILTERS: CourseFilters = {
  page:  1,
  limit: 12,
  sort:  'rating',
};

export default function CourseBrowsePage() {
  // Raw search input (immediate — not debounced)
  const [searchInput, setSearchInput] = useState('');
  // Filter state (everything except the search string)
  const [filters, setFilters] = useState<CourseFilters>(DEFAULT_FILTERS);

  // Debounce the search string — 300ms delay before firing API call
  const debouncedSearch = useDebounce(searchInput, 300);

  // Merged filters object passed to useCourses
  const activeFilters: CourseFilters = {
    ...filters,
    q: debouncedSearch || undefined,
    // When search changes, reset to page 1
    page: debouncedSearch !== (filters.q ?? '') ? 1 : filters.page,
  };

  const { data, isLoading, isFetching } = useCourses(activeFilters);

  // Update individual filter fields, always resetting page unless page is in the update
  const updateFilters = useCallback((updates: Partial<CourseFilters>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  }, []);

  // Clear all filters back to defaults
  const clearFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setSearchInput('');
  }, []);

  // Check if any filter is active
  const hasFilters =
    !!searchInput           ||
    !!filters.category_id  ||
    filters.price_min !== undefined ||
    filters.price_max !== undefined ||
    filters.rating_min !== undefined ||
    filters.duration !== undefined ||
    filters.is_free === true ||
    filters.level !== undefined;

  const pagination = data?.pagination;

  return (
    <div className="min-h-screen bg-surface">
      {/* Hero banner with embedded search */}
      <HeroBanner
        searchValue={searchInput}
        onSearchChange={(val) => {
          setSearchInput(val);
          setFilters((prev) => ({ ...prev, page: 1 }));
        }}
        totalCourses={pagination?.total}
      />

      {/* Category strip */}
      <CategoryStrip
        activeCategoryId={filters.category_id}
        onCategoryChange={(id) => updateFilters({ category_id: id, page: 1 })}
      />

      {/* Main content: filter panel + course grid */}
      <div className="max-w-[1200px] mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Filter panel — full width on mobile, 256px sidebar on desktop */}
          <FilterPanel
            filters={activeFilters}
            onChange={updateFilters}
            onClear={clearFilters}
            resultCount={data?.data.length}
            totalCount={pagination?.total}
          />

          {/* Course grid — takes remaining space */}
          <div className="flex-1 min-w-0">
            {/* Results count — updates with each filter or search change */}
            {!isLoading && pagination && (
              <div className="flex items-center justify-between mb-5">
                <p className="text-sm text-on-surface-variant">
                  Showing{' '}
                  <span className="font-semibold text-on-surface">
                    {((pagination.page - 1) * pagination.limit) + 1}–{Math.min(pagination.page * pagination.limit, pagination.total)}
                  </span>{' '}
                  of{' '}
                  <span className="font-semibold text-on-surface">
                    {pagination.total.toLocaleString()}
                  </span>{' '}
                  courses
                </p>
                {isFetching && !isLoading && (
                  <span className="text-xs text-on-surface-variant animate-pulse">Updating...</span>
                )}
              </div>
            )}

            <CourseGrid
              courses={data?.data ?? []}
              isLoading={isLoading}
              isFetching={isFetching}
              hasFilters={hasFilters}
              onClearFilters={clearFilters}
            />

            {/* Pagination */}
            {pagination && !isLoading && (
              <Pagination
                page={pagination.page}
                totalPages={pagination.total_pages}
                hasNext={pagination.has_next}
                hasPrev={pagination.has_prev}
                onPageChange={(p) => {
                  updateFilters({ page: p });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
