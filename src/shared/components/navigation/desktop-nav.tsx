'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';

import {
  CitiesTrigger,
  DesignInspirationTrigger,
  MoreTrigger,
} from '@/shared/components/navigation/design-inspiration-menu';
import { routes } from '@/shared/constants/routes';

type NavId = 'design' | 'cities' | 'projects' | 'more' | 'how' | 'offerings' | 'calculator';

const itemClass =
  'box-border inline-flex items-center justify-center gap-[var(--header-nav-design-gap)] whitespace-nowrap rounded-[var(--header-nav-design-radius)] p-[var(--header-nav-item-padding)] font-[family-name:var(--font-figtree)] text-[length:var(--type-nav-size)] font-normal leading-none tracking-normal text-text-primary transition-colors duration-150 ease-out';

function NavItem({ id, children }: { id: NavId; children: ReactNode }) {
  return (
    <li className="shrink-0" data-nav-id={id}>
      {children}
    </li>
  );
}

export function DesktopNav() {
  const [selected, setSelected] = useState<NavId | null>(null);

  const classFor = (id: NavId) => (selected === id ? `${itemClass} bg-surface-sunken` : itemClass);

  return (
    <nav aria-label="Primary">
      <ul
        className="m-0 flex list-none items-center gap-[var(--header-nav-gap)] p-0"
        onClick={(event) => {
          const target = (event.target as HTMLElement).closest<HTMLElement>('[data-nav-id]');
          const id = target?.dataset.navId as NavId | undefined;
          if (id) setSelected(id);
        }}
      >
        <NavItem id="design">
          <DesignInspirationTrigger className={classFor('design')} />
        </NavItem>
        <NavItem id="cities">
          <CitiesTrigger className={classFor('cities')} />
        </NavItem>
        <NavItem id="projects">
          <Link href={routes.projects} className={classFor('projects')}>
            Projects
          </Link>
        </NavItem>
        <NavItem id="how">
          <Link href={routes.howItWorks} className={classFor('how')}>
            How it Works
          </Link>
        </NavItem>
        <NavItem id="offerings">
          <Link href={routes.offerings} className={classFor('offerings')}>
            Offerings
          </Link>
        </NavItem>
        <NavItem id="calculator">
          <Link href={routes.calculator} className={classFor('calculator')}>
            Price Calculator
          </Link>
        </NavItem>
        <NavItem id="more">
          <MoreTrigger className={classFor('more')} />
        </NavItem>
      </ul>
    </nav>
  );
}
