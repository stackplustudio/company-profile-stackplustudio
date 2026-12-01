import { cn } from "@/lib/utils";

export function CometOutline({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("comet-outline shrink-0 text-accent", className)}
    >
      <circle cx="20" cy="20" r="16" stroke="currentColor" strokeOpacity=".2" strokeWidth="2" />
      <g className="comet-outline__orbit">
        <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="34 67" />
        <circle cx="20" cy="20" r="16" stroke="currentColor" strokeOpacity=".45" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="16 85" strokeDashoffset="-34" />
      </g>
    </svg>
  );
}

export function LoadingSpinner({ size = 16, className }: { size?: number; className?: string }) {
  return <CometOutline size={size} className={className} />;
}

export function PageLoadingSkeleton({
  title,
  cards = 6,
  columns = 3,
  withHeader = true,
  className,
}: {
  title: string;
  cards?: number;
  columns?: 2 | 3 | 4;
  withHeader?: boolean;
  className?: string;
}) {
  const gridCols =
    columns === 4
      ? "md:grid-cols-2 xl:grid-cols-4"
      : columns === 2
        ? "md:grid-cols-2"
        : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <div role="status" aria-live="polite" aria-busy="true" className={cn("mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", className)}>
      <div className="mb-8 flex items-center justify-center gap-2 text-sm font-medium text-gray-600">
        <LoadingSpinner size={16} className="text-accent" />
        <span>{title}</span>
      </div>
      {withHeader && <div className="mx-auto mb-12 h-24 max-w-xl animate-pulse rounded-2xl bg-line" />}
      <div className={cn("grid grid-cols-1 gap-6", gridCols)}>
        {Array.from({ length: cards }).map((_, i) => (
          <div key={i} className="h-80 animate-pulse rounded-2xl border border-line bg-surface p-6">
            <div className="mb-4 h-6 w-24 rounded-full bg-line" />
            <div className="mb-3 h-7 w-2/3 rounded-lg bg-line" />
            <div className="mb-6 h-4 w-full rounded-lg bg-surface-alt" />
            <div className="space-y-3">
              <div className="h-4 w-5/6 rounded bg-surface-alt" />
              <div className="h-4 w-4/6 rounded bg-surface-alt" />
              <div className="h-4 w-3/6 rounded bg-surface-alt" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
