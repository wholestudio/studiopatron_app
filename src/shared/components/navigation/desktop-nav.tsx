'use client';

import { useState, type ReactNode } from 'react';

import {
  CitiesTrigger,
  DesignInspirationTrigger,
  MoreTrigger,
} from '@/shared/components/navigation/design-inspiration-menu';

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
          <button type="button" className={classFor('projects')}>
            Projects
          </button>
        </NavItem>
        <NavItem id="how">
          <button type="button" className={classFor('how')}>
            How it Works
          </button>
        </NavItem>
        <NavItem id="offerings">
          <button type="button" className={classFor('offerings')}>
            Offerings
          </button>
        </NavItem>
        <NavItem id="calculator">
          <button type="button" className={classFor('calculator')}>
            Price Calculator
          </button>
        </NavItem>
        <NavItem id="more">
          <MoreTrigger className={classFor('more')} />
        </NavItem>
      </ul>
    </nav>
  );
}
