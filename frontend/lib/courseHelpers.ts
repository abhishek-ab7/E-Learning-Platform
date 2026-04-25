// Shared helpers used by multiple course detail components

import { ModuleWithLessons } from '@/types/course.types';

// Total lesson count across all modules
export function getTotalLessons(modules: ModuleWithLessons[]): number {
  return modules.reduce((sum, m) => sum + m.lessons.length, 0);
}

// Total duration across all lessons
export function getTotalDuration(modules: ModuleWithLessons[]): number {
  return modules.reduce(
    (sum, m) => sum + m.lessons.reduce((s, l) => s + l.duration_minutes, 0),
    0
  );
}

// Format price with INR currency
export function formatPrice(price: string, is_free: boolean): string {
  if (is_free || parseFloat(price) === 0) return 'Free';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(parseFloat(price));
}

// Format minutes → "X hours Y minutes" (long form for stats strip)
export function formatDurationLong(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} hour${h !== 1 ? 's' : ''}`;
  return `${h}h ${m}m`;
}

// Get relative date string — "3 months ago"
export function getRelativeDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays < 1)  return 'Today';
  if (diffDays < 7)  return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) !== 1 ? 's' : ''} ago`;
  if (diffDays < 365)return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) !== 1 ? 's' : ''} ago`;
  return `${Math.floor(diffDays / 365)} year${Math.floor(diffDays / 365) !== 1 ? 's' : ''} ago`;
}
