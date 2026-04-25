'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CourseFilters, CourseSortOption, DurationFilter, CourseLevel } from '@/types/course.types';
import { useDebounce } from '@/hooks/useDebounce';
import { useCourses } from '@/hooks/useCourses';
import HeroBanner from './HeroBanner';
import CategoryStrip from './CategoryStrip';
import FilterPanel from './FilterPanel';
import CourseGrid from './CourseGrid';

export default function BrowseContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);

  // 1. Initial Load: Parse URL state immediately
  const [filters, setFilters] = useState<CourseFilters>(() => {
    return {
      page: Number(searchParams.get('page')) || 1,
      limit: Number(searchParams.get('limit')) || 12,
      sort: (searchParams.get('sort') as CourseSortOption) || 'popular',
      q: searchParams.get('q') || undefined,
      category_id: searchParams.get('category_id') || undefined,
      price_min: searchParams.has('price_min') ? Number(searchParams.get('price_min')) : undefined,
      price_max: searchParams.has('price_max') ? Number(searchParams.get('price_max')) : undefined,
      rating_min: searchParams.has('rating_min') ? Number(searchParams.get('rating_min')) : undefined,
      duration: (searchParams.get('duration') as DurationFilter) || undefined,
      is_free: searchParams.get('is_free') === 'true' ? true : undefined,
      level: (searchParams.get('level') as CourseLevel) || undefined,
    };
  });

  // 2. Typing: local input state + 300ms debounce
  const [searchInput, setSearchInput] = useState(filters.q || '');
  const debouncedSearch = useDebounce(searchInput, 300);

  // Sync debounced search to filters (only after initial render to avoid double fetching)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setFilters((prev) => {
      // If search query hasn't changed, do nothing
      if (prev.q === (debouncedSearch || undefined)) return prev;
      return { ...prev, q: debouncedSearch || undefined, page: 1 };
    });
  }, [debouncedSearch]);

  // Sync filters state to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.page > 1) params.set('page', String(filters.page));
    if (filters.limit !== 12) params.set('limit', String(filters.limit));
    if (filters.sort !== 'popular') params.set('sort', filters.sort);
    if (filters.q) params.set('q', filters.q);
    if (filters.category_id) params.set('category_id', filters.category_id);
    if (filters.price_min !== undefined) params.set('price_min', String(filters.price_min));
    if (filters.price_max !== undefined) params.set('price_max', String(filters.price_max));
    if (filters.rating_min !== undefined) params.set('rating_min', String(filters.rating_min));
    if (filters.duration) params.set('duration', filters.duration);
    if (filters.is_free) params.set('is_free', 'true');
    if (filters.level) params.set('level', filters.level);

    // Using replace so we don't spam browser history on every filter change
    router.replace(`/browse?${params.toString()}`, { scroll: false });
  }, [filters, router]);

  // Fetch data
  const { data, isLoading, isFetching } = useCourses(filters);

  // Handlers
  const handleFilterChange = (updates: Partial<CourseFilters>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  };

  const handleClearFilters = () => {
    // Reset only filters, keep search query & limit
    setFilters((prev) => ({
      page: 1,
      limit: prev.limit,
      sort: 'popular',
      q: prev.q, 
    }));
  };

  const handleCategoryChange = (categoryId: string | undefined) => {
    handleFilterChange({ category_id: categoryId, page: 1 });
  };

  const hasActiveFilters =
    !!filters.category_id ||
    filters.price_min !== undefined ||
    filters.price_max !== undefined ||
    filters.rating_min !== undefined ||
    filters.duration !== undefined ||
    filters.is_free === true ||
    filters.level !== undefined;

  return (
    <>
      <HeroBanner
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        totalCourses={data?.pagination.total}
      />
      
      <CategoryStrip
        activeCategoryId={filters.category_id}
        onCategoryChange={handleCategoryChange}
      />

      <div className="max-w-[1400px] mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        {/* Left Sidebar: Filters */}
        <FilterPanel
          filters={filters}
          onChange={handleFilterChange}
          onClear={handleClearFilters}
          resultCount={data?.data.length}
          totalCount={data?.pagination.total}
        />

        {/* Right Content: Grid & Pagination */}
        <div className="flex-1 flex flex-col min-h-[500px]">
          <CourseGrid
            courses={data?.data || []}
            isLoading={isLoading}
            isFetching={isFetching && !isLoading}
            hasFilters={hasActiveFilters || !!filters.q}
            onClearFilters={() => {
              handleClearFilters();
              setSearchInput(''); // "Clear all filters" from empty state also clears search
            }}
          />

          {/* Simple Pagination */}
          {data?.pagination && data.pagination.total_pages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              <button
                onClick={() => handleFilterChange({ page: filters.page - 1 })}
                disabled={filters.page === 1}
                className="px-4 py-2 rounded border border-gray-200 text-sm font-medium disabled:opacity-50 hover:bg-gray-50 transition-colors"
              >
                Previous
              </button>
              <span className="text-sm text-meta-text px-4">
                Page <strong className="text-body-text">{filters.page}</strong> of {data.pagination.total_pages}
              </span>
              <button
                onClick={() => handleFilterChange({ page: filters.page + 1 })}
                disabled={filters.page === data.pagination.total_pages}
                className="px-4 py-2 rounded border border-gray-200 text-sm font-medium disabled:opacity-50 hover:bg-gray-50 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
