'use client';

import Link from 'next/link';
import { useEffect, useId, useState } from 'react';

import { routes } from '@/shared/constants/routes';
import { cn } from '@/shared/utils/cn';

const mobileLinks = [
  { label: 'Design Inspiration', href: routes.designIdeas },
  { label: 'Modular Kitchen', href: routes.modularKitchen },
  { label: 'Wardrobe', href: routes.wardrobe },
  { label: 'Living Room', href: routes.livingRoom },
  { label: 'Master Bedroom', href: routes.masterBedroom },
  { label: 'Kids Bedroom', href: routes.kidsBedroom },
  { label: 'Crockery Units', href: routes.crockeryUnits },
  { label: 'Hyderabad', href: routes.hyderabad },
  { label: 'Vizag', href: routes.vizag },
  { label: 'Projects', href: routes.projects },
  { label: 'How it Works', href: routes.howItWorks },
  { label: 'Offerings', href: routes.offerings },
  { label: 'Price Calculator', href: routes.calculator },
  { label: 'Refer a Friend', href: routes.refer },
  { label: 'Career', href: routes.career },
  { label: 'About Us', href: routes.about },
  { label: 'Contact Us', href: routes.contact },
] as const;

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
            {mobileLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-body text-text-primary block w-full py-[var(--space-1)] text-left"
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
