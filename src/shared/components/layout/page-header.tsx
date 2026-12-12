import { cn } from '@/shared/utils';

type PageHeaderProps = {
  title: string;
  description?: string;
  className?: string;
};

export function PageHeader({ title, description, className }: PageHeaderProps) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <h1 className="font-display text-ink text-4xl tracking-tight sm:text-5xl">{title}</h1>
      {description ? (
        <p className="text-ink-muted mt-4 text-base leading-7">{description}</p>
      ) : null}
    </div>
  );
}
