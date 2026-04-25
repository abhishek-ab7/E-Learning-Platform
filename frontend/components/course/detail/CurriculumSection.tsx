'use client';

import { useState, useRef, useEffect } from 'react';
import { ModuleWithLessons } from '@/types/course.types';
import DurationBadge from '@/components/ui/DurationBadge';
import { cn } from '@/lib/utils';

// ─── Lesson row ───────────────────────────────────────────────────────────────

interface LessonRowProps {
  lesson: ModuleWithLessons['lessons'][number];
  isEnrolled: boolean;
}

function LessonRow({ lesson, isEnrolled }: LessonRowProps) {
  const isAccessible = isEnrolled || lesson.is_free_preview;

  return (
    <div className={cn(
      'flex items-center gap-3 px-5 py-4 last:border-0',
      'group transition-colors duration-150',
      isAccessible ? 'hover:bg-surface-container-low cursor-pointer' : 'opacity-60'
    )}>
      {/* Play / lock icon */}
      <span className={cn('w-7 h-7 rounded-full flex items-center justify-center shrink-0',
        isAccessible ? 'bg-primary/10 text-primary' : 'bg-surface-container-high text-on-surface-variant'
      )}>
        {isAccessible ? (
          <svg className="w-3 h-3 ml-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
        ) : (
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0110 0v4"/>
          </svg>
        )}
      </span>

      {/* Lesson title */}
      <span className={cn(
        'flex-1 text-[15px] truncate font-body leading-relaxed',
        isAccessible ? 'text-on-surface group-hover:text-primary' : 'text-on-surface-variant'
      )}>
        {lesson.title}
      </span>

      {/* Free preview badge */}
      {lesson.is_free_preview && !isEnrolled && (
        <span className="shrink-0 font-body text-xs font-medium text-on-secondary-container bg-secondary-container border border-outline-variant/15 px-2 py-0.5 rounded-full">
          Free Preview
        </span>
      )}

      {/* Duration */}
      <span className="shrink-0 text-on-surface-variant font-body">
        <DurationBadge minutes={lesson.duration_minutes} />
      </span>
    </div>
  );
}

// ─── Module accordion item ─────────────────────────────────────────────────────

interface ModuleItemProps {
  module: ModuleWithLessons;
  isEnrolled: boolean;
  defaultOpen?: boolean;
}

function ModuleItem({ module, isEnrolled, defaultOpen = false }: ModuleItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | undefined>(undefined);

  // Measure content height whenever it changes (lessons length, etc.)
  // This ensures the animation is always accurate and "jump-free"
  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, [module.lessons.length, isOpen]);

  const totalDuration = module.lessons.reduce((sum, l) => sum + l.duration_minutes, 0);

  return (
    <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_8px_32px_-10px_rgba(210,187,255,0.02)]">
      {/* Module header — clickable */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        className={cn(
          'w-full flex items-center gap-3 px-5 py-5 text-left',
          'bg-surface-container-lowest hover:bg-surface-container-low transition-colors duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary'
        )}
        aria-expanded={isOpen}
      >
        {/* Chevron — rotates smoothly on open/close */}
        <svg
          className={cn('w-4 h-4 text-on-surface-variant shrink-0 transition-transform duration-200',
            isOpen ? 'rotate-180' : 'rotate-0'
          )}
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9"/>
        </svg>

        {/* Module title */}
        <span className="flex-1 font-headline font-semibold text-on-surface text-[15px] tracking-tight">
          {module.title}
        </span>

        {/* Lesson count + duration */}
        <span className="text-xs font-body text-on-surface-variant whitespace-nowrap shrink-0">
          {module.lessons.length} lesson{module.lessons.length !== 1 ? 's' : ''}
          {' · '}
          <DurationBadge minutes={totalDuration} />
        </span>
      </button>

      {/*
        CRITICAL: Use max-height CSS transition for smooth open/close
        - height is measured via ref to avoid hardcoded arbitrary values
        - overflow-hidden contains the lessons during transition
      */}
      <div
        className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
        style={{
          maxHeight: isOpen ? `${height ?? 1000}px` : '0px',
        }}
        aria-hidden={!isOpen}
      >
        <div ref={contentRef} className="bg-surface-container-lowest pb-2">
          {module.lessons.map((lesson) => (
            <LessonRow key={lesson.id} lesson={lesson} isEnrolled={isEnrolled} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Curriculum section ────────────────────────────────────────────────────────

interface CurriculumSectionProps {
  modules: ModuleWithLessons[];
  isEnrolled: boolean;
}

export default function CurriculumSection({ modules, isEnrolled }: CurriculumSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const totalDuration = modules.reduce(
    (sum, m) => sum + m.lessons.reduce((s, l) => s + l.duration_minutes, 0), 0
  );

  // Show first 3 modules by default, "Show all" expands
  const visibleModules = showAll ? modules : modules.slice(0, 3);

  return (
    <section className="bg-surface-container-low p-6 md:p-10 rounded-2xl">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-8 gap-2">
        <h2 className="text-2xl font-semibold font-headline text-on-surface tracking-tight">Course curriculum</h2>
        <p className="text-sm font-body text-on-surface-variant flex items-center gap-2">
          <span>{modules.length} modules</span>
          <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
          <span>{totalLessons} lessons</span>
          <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
          <DurationBadge minutes={totalDuration} />
        </p>
      </div>

      <div className="space-y-4">
        {/* First module always open by default */}
        {visibleModules.map((module, idx) => (
          <ModuleItem
            key={module.id}
            module={module}
            isEnrolled={isEnrolled}
            defaultOpen={idx === 0}
          />
        ))}
      </div>

      {/* Show all / collapse toggle */}
      {modules.length > 3 && (
        <button
          onClick={() => setShowAll((s) => !s)}
          className="mt-6 w-full py-4 text-[15px] font-medium font-body text-primary hover:text-primary-container border border-outline-variant/15 rounded-xl hover:bg-surface-container-high transition-colors"
        >
          {showAll
            ? '↑ Show less'
            : `↓ Show all ${modules.length} modules (${modules.length - 3} more)`}
        </button>
      )}
    </section>
  );
}
