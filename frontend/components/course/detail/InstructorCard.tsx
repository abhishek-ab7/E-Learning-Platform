import Image from 'next/image';
import StarRating from '@/components/ui/StarRating';
import { InstructorProfile } from '@/types/course.types';

interface InstructorCardProps {
  instructor: InstructorProfile;
}

export default function InstructorCard({ instructor }: InstructorCardProps) {
  const avgRating = parseFloat(instructor.average_rating);

  return (
    <section>
      <h2 className="text-2xl font-semibold font-headline text-on-surface mb-6 tracking-tight">Your instructor</h2>
      <div className="flex flex-col sm:flex-row items-start gap-6 p-6 md:p-8 bg-surface-container-low rounded-2xl relative overflow-hidden">
        {/* Soft background glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] rounded-full pointer-events-none"></div>

        {/* Avatar */}
        <div className="shrink-0 relative z-10">
          {instructor.avatar ? (
            <Image
              src={instructor.avatar}
              alt={instructor.name}
              width={96}
              height={96}
              className="rounded-full object-cover ring-2 ring-surface-container-highest/50"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface text-3xl font-bold ring-1 ring-outline-variant/10">
              {instructor.name[0]}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0 relative z-10 mt-2 sm:mt-0">
          <h3 className="text-xl font-semibold font-headline text-on-surface mb-1 tracking-tight">{instructor.name}</h3>

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <StarRating rating={avgRating} size="sm" />
            <span className="text-[14px] font-body text-on-surface-variant">
              <span className="font-semibold text-on-surface">
                {instructor.total_students.toLocaleString()}
              </span>{' '}students
            </span>
            <span className="text-[14px] font-body text-on-surface-variant">
              <span className="font-semibold text-on-surface">
                {instructor.total_courses}
              </span>{' '}course{instructor.total_courses !== 1 ? 's' : ''}
            </span>
          </div>

          {/* Bio */}
          {instructor.bio && (
            <p className="text-[15px] text-on-surface-variant font-body leading-relaxed">
              {instructor.bio}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
