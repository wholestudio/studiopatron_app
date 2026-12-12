import type { ReactNode } from 'react';

type AnnouncementBarProps = {
  message?: ReactNode;
};

const inverseFocus =
  'focus-visible:outline-(length:--border-focus) focus-visible:outline-offset-2 focus-visible:outline-text-inverse';

export function AnnouncementBar({
  message = (
    <>
      Refer friends &amp; family
      <span className="text-text-inverse-secondary mx-[0.4em]" aria-hidden>
        ·
      </span>
      Earn up to <span className="text-text-inverse font-[var(--font-weight-medium)]">20%</span>
    </>
  ),
}: AnnouncementBarProps) {
  return (
    <aside
      aria-label="Announcement"
      className="bg-surface-inverse text-text-inverse relative sticky top-0 z-50 flex w-full items-center justify-center overflow-hidden"
      style={{ height: 'var(--announcement-bar-height)' }}
    >
      <p className="text-text-inverse-secondary desktop:inset-x-[var(--layout-gap-x)] desktop:text-[0.8125rem] desktop:tracking-[0.06em] pointer-events-none absolute inset-x-[var(--grid-margin-mobile)] truncate text-center font-sans text-[0.6875rem] leading-none font-[var(--font-weight-regular)] tracking-[0.08em]">
        {message}
      </p>

      <div className="desktop:right-[var(--layout-gap-x)] absolute top-1/2 right-[var(--grid-margin-mobile)] flex -translate-y-1/2 items-center">
        <button
          type="button"
          aria-label="Announcement options"
          className={`inline-flex h-4 w-4 items-center justify-center gap-[3px] ${inverseFocus}`}
        >
          <span aria-hidden className="bg-text-inverse-secondary size-[3px] rounded-full" />
          <span aria-hidden className="bg-text-inverse-secondary/55 size-[3px] rounded-full" />
          <span aria-hidden className="bg-text-inverse-secondary/35 size-[3px] rounded-full" />
        </button>
      </div>
    </aside>
  );
}
