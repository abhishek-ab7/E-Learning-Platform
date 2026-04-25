'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useInstructorStats, useInstructorCourses } from '@/hooks/useInstructor';
import { useAuth } from '@/hooks/useAuth';

export default function InstructorDashboard() {
  const router = useRouter();
  const { user } = useAuth();
  const { data: stats, isLoading: statsLoading } = useInstructorStats();
  const { data: courses, isLoading: coursesLoading } = useInstructorCourses();

  const handleCourseClick = (courseId: string) => {
    router.push(`/instructor/courses/${courseId}`);
  };

  if (statsLoading || coursesLoading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-[1600px] w-full mx-auto space-y-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant/30 mb-4">
            <div className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse"></div>
            <span className="text-xs font-medium text-on-surface-variant font-label tracking-wide uppercase">
              Live Updates Active
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-['Plus_Jakarta_Sans'] font-bold text-on-surface tracking-[-0.02em] leading-tight">
            Welcome back,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
              {user?.name || 'Instructor'}
            </span>
          </h2>
        </div>
        <button 
          onClick={() => router.push('/instructor/courses/new')}
          className="bg-primary text-on-primary px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-[0_8px_32px_-8px_rgba(124,58,237,0.4)] hover:shadow-[0_12px_48px_-8px_rgba(124,58,237,0.6)] transition-all hover:-translate-y-0.5"
        >
          <span className="material-symbols-outlined">add</span>
          Create New Course
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
          <p className="text-sm font-label text-on-surface-variant mb-2">Total Students</p>
          <h3 className="text-3xl font-['Plus_Jakarta_Sans'] font-bold text-on-surface mb-2">{stats?.total_students.toLocaleString() || 0}</h3>
          <div className="text-xs text-emerald-400 font-medium">↑ 14% this month</div>
        </div>
        <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
          <p className="text-sm font-label text-on-surface-variant mb-2">Total Revenue</p>
          <h3 className="text-3xl font-['Plus_Jakarta_Sans'] font-bold text-on-surface mb-2">₹{(stats?.total_revenue || 0).toLocaleString()}</h3>
          <div className="text-xs text-emerald-400 font-medium">↑ 8% this month</div>
        </div>
        <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
          <p className="text-sm font-label text-on-surface-variant mb-2">Average Rating</p>
          <h3 className="text-3xl font-['Plus_Jakarta_Sans'] font-bold text-on-surface mb-2">{stats?.average_rating.toFixed(1) || '0.0'}<span className="text-lg text-on-surface-variant">/5.0</span></h3>
          <div className="text-xs text-on-surface-variant/60 font-medium">Steady performance</div>
        </div>
        <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
          <p className="text-sm font-label text-on-surface-variant mb-2">Active Courses</p>
          <h3 className="text-3xl font-['Plus_Jakarta_Sans'] font-bold text-on-surface mb-2">{stats?.active_courses || 0}</h3>
          <div className="text-xs text-emerald-400 font-medium">+2 new this month</div>
        </div>
      </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <h3 className="text-xl font-['Plus_Jakarta_Sans'] font-semibold text-on-surface">Your Courses</h3>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/40 text-[20px]">search</span>
              <input 
                id="instructor-course-search"
                type="text" 
                placeholder="Search your courses..." 
                className="w-full bg-surface-container-low border border-outline-variant/15 rounded-xl pl-10 pr-4 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              />
            </div>
            <button 
              onClick={() => router.push('/instructor/courses')}
              className="text-sm font-medium text-primary hover:underline whitespace-nowrap"
            >
              View All
            </button>
          </div>
        </div>

        {courses && courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0, 6).map((course) => (
              <div 
                key={course.id}
                onClick={() => handleCourseClick(course.id)}
                className="bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/10 group cursor-pointer hover:border-primary/30 transition-all"
              >
                <div className="h-40 relative">
                   <Image 
                    src={course.cover_image || 'https://via.placeholder.com/400x225'} 
                    alt={course.title}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                   />
                   <div className="absolute top-4 right-4 bg-surface-container-low/80 backdrop-blur-md px-2 py-1 rounded text-xs font-bold text-on-surface flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px] text-yellow-400 fill-current">star</span>
                      {parseFloat(course.rating).toFixed(1)}
                   </div>
                </div>
                <div className="p-5">
                  <span className="text-[10px] uppercase font-bold text-primary bg-primary/10 px-2 py-1 rounded mb-3 inline-block">
                    {course.category.name}
                  </span>
                  <h4 className="text-lg font-semibold text-on-surface line-clamp-1 mb-4">{course.title}</h4>
                  <div className="flex justify-between items-center text-xs text-on-surface-variant font-medium pt-4 border-t border-outline-variant/10">
                    <span>{course.enrolment_count} Students</span>
                    <span className="font-bold text-on-surface">₹{parseInt(course.price).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-surface-container-low rounded-2xl p-12 text-center border border-dashed border-outline-variant/30">
             <p className="text-on-surface-variant mb-6">You haven&apos;t created any courses yet.</p>
             <button 
               onClick={() => router.push('/instructor/courses/new')}
               className="px-6 py-2 bg-primary text-on-primary rounded-lg font-bold"
             >
               Create First Course
             </button>
          </div>
        )}
    </div>
  );
}
