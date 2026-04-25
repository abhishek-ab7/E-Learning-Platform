'use client';

import Link from 'next/link';

import { formatPrice } from '@/lib/courseHelpers';

interface MobileEnrolBarProps {
  courseId: string;
  price: string;
  is_free: boolean;
  isEnrolled: boolean;
  onEnrol: () => void;
  isEnrolling: boolean;
}

export default function MobileEnrolBar({
  courseId,
  price,
  is_free,
  isEnrolled,
  onEnrol,
  isEnrolling,
}: MobileEnrolBarProps) {
  const formattedPrice = formatPrice(price, is_free);

  return (
    /*
      Sticky bottom bar — ONLY visible on mobile (lg:hidden)
      Uses fixed positioning at the bottom of the viewport
      z-30 so it stays above page content but below modals (z-100)
    */
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/80 backdrop-blur-xl border-t border-outline-variant/10 px-4 py-4 lg:hidden shadow-[0_-8px_32px_-12px_rgba(210,187,255,0.15)]">
      <div className="flex items-center gap-4 max-w-lg mx-auto">
        <div className="flex-1">
          <div className="flex flex-col">
            <span className={`text-xl font-bold font-headline ${is_free ? 'text-tertiary' : 'text-on-surface'}`}>
              {formattedPrice}
            </span>
            {!isEnrolled && (
              <span className="text-[11px] font-medium text-primary uppercase tracking-wider">Limited Time Offer</span>
            )}
          </div>
        </div>

        {isEnrolled ? (
          <Link href={`/learn/${courseId}`} className="shrink-0">
            <button className="px-6 py-3 bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-semibold rounded-xl text-sm transition-all shadow-[0_4px_16px_-4px_rgba(210,187,255,0.4)]">
              Go to Course →
            </button>
          </Link>
        ) : (
          <button
            className="px-6 py-3 bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-semibold rounded-xl text-sm transition-all shadow-[0_4px_16px_-4px_rgba(210,187,255,0.4)] disabled:opacity-70 flex items-center gap-2"
            disabled={isEnrolling}
            onClick={onEnrol}
          >
            {isEnrolling && (
              <svg className="animate-spin h-4 w-4 text-on-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            )}
            {is_free ? 'Enrol Free' : 'Enrol Now'}
          </button>
        )}
      </div>
    </div>
  );
}
