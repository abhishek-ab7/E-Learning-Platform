'use client';

import { CourseFilters, DurationFilter, CourseLevel, CourseSortOption } from '@/types/course.types';
import { cn } from '@/lib/utils';

// ─── Types ─────────────────────────────────────────────────────────────────────

interface FilterPanelProps {
  filters: CourseFilters;
  onChange: (updates: Partial<CourseFilters>) => void;
  onClear: () => void;
  resultCount?: number;
  totalCount?: number;
}

// ─── Config ────────────────────────────────────────────────────────────────────

const DURATION_OPTIONS: { label: string; value: DurationFilter | undefined }[] = [
  { label: 'Any length',    value: undefined },
  { label: 'Short (< 3h)', value: 'short' },
  { label: 'Medium (3–10h)',value: 'medium' },
  { label: 'Long (> 10h)', value: 'long' },
];

const LEVEL_OPTIONS: { label: string; value: CourseLevel | undefined }[] = [
  { label: 'All levels',   value: undefined },
  { label: 'Beginner',     value: 'beginner' },
  { label: 'Intermediate', value: 'intermediate' },
  { label: 'Advanced',     value: 'advanced' },
];

const SORT_OPTIONS: { label: string; value: CourseSortOption }[] = [
  { label: 'Top rated',    value: 'rating' },
  { label: 'Newest',       value: 'newest' },
  { label: 'Most popular', value: 'popular' },
  { label: 'Price: Low',   value: 'price_asc' },
  { label: 'Price: High',  value: 'price_desc' },
];

const RATING_OPTIONS = [4.5, 4.0, 3.5, 3.0];

