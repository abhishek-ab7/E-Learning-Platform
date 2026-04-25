import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function CourseNotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="text-6xl mb-6">📚</div>
      <h1 className="text-3xl font-bold text-body-text mb-3">Course not found</h1>
      <p className="text-meta-text text-lg mb-8 max-w-md">
        This course may have been removed or is no longer available.
      </p>
      <Link href="/courses">
        <Button variant="primary" size="lg">Browse all courses</Button>
      </Link>
    </div>
  );
}
