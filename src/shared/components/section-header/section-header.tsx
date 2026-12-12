import { cn } from '@/shared/utils/cn';

export type SectionHeaderProps = {
  title: string;
  subtitle?: string;

  subtitleVariant?: 'eyebrow' | 'body';

  maxWidth?: string;
  className?: string;
  titleAs?: 'h2' | 'h3';
  titleId?: string;

  contentGap?: boolean;
};

export function SectionHeader({
  title,
  subtitle,
  subtitleVariant = 'eyebrow',
  maxWidth,
  className,
  titleAs: TitleTag = 'h2',
  titleId,
  contentGap = true,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        'sp-section-header mx-auto flex w-full flex-col items-center text-center',
        contentGap && 'mb-[var(--section-header-to-content)]',
        className,
      )}
      style={{
        gap: 'var(--section-header-stack-gap)',
        ...(maxWidth ? { maxWidth } : null),
      }}
    >
      <TitleTag
        id={titleId}
        className="type-section-title text-text-primary w-full font-[var(--font-weight-regular)]"
      >
        {title}
      </TitleTag>
      {subtitle ? (
        <p
          className={cn(
            'w-full',
            subtitleVariant === 'body' ? 'type-body' : 'type-eyebrow uppercase',
          )}
          style={{ color: 'var(--Colors-text-secondary, #7a756f)' }}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
