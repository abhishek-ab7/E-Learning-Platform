'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEnrolledCourses } from '@/hooks/useEnrolments';
import { useAuth } from '@/hooks/useAuth';

export default function StudentDashboard() {
  const router = useRouter();
  const { user } = useAuth();
  const { data: enrolments, isLoading } = useEnrolledCourses();

  const handleCourseClick = (courseId: string) => {
    router.push(`/courses/${courseId}`);
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  // Find the course with the highest progress or most recently enrolled to show as "Continue Learning"
  const continueLearning = enrolments?.[0]; // Simplification for now

  return (
    <div className="flex-1 pt-8 px-8 pb-12 w-full max-w-7xl mx-auto space-y-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0">
        <div>
          <h2 className="text-4xl font-['Sora'] font-bold text-white mb-2">
            Good morning, {user?.name.split(' ')[0] || 'Student'} 👋
          </h2>
          <p className="text-on-surface-variant font-body text-lg">
            Welcome back to your learning hub. Ready to continue?
          </p>
        </div>
        <div className="flex space-x-3">
          <div className="bg-surface-container-low px-4 py-3 rounded-xl flex items-center space-x-3 border border-outline-variant/15">
            <div className="w-8 h-8 rounded-full bg-primary-container/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-sm">
                local_fire_department
              </span>
            </div>
            <div>
              <p className="text-xs text-on-surface-variant font-label uppercase tracking-wider">
                Current Streak
              </p>
              <p className="text-white font-['Sora'] font-semibold">5 Days</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Grid Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (Wider) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Continue Learning Card (Hero Card) */}
          {continueLearning && (
            <section>
              <h3 className="text-xl font-['Sora'] font-semibold text-white mb-4">
                Continue Learning
              </h3>
              <div 
                className="bg-surface-container-low rounded-2xl overflow-hidden relative group border border-outline-variant/15 hover:border-outline-variant/30 transition-colors cursor-pointer"
                onClick={() => handleCourseClick(continueLearning.course.id)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-container/5 to-transparent pointer-events-none"></div>
                <div className="p-8 flex flex-col md:flex-row gap-8 items-center relative z-10">
                  {/* Thumbnail */}
                  <div className="w-full md:w-1/3 aspect-video md:aspect-square lg:aspect-video rounded-xl overflow-hidden relative shadow-[0_16px_32px_-12px_rgba(0,0,0,0.5)]">
                    <Image
                      src={continueLearning.course.cover_image || 'https://via.placeholder.com/400x225'}
                      alt={continueLearning.course.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                      <div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center text-white shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                          play_arrow
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* Content */}
                  <div className="flex-1 w-full space-y-4">
                    <div className="flex items-center space-x-2">
                      <span className="px-3 py-1 bg-surface-container-high rounded-full text-xs text-on-surface-variant font-label tracking-wide border border-outline-variant/20">
                        {continueLearning.course.category.name}
                      </span>
                      <span className="px-3 py-1 bg-primary-container/20 rounded-full text-xs text-primary font-label tracking-wide">
                        In Progress
                      </span>
                    </div>
                    <div>
                      <h4 className="text-2xl font-['Sora'] font-bold text-white mb-1">
                        {continueLearning.course.title}
                      </h4>
                      <p className="text-on-surface-variant text-sm line-clamp-2">
                        {continueLearning.course.description}
                      </p>
                    </div>
                    {/* Progress */}
                    <div className="pt-4">
                      <div className="flex justify-between text-sm mb-2 font-label">
                        <span className="text-on-surface">{continueLearning.progress_percent}% Completed</span>
                        <span className="text-on-surface-variant">
                          Keep going!
                        </span>
                      </div>
                      <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full relative"
                          style={{ width: `${continueLearning.progress_percent}%` }}
                        >
                          <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/20 blur-sm"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Enrolled Courses Grid */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-['Sora'] font-semibold text-white">
                Enrolled Courses
              </h3>
              <button 
                className="text-primary hover:text-white text-sm font-label transition-colors"
                onClick={() => router.push('/my-courses')}
              >
                View all
              </button>
            </div>
            {enrolments && enrolments.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {enrolments.slice(0, 4).map((enrolment) => (
                  <button 
                    key={enrolment.id}
                    onClick={() => handleCourseClick(enrolment.course.id)}
                    className="bg-surface-container-low rounded-xl border border-outline-variant/15 hover:border-outline-variant/30 transition-all hover:-translate-y-1 hover:shadow-[0_16px_32px_-16px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col group cursor-pointer text-left w-full"
                    aria-label={`Continue learning ${enrolment.course.title}`}
                  >
                    <div className="h-32 relative overflow-hidden">
                      <Image
                        src={enrolment.course.cover_image || 'https://via.placeholder.com/400x225'}
                        alt={enrolment.course.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h4 className="font-['Sora'] font-semibold text-white text-lg mb-1 line-clamp-1">
                        {enrolment.course.title}
                      </h4>
                      <p className="text-sm text-on-surface-variant mb-4 line-clamp-2 font-body">
                        {enrolment.course.description}
                      </p>
                      <div className="mt-auto space-y-3">
                        <div className="flex items-center justify-between text-xs font-label">
                          <span className="text-on-surface-variant">
                            Progress
                          </span>
                          <span className="text-primary font-medium">{enrolment.progress_percent}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary" 
                            style={{ width: `${enrolment.progress_percent}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="bg-surface-container-low rounded-2xl p-12 border border-outline-variant/10 text-center flex flex-col items-center">
                 <span className="material-symbols-outlined text-[48px] text-on-surface-variant/20 mb-4">school</span>
                 <p className="text-on-surface font-medium mb-2">No courses enrolled yet</p>
                 <button 
                  onClick={() => router.push('/courses')}
                  className="mt-4 px-6 py-2 bg-primary text-on-primary rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                 >
                  Explore Courses
                 </button>
              </div>
            )}
          </section>
        </div>

        {/* Right Column (Narrower) */}
        <div className="lg:col-span-4 space-y-8">
          {/* Quick Stats (Glassmorphism Cards) */}
          <section>
            <h3 className="text-xl font-['Sora'] font-semibold text-white mb-4">
              Quick Stats
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-variant/30 backdrop-blur-xl border border-outline-variant/20 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:bg-surface-variant/50 transition-colors">
                <span className="material-symbols-outlined text-secondary-fixed-dim mb-2 text-3xl">school</span>
                <span className="text-3xl font-['Sora'] font-bold text-white mb-1">{enrolments?.length || 0}</span>
                <span className="text-xs text-on-surface-variant uppercase tracking-widest font-label">Enrolled</span>
              </div>
              <div className="bg-surface-variant/30 backdrop-blur-xl border border-outline-variant/20 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:bg-surface-variant/50 transition-colors">
                <span className="material-symbols-outlined text-primary mb-2 text-3xl">task_alt</span>
                <span className="text-3xl font-['Sora'] font-bold text-white mb-1">0</span>
                <span className="text-xs text-on-surface-variant uppercase tracking-widest font-label">Completed</span>
              </div>
            </div>
          </section>

          {/* Browse Recommendations */}
          <section>
             <h3 className="text-xl font-['Sora'] font-semibold text-white mb-4">Recommendations</h3>
             <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-outline-variant/15 rounded-2xl p-6">
                <p className="text-on-surface-variant text-sm mb-4 leading-relaxed font-body">
                  Based on your interest in Data Science, we think you&apos;ll love our new course on Data Ethics.
                </p>
                <button 
                  onClick={() => router.push('/courses')}
                  className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-semibold text-white transition-all"
                >
                  Browse More
                </button>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}
