import type { ReactNode } from 'react';

type FilterBarProps = {
  children?: ReactNode;
};

export function FilterBar({ children }: FilterBarProps) {
  return (
    <form
      className="border-ink/10 bg-paper-elevated flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-end"
      aria-label="Filters"
    >
      {children ?? (
        <p className="text-ink-muted text-sm">
          Filters will appear here when catalog data is available.
        </p>
      )}
    </form>
  );
}
