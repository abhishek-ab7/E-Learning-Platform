'use client';

import Image from 'next/image';

import StarRating from '@/components/ui/StarRating';
import { CourseDetailResponse } from '@/types/course.types';


const LEVEL_LABELS: Record<string, string> = {
  beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced',
};

interface CourseHeroProps {
  course: CourseDetailResponse;
}

export default function CourseHero({ course }: CourseHeroProps) {
  const rating = parseFloat(course.rating);

  return (
    <section className="bg-surface-container-lowest border-b border-surface-container-low/50 relative overflow-hidden">
      {/* Decorative gradient blur in background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -mr-40 -mt-40"></div>

      <div className="max-w-[1200px] mx-auto px-4 py-16 lg:py-20 relative z-10">
        <div className="max-w-3xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-[14px] font-body text-on-surface-variant mb-6" aria-label="Breadcrumb">
            <a href="/courses" className="hover:text-primary transition-colors">Courses</a>
            <span aria-hidden="true" className="opacity-50">›</span>
            <span>{course.category.name}</span>
            <span aria-hidden="true" className="opacity-50">›</span>
            <span className="text-on-surface truncate max-w-[200px]">{course.title}</span>
          </nav>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-on-surface leading-tight mb-4 tracking-tight">
            {course.title}
          </h1>

          {/* Description — truncated to 2 lines in hero, full in main content */}
          <p className="text-[17px] font-body text-on-surface-variant leading-relaxed mb-6 line-clamp-2">
            {course.description}
          </p>

          {/* Tags */}
          {course.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {course.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-surface-container border border-surface-container-highest/30 text-on-surface text-[13px] font-medium font-body tracking-wide">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Rating row */}
          <div className="flex flex-wrap items-center gap-y-4 gap-x-6 mb-8">
            <div className="flex items-center gap-2">
              <StarRating rating={rating} size="md" />
              <span className="text-sm font-bold text-on-surface">({course.review_count.toLocaleString()} reviews)</span>
            </div>
            
            <span className="text-[14px] font-body text-on-surface-variant flex items-center gap-2">
              <svg className="w-4 h-4 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
              </svg>
              Last updated {new Date(course.updated_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
            </span>

            <span className="text-[14px] font-body text-on-surface-variant flex items-center gap-2">
              <svg className="w-4 h-4 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
              </svg>
              {course.language}
            </span>

            <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-[0.05em] border border-primary/20">
              {LEVEL_LABELS[course.level]}
            </span>
          </div>

          {/* Instructor row */}
          <div className="flex items-center gap-3">
            {course.instructor.avatar ? (
              <Image
                src={course.instructor.avatar}
                alt={course.instructor.name}
                width={48}
                height={48}
                className="rounded-full object-cover ring-2 ring-surface-container-highest/50"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-on-surface text-base font-bold shrink-0 ring-1 ring-outline-variant/10">
                {course.instructor.name[0]}
              </div>
            )}
            <div>
              <p className="text-[13px] font-body text-on-surface-variant mb-0.5">Created by</p>
              <p className="text-[15px] font-body font-semibold text-on-surface hover:text-primary cursor-pointer transition-colors">
                {course.instructor.name}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
