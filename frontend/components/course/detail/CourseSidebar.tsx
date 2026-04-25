'use client';

import Image from 'next/image';
import Link from 'next/link';

import StarRating from '@/components/ui/StarRating';
import { CourseDetailResponse } from '@/types/course.types';
import { formatPrice, getTotalLessons, formatDurationLong } from '@/lib/courseHelpers';

interface CourseSidebarProps {
  course: CourseDetailResponse;
  isEnrolled: boolean;
  onEnrol: () => void;
  isEnrolling: boolean;
}

export default function CourseSidebar({
  course,
  isEnrolled,
  onEnrol,
  isEnrolling,
}: CourseSidebarProps) {
  const price = formatPrice(course.price, course.is_free);
  const totalLessons = getTotalLessons(course.modules);
  const totalDuration = course.duration_minutes;

  const includes = [
    { icon: '🎥', text: `${formatDurationLong(totalDuration)} of video content` },
    { icon: '📄', text: `${totalLessons} lessons` },
    { icon: '📱', text: 'Access on mobile and desktop' },
    { icon: '♾️', text: 'Lifetime access' },
    { icon: '🏆', text: 'Certificate of completion' },
  ];

  return (
    /*
      STICKY BEHAVIOUR:
      - Desktop: sticky top-24 (below the 64px topnav + 24px gap)
      - The sidebar column must have self-start so it doesn't stretch to full content height
      - max-h calculated to avoid overlapping footer — handled by parent layout
    */
    <aside className="w-full lg:w-80 xl:w-[400px] shrink-0 lg:sticky lg:top-28 lg:self-start z-10">
      <div className="bg-surface-variant/70 backdrop-blur-xl rounded-2xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(210,187,255,0.05)] border border-outline-variant/15">
        {/* Course thumbnail */}
        <div className="relative aspect-video bg-surface-container-highest">
          {course.cover_image ? (
            <Image
              src={course.cover_image}
              alt={course.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 400px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-surface-container">
              <svg className="w-16 h-16 text-primary/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
              </svg>
            </div>
          )}
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-surface-container-highest/60 flex items-center justify-center backdrop-blur-md border border-outline-variant/20 shadow-[0_8px_32px_-4px_rgba(210,187,255,0.1)] transition-transform hover:scale-105 cursor-pointer">
              <svg className="w-6 h-6 text-on-surface ml-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Price */}
          <div className="mb-6">
            <span className={`text-4xl font-bold font-headline tracking-tight ${course.is_free ? 'text-tertiary' : 'text-on-surface'}`}>
              {price}
            </span>
            {!course.is_free && (
              <p className="text-sm font-body text-on-surface-variant mt-2">30-day money-back guarantee</p>
            )}
          </div>

          {/* CTA Button — changes based on enrolment state */}
          {isEnrolled ? (
            <Link href={`/learn/${course.id}`} className="block">
              <button className="w-full py-4 bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-semibold rounded-xl hover:shadow-[0_8px_32px_-8px_rgba(124,58,237,0.5)] transition-all duration-300">
                Go to Course →
              </button>
            </Link>
          ) : (
            <button
              className="w-full py-4 bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-semibold rounded-xl hover:shadow-[0_8px_32px_-8px_rgba(124,58,237,0.5)] transition-all duration-300 disabled:opacity-70 flex justify-center items-center gap-2"
              disabled={isEnrolling}
              onClick={onEnrol}
            >
              {isEnrolling && (
                <svg className="animate-spin h-5 w-5 text-on-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              )}
              {course.is_free ? 'Enrol for Free' : `Enrol Now — ${price}`}
            </button>
          )}

          {/* Quick stats below button */}
          <div className="mt-5 flex items-center justify-center gap-2">
            <StarRating rating={parseFloat(course.rating)} size="sm" />
            <span className="text-sm font-body text-on-surface-variant">
              ({course.review_count.toLocaleString()} reviews)
            </span>
          </div>

          {/* Course includes */}
          <div className="mt-8 pt-6 relative">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent"></div>
            <p className="text-sm font-semibold font-headline text-on-surface mb-5 tracking-wide uppercase">This course includes</p>
            <ul className="space-y-4">
              {includes.map((item) => (
                <li key={item.text} className="flex items-start gap-3 text-[15px] font-body text-on-surface-variant">
                  <span className="shrink-0 text-primary">{item.icon}</span>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </aside>
  );
}
