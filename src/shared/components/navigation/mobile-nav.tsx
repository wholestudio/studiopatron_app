'use client';

import { useEffect, useId, useState } from 'react';

import { conversionNavigation, primaryNavigation } from '@/infra/config/navigation';
import { cn } from '@/shared/utils/cn';

const desktopParityLabels = ['Offerings', 'Price Calculator', 'Refer a Friend', 'Career'] as const;

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  function toggle() {
    setOpen((current) => !current);
  }

  function close() {
    setOpen(false);
  }

  return (
    <div className="desktop:hidden">
      <button
        type="button"
        className="sp-menu-toggle relative z-50"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={toggle}
      >
        <span className="sp-menu-toggle__box" aria-hidden="true">
          <span className="sp-menu-toggle__line" />
          <span className="sp-menu-toggle__line" />
          <span className="sp-menu-toggle__line" />
        </span>
      </button>

      <div
        className={cn(
          'bg-overlay-scrim fixed inset-0 top-[var(--site-header-height)] z-30 transition-opacity duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        aria-hidden={!open}
        onClick={close}
      />

      <div
        id={panelId}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        inert={!open ? true : undefined}
        className={cn(
          'border-line bg-surface text-text-primary fixed inset-x-0 top-[var(--site-header-height)] z-30 max-h-[calc(100dvh-var(--site-header-height))] overflow-y-auto border-b p-[var(--space-6)] shadow-[var(--shadow-overlay)] transition-[transform,opacity] duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none',
          open ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0',
        )}
      >
        <nav>
          <ul className="flex flex-col gap-[var(--space-3)]">
            {primaryNavigation.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  className="text-title text-text-primary block w-full py-[var(--space-1)] text-left"
                  onClick={close}
                >
                  {item.label}
                </button>
                {item.children ? (
                  <ul className="mt-[var(--space-2)] ml-[var(--space-4)] flex flex-col gap-[var(--space-2)]">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <button
                          type="button"
                          className="text-body-s text-text-secondary block w-full py-[var(--space-1)] text-left"
                          onClick={close}
                        >
                          {child.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <ul className="border-line mt-[var(--space-6)] flex flex-col gap-[var(--space-3)] border-t pt-[var(--space-6)]">
            {desktopParityLabels.map((label) => (
              <li key={label}>
                <button
                  type="button"
                  className="text-body text-text-primary block w-full py-[var(--space-1)] text-left"
                  onClick={close}
                >
                  {label}
                </button>
              </li>
            ))}
            {conversionNavigation.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  className="text-body text-text-primary block w-full py-[var(--space-1)] text-left"
                  onClick={close}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="text-body text-text-primary block w-full py-[var(--space-1)] text-left"
                onClick={close}
              >
                Cart
              </button>
            </li>
            <li>
              <button
                type="button"
                className="text-body text-text-primary block w-full py-[var(--space-1)] text-left"
                onClick={close}
              >
                Sign in
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
