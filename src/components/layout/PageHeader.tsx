"use client";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  rightContent?: React.ReactNode;
  /** Optional slot for page-specific top content (e.g. month selector on budgeting) */
  topContent?: React.ReactNode;
}

export function PageHeader({
  title,
  subtitle,
  rightContent,
  topContent,
}: PageHeaderProps) {
  return (
    <header className="sticky top-16 z-20 flex flex-col gap-3 border-b border-[var(--card-border)] py-3 glass sm:py-4 lg:top-0">
      <div className="flex flex-1 flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {topContent && <div className="shrink-0">{topContent}</div>}
          <div className="flex flex-col gap-0.5">
            <h1 className="text-lg font-bold text-white sm:text-xl">{title}</h1>
            {subtitle && (
              <p className="text-xs text-[var(--muted)] sm:text-sm">{subtitle}</p>
            )}
          </div>
        </div>
        {rightContent && <div className="shrink-0">{rightContent}</div>}
      </div>
    </header>
  );
}
