import { cn } from "@/shared/utils/cn";

export type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  /** Optional max-width for the header stack (Figma fixed frames). */
  maxWidth?: string;
  className?: string;
  titleAs?: "h2" | "h3";
  titleId?: string;
};

/**
 * Centered marketing section header: title (Cormorant) + uppercase tracked subtitle.
 * Vertical flow with gap `--space-5` (24px).
 */
export function SectionHeader({
  title,
  subtitle,
  maxWidth,
  className,
  titleAs: TitleTag = "h2",
  titleId,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        "mx-auto flex w-full flex-col items-center gap-[var(--space-5)] text-center",
        className,
      )}
      style={maxWidth ? { maxWidth } : undefined}
    >
      <TitleTag
        id={titleId}
        className="type-section-title w-full font-[var(--font-weight-regular)] text-text-primary"
      >
        {title}
      </TitleTag>
      {subtitle ? (
        <p className="type-eyebrow w-full uppercase text-text-primary">{subtitle}</p>
      ) : null}
    </header>
  );
}
