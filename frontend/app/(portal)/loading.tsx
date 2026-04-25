export default function PortalLoading() {
  return (
    <div className="flex-1 p-8 animate-pulse space-y-8">
      {/* Page header skeleton */}
      <div className="space-y-3">
        <div className="h-8 w-64 rounded-lg bg-surface-container-high" />
        <div className="h-4 w-96 rounded bg-surface-container-high" />
      </div>

      {/* Content grid skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="h-64 rounded-2xl bg-surface-container-low border border-outline-variant/10" />
          <div className="grid grid-cols-2 gap-6">
            <div className="h-48 rounded-xl bg-surface-container-low border border-outline-variant/10" />
            <div className="h-48 rounded-xl bg-surface-container-low border border-outline-variant/10" />
          </div>
        </div>
        <div className="lg:col-span-4 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-28 rounded-2xl bg-surface-variant/20 border border-outline-variant/10" />
            ))}
          </div>
          <div className="h-48 rounded-xl bg-surface-container-low border border-outline-variant/10" />
        </div>
      </div>
    </div>
  );
}
