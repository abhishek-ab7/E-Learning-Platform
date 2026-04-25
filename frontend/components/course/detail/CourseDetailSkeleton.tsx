import { Skeleton } from '@/components/ui/Skeleton';

export function CourseDetailSkeleton() {
  return (
    <div>
      {/* Hero skeleton — dark bg */}
      <div className="bg-body-text py-12">
        <div className="max-w-[1200px] mx-auto px-4 max-w-3xl space-y-4">
          <Skeleton width="w-48" height="h-3" className="bg-white/10" />
          <Skeleton height="h-9" className="bg-white/10" />
          <Skeleton width="w-4/5" height="h-9" className="bg-white/10" />
          <Skeleton width="w-2/3" height="h-4" className="bg-white/10" />
          <div className="flex gap-3">
            <Skeleton width="w-32" height="h-4" className="bg-white/10" />
            <Skeleton width="w-24" height="h-4" className="bg-white/10" />
          </div>
        </div>
      </div>
      {/* Body skeleton */}
      <div className="max-w-[1200px] mx-auto px-4 py-8">
        <div className="flex gap-8">
          <div className="flex-1 space-y-8">
            <div className="space-y-3">
              <Skeleton width="w-48" height="h-6" />
              <div className="grid grid-cols-2 gap-3">
                {[1,2,3,4,5,6].map((i) => <Skeleton key={i} height="h-4" />)}
              </div>
            </div>
            <div className="space-y-2">
              <Skeleton width="w-56" height="h-6" />
              {[1,2,3].map((i) => <Skeleton key={i} height="h-14" className="rounded-lg" />)}
            </div>
          </div>
          <div className="w-80 hidden lg:block">
            <Skeleton height="h-56" className="rounded-xl" />
            <div className="mt-4 space-y-3">
              <Skeleton height="h-10" />
              <Skeleton height="h-10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
