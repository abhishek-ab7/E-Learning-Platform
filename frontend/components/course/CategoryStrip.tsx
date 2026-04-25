'use client';

import { useRef } from 'react';
import { useCategories } from '@/hooks/useCategories';
import { cn } from '@/lib/utils';

interface CategoryStripProps {
  activeCategoryId: string | undefined;
  onCategoryChange: (categoryId: string | undefined) => void;
}

export default function CategoryStrip({
  activeCategoryId,
  onCategoryChange,
}: CategoryStripProps) {
  const { data, isLoading } = useCategories();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll active pill into view
  function scrollToActive(el: HTMLButtonElement | null) {
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }

  return (
    <div className="relative bg-surface border-b border-outline-variant">
      {/* Left gradient fade */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" aria-hidden="true"/>
      {/* Right gradient fade */}
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" aria-hidden="true"/>

      <div
        ref={scrollRef}
        className="flex items-center gap-2 px-4 py-3 overflow-x-auto scrollbar-hide"
        role="list"
        aria-label="Course categories"
      >
        {/* "All" pill — always first */}
        <button
          role="listitem"
          onClick={() => onCategoryChange(undefined)}
          ref={(el) => { if (!activeCategoryId) scrollToActive(el); }}
          className={cn(
            'shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 whitespace-nowrap',
            !activeCategoryId
              ? 'bg-primary text-on-primary shadow-sm'
              : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest'
          )}
          aria-pressed={!activeCategoryId}
        >
          All Courses
        </button>

        {/* Loading skeleton pills */}
        {isLoading &&
          Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="shrink-0 h-8 rounded-full bg-surface-container-highest animate-pulse-slow"
              style={{ width: `${80 + (i % 3) * 20}px` }}
              aria-hidden="true"
            />
          ))
        }

        {/* Category pills — from API */}
        {data?.data.map((cat) => (
          <button
            key={cat.id}
            role="listitem"
            onClick={() => {
              onCategoryChange(cat.id);
            }}
            ref={(el) => { if (activeCategoryId === cat.id) scrollToActive(el); }}
            className={cn(
              'shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium',
              'transition-colors duration-150 whitespace-nowrap',
              activeCategoryId === cat.id
                ? 'bg-primary text-on-primary shadow-sm'   // MUST use primary purple
                : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest'
            )}
            aria-pressed={activeCategoryId === cat.id}
          >
            {cat.icon && <span aria-hidden="true">{cat.icon}</span>}
            {cat.name}
            <span className={cn(
              'text-xs rounded-full px-1.5 py-0.5 font-normal',
              activeCategoryId === cat.id
                ? 'bg-background/20 text-on-primary'
                : 'bg-surface-container-highest text-on-surface-variant'
            )}>
              {cat.course_count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
