import { cn } from '@/shared/utils';

type EmptyStateProps = {
  title: string;
  description?: string;
  className?: string;
};

export function EmptyState({ title, description, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'border-ink/15 bg-paper-elevated rounded-lg border border-dashed px-6 py-12 text-center',
        className,
      )}
    >
      <p className="font-display text-ink text-xl">{title}</p>
      {description ? (
        <p className="text-ink-muted mx-auto mt-2 max-w-md text-sm">{description}</p>
      ) : null}
    </div>
  );
}
