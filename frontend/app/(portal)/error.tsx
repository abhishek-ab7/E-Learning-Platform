'use client';

export default function PortalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex h-full items-center justify-center flex-col gap-4 p-8">
      <h2 className="text-xl font-semibold text-on-surface">Something went wrong</h2>
      <p className="text-sm text-on-surface-variant">{error.message}</p>
      <button
        onClick={reset}
        className="px-4 py-2 bg-primary text-white rounded-lg text-sm"
      >
        Try again
      </button>
    </div>
  );
}
