import { Suspense } from 'react';
import VerifyOTPClient from './VerifyOTPClient';

export const dynamic = 'force-dynamic';

export default function VerifyOTPPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-brand-background flex items-center justify-center text-primary">Loading...</div>}>
      <VerifyOTPClient />
    </Suspense>
  );
}
