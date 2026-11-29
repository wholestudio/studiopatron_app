"use client";

import Link from "next/link";
import { useRef } from "react";

import { conversionNavigation, primaryNavigation } from "@/infra/config/navigation";
import { routes } from "@/shared/constants/routes";

const desktopParityLinks = [
  { href: routes.services, label: "Offerings" },
  { href: routes.calculator, label: "Price Calculator" },
  { href: routes.refer, label: "Refer a Friend" },
  { href: routes.career, label: "Career" },
] as const;

export function MobileNav() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function close() {
    dialogRef.current?.close();
  }

  return (
    <div className="desktop:hidden">
      <button
        type="button"
        className="rounded-s border border-line px-[var(--space-3)] py-[var(--space-2)] text-body-s text-text-primary"
        aria-haspopup="dialog"
        aria-controls="mobile-navigation"
        onClick={() => dialogRef.current?.showModal()}
      >
        Menu
      </button>
      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        className="h-[min(100%,40rem)] w-[min(24rem,calc(100%-var(--space-6)))] rounded-m border border-line bg-surface p-[var(--space-6)] text-text-primary backdrop:bg-overlay-scrim"
        aria-label="Mobile navigation"
      >
        <div className="mb-[var(--space-6)] flex items-center justify-between">
          <p className="font-display text-heading-4">Menu</p>
          <button
            type="button"
            className="text-body-s text-text-secondary hover:text-text-primary"
            onClick={close}
          >
            Close
          </button>
        </div>
        <nav>
          <ul className="flex flex-col gap-[var(--space-3)]">
            {primaryNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-[var(--space-1)] text-title text-text-primary"
                  onClick={close}
                >
                  {item.label}
                </Link>
                {item.children ? (
                  <ul className="mt-[var(--space-2)] ml-[var(--space-4)] flex flex-col gap-[var(--space-2)]">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block py-[var(--space-1)] text-body-s text-text-secondary"
                          onClick={close}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <ul className="mt-[var(--space-6)] flex flex-col gap-[var(--space-3)] border-t border-line pt-[var(--space-6)]">
            {desktopParityLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-[var(--space-1)] text-body text-text-primary"
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {conversionNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-[var(--space-1)] text-body text-text-primary"
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={routes.cart}
                className="block py-[var(--space-1)] text-body text-text-primary"
                onClick={close}
              >
                Cart
              </Link>
            </li>
            <li>
              <Link
                href={routes.login}
                className="block py-[var(--space-1)] text-body text-text-primary"
                onClick={close}
              >
                Sign in
              </Link>
            </li>
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
