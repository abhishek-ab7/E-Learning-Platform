import Image from 'next/image';
import Link from 'next/link';
import { CourseListItem } from '@/types/course.types';
import StarRating from '@/components/ui/StarRating';
import DurationBadge from '@/components/ui/DurationBadge';

import { cn } from '@/lib/utils';

const FALLBACK_COVER = '/images/course-fallback.jpg'; // add a simple grey placeholder to public/images/

// Price formatting helper
function formatPrice(price: string, is_free: boolean): string {
  if (is_free || parseFloat(price) === 0) return 'Free';
  const num = parseFloat(price);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

// Level → readable label
const LEVEL_LABELS: Record<string, string> = {
  beginner:     'Beginner',
  intermediate: 'Intermediate',
  advanced:     'Advanced',
};

interface CourseCardProps {
  course: CourseListItem;
  className?: string;
}

export default function CourseCard({ course, className }: CourseCardProps) {
  const price = formatPrice(course.price, course.is_free);
  const rating = parseFloat(course.rating);

  return (
    <Link
      href={`/courses/${course.id}`}
      className={cn(
        'group block bg-surface-container rounded-lg border border-outline-variant shadow-md',
        'hover:shadow-lg hover:-translate-y-0.5',
        'transition-all duration-200 overflow-hidden',
        className
      )}
      aria-label={`${course.title} by ${course.instructor.name}`}
    >
      {/* Cover Image — MUST use next/image, never <img> */}
      <div className="relative w-full aspect-video overflow-hidden bg-surface-container-high">
        <Image
          src={course.cover_image ?? FALLBACK_COVER}
          alt={`${course.title} cover`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            // Fallback on broken Cloudinary URL
            (e.target as HTMLImageElement).src = FALLBACK_COVER;
          }}
        />
        {/* Category badge overlaid on image */}
        <div className="absolute top-2 left-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-black/60 text-white backdrop-blur-sm">
            {course.category.name}
          </span>
        </div>
        {/* Free badge */}
        {course.is_free && (
          <div className="absolute top-2 right-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-green-500 text-white">
              FREE
            </span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-4 flex flex-col gap-2">
        {/* Title — 2 lines max */}
        <h3 className="text-md font-semibold text-on-surface line-clamp-2 leading-snug group-hover:text-primary transition-colors">
          {course.title}
        </h3>

        {/* Instructor */}
        <div className="flex items-center gap-2">
          {course.instructor.avatar ? (
            <Image
              src={course.instructor.avatar}
              alt={course.instructor.name}
              width={20}
              height={20}
              className="rounded-full object-cover"
            />
          ) : (
            <div className="w-5 h-5 rounded-full bg-primary-container/30 flex items-center justify-center text-primary text-[10px] font-bold shrink-0">
              {course.instructor.name[0]}
            </div>
          )}
          <span className="text-sm text-on-surface-variant truncate">{course.instructor.name}</span>
        </div>

        {/* Rating stars */}
        <StarRating rating={rating} reviewCount={course.enrolment_count} size="sm" />

        {/* Stats row: duration + level */}
        <div className="flex items-center gap-3">
          <DurationBadge minutes={course.duration_minutes} />
          <span className="text-xs text-on-surface-variant capitalize">
            {LEVEL_LABELS[course.level] ?? course.level}
          </span>
        </div>

        {/* Price row */}
        <div className="pt-1 border-t border-outline-variant">
          <span className={cn(
            'text-lg font-bold',
            course.is_free ? 'text-green-400' : 'text-on-surface'
          )}>
            {price}
          </span>
        </div>
      </div>
    </Link>
  );
}
