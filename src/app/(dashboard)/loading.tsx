export default function DashboardLoading() {
  return (
    <div className="space-y-6 p-4 sm:space-y-8 sm:p-6 lg:p-8">
      {/* Skeleton header */}
      <div className="h-10 w-64 animate-pulse rounded-lg bg-white/5" />
      {/* Skeleton hero */}
      <div className="h-40 max-w-2xl animate-pulse rounded-2xl bg-white/5 sm:h-48" />
      {/* Skeleton cards row */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 animate-pulse rounded-2xl bg-white/5" />
        ))}
      </div>
      {/* Skeleton content grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="h-64 animate-pulse rounded-2xl bg-white/5" />
        <div className="h-64 animate-pulse rounded-2xl bg-white/5" />
      </div>
    </div>
  );
}
