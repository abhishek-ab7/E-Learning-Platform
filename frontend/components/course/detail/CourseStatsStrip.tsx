import { CourseDetailResponse } from '@/types/course.types';
import { formatDurationLong, getTotalLessons } from '@/lib/courseHelpers';

interface CourseStatsStripProps {
  course: CourseDetailResponse;
}

interface StatItem {
  icon: React.ReactNode;
  label: string;
  value: string;
}

export default function CourseStatsStrip({ course }: CourseStatsStripProps) {
  const totalLessons = getTotalLessons(course.modules);

  const stats: StatItem[] = [
    {
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
        </svg>
      ),
      label: 'Video content',
      value: formatDurationLong(course.duration_minutes),
    },
    {
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
        </svg>
      ),
      label: 'Lessons',
      value: `${totalLessons} lessons`,
    },
    {
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
        </svg>
      ),
      label: 'Last updated',
      value: new Date(course.updated_at ?? course.created_at).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
    },
    {
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
        </svg>
      ),
      label: 'Language',
      value: course.language,
    },
    {
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      ),
      label: 'Certificate',
      value: 'Included',
    },
  ];

  return (
    <div className="bg-surface-container-lowest border-b border-surface-container-low">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 py-5">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-2">
              <span className="text-primary opacity-80">{stat.icon}</span>
              <span className="text-[14px] font-body text-on-surface-variant">{stat.label}:</span>
              <span className="text-[14px] font-body font-semibold text-on-surface">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
