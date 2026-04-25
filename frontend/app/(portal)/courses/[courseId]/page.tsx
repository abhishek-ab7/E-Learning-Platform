'use client';

import { notFound, useParams } from 'next/navigation';
import { useState } from 'react';
import { useCourseDetail } from '@/hooks/useCourseDetail';
import { useAuth } from '@/hooks/useAuth';
import CourseHero from '@/components/course/detail/CourseHero';
import CourseStatsStrip from '@/components/course/detail/CourseStatsStrip';
import WhatYoullLearn from '@/components/course/detail/WhatYoullLearn';
import CurriculumSection from '@/components/course/detail/CurriculumSection';
import InstructorCard from '@/components/course/detail/InstructorCard';
import ReviewsSection from '@/components/course/detail/ReviewsSection';
import CourseSidebar from '@/components/course/detail/CourseSidebar';
import MobileEnrolBar from '@/components/course/detail/MobileEnrolBar';
import { CourseDetailSkeleton } from '@/components/course/detail/CourseDetailSkeleton';



export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params?.courseId as string;
  const { data: course, isLoading, error } = useCourseDetail(courseId);
  const { isAuthenticated } = useAuth();
  const [isEnrolling, setIsEnrolling] = useState(false);

  // 404 handling — notFound() triggers Next.js not-found.tsx
  // Only trigger if we actually have a courseId and the query has finished
  if (courseId && !isLoading && (error || !course)) {
    console.error('CourseDetailPage: Error or missing course:', { error, course });
    const is404 = (error as any)?.response?.status === 404 || (!error && !course);
    if (is404) {
      notFound();
    }
  }

  // Loading state
  if (isLoading || !course) {
    return <CourseDetailSkeleton />;
  }

  // Enrol stub — payment integration comes in a later day
  async function handleEnrol() {
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }
    setIsEnrolling(true);
    // TODO: Razorpay payment integration (Day 9)
    // For now: show "Coming soon" state
    alert('Payment integration coming soon! For now, this is a stub enrolment.');
    setIsEnrolling(false);
  }

  return (
    <>
      {/* Hero — dark background, full width */}
      <CourseHero course={course} />

      {/* Stats strip */}
      <CourseStatsStrip course={course} />

      {/* Main content — 2-column layout on desktop */}
      {/* Add pb-20 on mobile for the sticky bottom bar clearance */}
      <div className="max-w-[1200px] mx-auto px-4 py-12 pb-32 lg:pb-16 relative">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

          {/* Left column — main content */}
          <div className="flex-[3] min-w-0 space-y-16">
            <WhatYoullLearn description={course.description} />
            <CurriculumSection modules={course.modules} isEnrolled={course.is_enrolled} />
            <InstructorCard instructor={course.instructor} />
            <ReviewsSection
              courseId={course.id}
              averageRating={course.rating}
              reviewCount={course.review_count}
            />
          </div>

          {/* Right column — sticky sidebar (desktop only) */}
          <div className="flex-[2] shrink-0">
            <CourseSidebar
              course={course}
              isEnrolled={course.is_enrolled}
              onEnrol={handleEnrol}
              isEnrolling={isEnrolling}
            />
          </div>
        </div>
      </div>

      {/* Mobile sticky bottom enrol bar */}
      <MobileEnrolBar
        courseId={course.id}
        price={course.price}
        is_free={course.is_free}
        isEnrolled={course.is_enrolled}
        onEnrol={handleEnrol}
        isEnrolling={isEnrolling}
      />
    </>
  );
}
