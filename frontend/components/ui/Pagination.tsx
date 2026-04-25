'use client';

import { cn } from '@/lib/utils';

interface PaginationProps {
  page: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  page,
  totalPages,
  hasNext,
  hasPrev,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  // Build page number range — show 5 pages centred on current page
  function getPageNumbers(): (number | '...')[] {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | '...')[] = [1];
    if (page > 3) pages.push('...');
    const start = Math.max(2, page - 1);
    const end   = Math.min(totalPages - 1, page + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (page < totalPages - 2) pages.push('...');
    pages.push(totalPages);
    return pages;
  }

  return (
    <nav
      className="flex items-center justify-center gap-1 py-8"
      role="navigation"
      aria-label="Pagination"
    >
      {/* Previous button */}
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={!hasPrev}
        className={cn(
          'flex items-center gap-1.5 px-3 h-9 rounded text-sm font-medium transition-colors',
          hasPrev
            ? 'text-body-text hover:bg-surface'
            : 'text-gray-300 cursor-not-allowed'
        )}
        aria-label="Previous page"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
        Prev
      </button>

      {/* Page numbers */}
      {getPageNumbers().map((p, i) =>
        p === '...' ? (
          <span key={`ellipsis-${i}`} className="w-9 h-9 flex items-center justify-center text-meta-text text-sm">
            ···
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p as number)}
            aria-current={p === page ? 'page' : undefined}
            className={cn(
              'w-9 h-9 rounded text-sm font-medium transition-colors',
              p === page
                ? 'bg-primary text-white'
                : 'text-body-text hover:bg-surface'
            )}
          >
            {p}
          </button>
        )
      )}

      {/* Next button */}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={!hasNext}
        className={cn(
          'flex items-center gap-1.5 px-3 h-9 rounded text-sm font-medium transition-colors',
          hasNext
            ? 'text-body-text hover:bg-surface'
            : 'text-gray-300 cursor-not-allowed'
        )}
        aria-label="Next page"
      >
        Next
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </button>
    </nav>
  );
}
