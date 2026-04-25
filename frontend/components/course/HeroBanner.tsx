'use client';

interface HeroBannerProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  totalCourses?: number;
  totalStudents?: number;
}

export default function HeroBanner({
  searchValue,
  onSearchChange,
  totalCourses,
  totalStudents,
}: HeroBannerProps) {
  return (
    <section className="relative bg-gradient-to-br from-background via-primary-container/20 to-background overflow-hidden">
      {/* Background decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" aria-hidden="true"/>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl pointer-events-none" aria-hidden="true"/>

      <div className="relative max-w-4xl mx-auto px-4 py-16 text-center">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 bg-primary-container/30 text-primary text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true"/>
          Online Learning Platform
        </div>

        {/* Headline */}
        <h1 className="text-5xl font-bold text-on-surface leading-tight mb-4">
          Master new skills,{' '}
          <span className="text-primary relative">
            faster
            {/* Underline accent */}
            <svg className="absolute -bottom-1 left-0 w-full" height="6" viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 5 Q50 0 100 5" stroke="#7C3AED" strokeWidth="2" fill="none" opacity="0.4"/>
            </svg>
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="text-lg text-on-surface-variant mb-8 max-w-xl mx-auto leading-relaxed">
          Learn from world-class instructors with hands-on courses, live sessions, and real projects. Join thousands of learners today.
        </p>

        {/* Search bar — CENTRE of hero */}
        <div className="relative max-w-xl mx-auto mb-8">
          <div className="relative flex items-center bg-surface-container rounded-xl shadow-lg border border-outline-variant overflow-hidden">
            <div className="pl-4 text-on-surface-variant shrink-0" aria-hidden="true">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </div>
            <input
              id="course-search-hero"
              type="search"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search for courses, skills, or instructors..."
              className="flex-1 px-3 py-4 text-on-surface placeholder:text-on-surface-variant bg-transparent focus:outline-none text-sm"
              aria-label="Search courses"
            />
            {searchValue && (
              <button
                onClick={() => onSearchChange('')}
                className="pr-3 text-on-surface-variant hover:text-on-surface"
                aria-label="Clear search"
              >
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M2 2l12 12M14 2L2 14"/>
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Stats row */}
        <div className="flex items-center justify-center gap-8 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" aria-hidden="true"/>
            <span className="font-bold text-on-surface">
              {totalCourses ? totalCourses.toLocaleString() + '+' : '500+'}
            </span>
            <span className="text-on-surface-variant">Courses</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true"/>
            <span className="font-bold text-on-surface">
              {totalStudents ? totalStudents.toLocaleString() + '+' : '50,000+'}
            </span>
            <span className="text-on-surface-variant">Students</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-yellow-500" aria-hidden="true"/>
            <span className="font-bold text-on-surface">4.7★</span>
            <span className="text-on-surface-variant">Avg. Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}
