import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
  circle?: boolean;
}

export function Skeleton({ className, width, height, circle }: SkeletonProps) {
  return (
    <div
      className={cn(
        'bg-gray-200 animate-pulse',
        circle ? 'rounded-full' : 'rounded',
        width || 'w-full',
        height || 'h-4',
        className
      )}
    />
  );
}

export function CourseCardSkeleton() {
  return (
    <div
      className="bg-white rounded-lg border border-gray-100 shadow-card overflow-hidden"
      aria-busy="true"
      aria-label="Loading course"
    >
      {/* Cover image — aspect-video matches next/image fill wrapper */}
      <div className="w-full aspect-video bg-gray-100 animate-pulse-slow" />

      {/* Card body — matches CourseCard's p-4 gap-2 */}
      <div className="p-4 flex flex-col gap-2">
        {/* Title: 2 lines */}
        <div className="space-y-1.5">
          <Skeleton height="h-4" />
          <Skeleton width="w-4/5" height="h-4" />
        </div>
        {/* Instructor row */}
        <div className="flex items-center gap-2">
          <Skeleton circle width="w-5" height="h-5" />
          <Skeleton width="w-28" height="h-3" />
        </div>
        {/* Stars row */}
        <Skeleton width="w-36" height="h-3.5" />
        {/* Stats row */}
        <div className="flex items-center gap-3">
          <Skeleton width="w-16" height="h-3" />
          <Skeleton width="w-20" height="h-3" />
        </div>
        {/* Price row */}
        <div className="pt-1 border-t border-gray-50">
          <Skeleton width="w-20" height="h-5" />
        </div>
      </div>
    </div>
  );
}

export default Skeleton;