// ─── Section wrapper ──────────────────────────────────────────────────────────

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-outline-variant pb-4 last:border-0">
      <h4 className="text-sm font-semibold text-on-surface mb-3">{title}</h4>
      {children}
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function FilterPanel({
  filters,
  onChange,
  onClear,
  resultCount,
  totalCount,
}: FilterPanelProps) {
  // Check if any non-default filter is active
  const hasActiveFilters =
    !!filters.category_id    ||
    filters.price_min !== undefined ||
    filters.price_max !== undefined ||
    filters.rating_min !== undefined ||
    filters.duration !== undefined ||
    filters.is_free === true ||
    filters.level !== undefined;

  return (
    <aside className="w-full lg:w-64 shrink-0 space-y-4" aria-label="Course filters">
      {/* Filter header */}
      <div className="flex items-center justify-between">
        <h3 className="text-md font-semibold text-on-surface flex items-center gap-2">
          <svg className="w-4 h-4 text-on-surface-variant" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
          </svg>
          Filters
        </h3>
        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="text-xs text-primary hover:underline font-medium"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Results count */}
      {resultCount !== undefined && (
        <p className="text-sm text-on-surface-variant">
          Showing <span className="font-semibold text-on-surface">{resultCount.toLocaleString()}</span>
          {totalCount !== undefined && totalCount !== resultCount && (
            <> of <span className="font-semibold text-on-surface">{totalCount.toLocaleString()}</span></>
          )} courses
        </p>
      )}

      <div className="bg-surface-container rounded-lg border border-outline-variant p-4 space-y-4">

        {/* SORT */}
        <FilterSection title="Sort by">
          <select
            id="course-sort"
            aria-label="Sort courses by"
            value={filters.sort}
            onChange={(e) => onChange({ sort: e.target.value as CourseSortOption, page: 1 })}
            className="w-full h-10 rounded border border-outline-variant text-sm text-on-surface px-2 bg-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </FilterSection>

        {/* FREE ONLY TOGGLE — updates immediately, no Apply button */}
        <FilterSection title="Price">
          <div className="flex items-center justify-between cursor-pointer py-1">
            <label htmlFor="free-only-toggle" className="text-sm text-on-surface flex-1 cursor-pointer">
              Free courses only
            </label>
            <button
              id="free-only-toggle"
              role="switch"
              aria-checked={filters.is_free === true}
              aria-label="Show free courses only"
              onClick={() => onChange({ is_free: filters.is_free === true ? undefined : true, page: 1 })}
              className={cn(
                'relative inline-flex items-center w-11 h-6 rounded-full transition-colors duration-200 shrink-0',
                filters.is_free === true ? 'bg-primary' : 'bg-surface-container-high'
              )}
            >
              <span
                className={cn(
                  'w-5 h-5 rounded-full bg-on-surface shadow transition-transform duration-200',
                  filters.is_free === true ? 'translate-x-5.5' : 'translate-x-0.5'
                )}
              />
            </button>
          </div>

          {/* Price range — hidden when free toggle is on */}
          {!filters.is_free && (
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <label htmlFor="price-min" className="text-xs text-on-surface-variant mb-1.5 block font-medium">Min (₹)</label>
                  <input
                    id="price-min"
                    type="number"
                    min={0}
                    max={filters.price_max ?? 10000}
                    step={100}
                    value={filters.price_min ?? ''}
                    onChange={(e) => onChange({
                      price_min: e.target.value ? parseInt(e.target.value) : undefined,
                      page: 1
                    })}
                    placeholder="0"
                    className="w-full h-10 rounded border border-outline-variant bg-surface-container-high text-on-surface text-sm px-2 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
                <span className="text-on-surface-variant mt-6 text-lg">–</span>
                <div className="flex-1">
                  <label htmlFor="price-max" className="text-xs text-on-surface-variant mb-1.5 block font-medium">Max (₹)</label>
                  <input
                    id="price-max"
                    type="number"
                    min={filters.price_min ?? 0}
                    step={100}
                    value={filters.price_max ?? ''}
                    onChange={(e) => onChange({
                      price_max: e.target.value ? parseInt(e.target.value) : undefined,
                      page: 1
                    })}
                    placeholder="Any"
                    className="w-full h-10 rounded border border-outline-variant bg-surface-container-high text-on-surface text-sm px-2 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
              </div>
            </div>
          )}
        </FilterSection>

        {/* MINIMUM RATING — radio buttons, updates immediately */}
        <FilterSection title="Minimum rating">
          <div className="space-y-1">
            <label htmlFor="rating-any" className="flex items-center gap-3 py-2 cursor-pointer group hover:bg-surface-container-high px-2 -mx-2 rounded-md transition-colors">
              <input
                id="rating-any"
                type="radio"
                name="rating"
                checked={filters.rating_min === undefined}
                onChange={() => onChange({ rating_min: undefined, page: 1 })}
                className="w-4 h-4 accent-primary shrink-0"
              />
              <span className="text-sm text-on-surface">Any rating</span>
            </label>
            {RATING_OPTIONS.map((r) => (
              <label key={r} htmlFor={`rating-${r}`} className="flex items-center gap-3 py-2 cursor-pointer group hover:bg-surface-container-high px-2 -mx-2 rounded-md transition-colors">
                <input
                  id={`rating-${r}`}
                  type="radio"
                  name="rating"
                  checked={filters.rating_min === r}
                  onChange={() => onChange({ rating_min: r, page: 1 })}
                  className="w-4 h-4 accent-primary shrink-0"
                />
                <span className="text-sm text-on-surface flex items-center gap-1">
                  <span className="text-yellow-500 font-bold" aria-hidden="true">{'★'.repeat(Math.floor(r))}</span>
                  <span className="sr-only">{r} stars and up</span>
                  <span aria-hidden="true">{r}+</span>
                </span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* DURATION — updates immediately */}
        <FilterSection title="Duration">
          <div className="space-y-1">
            {DURATION_OPTIONS.map((opt, idx) => (
              <label key={opt.label} htmlFor={`duration-${idx}`} className="flex items-center gap-3 py-2 cursor-pointer group hover:bg-surface-container-high px-2 -mx-2 rounded-md transition-colors">
                <input
                  id={`duration-${idx}`}
                  type="radio"
                  name="duration"
                  checked={filters.duration === opt.value}
                  onChange={() => onChange({ duration: opt.value, page: 1 })}
                  className="w-4 h-4 accent-primary shrink-0"
                />
                <span className="text-sm text-on-surface">{opt.label}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* LEVEL */}
        <FilterSection title="Level">
          <div className="space-y-1">
            {LEVEL_OPTIONS.map((opt, idx) => (
              <label key={opt.label} htmlFor={`level-${idx}`} className="flex items-center gap-3 py-2 cursor-pointer group hover:bg-surface-container-high px-2 -mx-2 rounded-md transition-colors">
                <input
                  id={`level-${idx}`}
                  type="radio"
                  name="level"
                  checked={filters.level === opt.value}
                  onChange={() => onChange({ level: opt.value, page: 1 })}
                  className="w-4 h-4 accent-primary shrink-0"
                />
                <span className="text-sm text-on-surface">{opt.label}</span>
              </label>
            ))}
          </div>
        </FilterSection>

      </div>
    </aside>
  );
}
