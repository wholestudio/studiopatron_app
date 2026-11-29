import Link from "next/link";
import type { ReactNode } from "react";

import {
  CitiesTrigger,
  DesignInspirationTrigger,
  MoreTrigger,
} from "@/shared/components/navigation/design-inspiration-menu";
import { routes } from "@/shared/constants/routes";

const itemClass =
  "relative box-border inline-flex items-center justify-center gap-[var(--header-nav-design-gap)] whitespace-nowrap p-[var(--header-nav-item-padding)] font-[family-name:var(--font-figtree)] text-[length:var(--type-nav-size)] font-normal leading-none tracking-normal text-text-primary after:pointer-events-none after:absolute after:right-[var(--header-nav-item-padding)] after:bottom-0 after:left-[var(--header-nav-item-padding)] after:h-0.5 after:origin-left after:scale-x-0 after:bg-text-primary after:transition-transform after:duration-500 after:ease-out hover:after:scale-x-100";

function NavItem({ children }: { children: ReactNode }) {
  return <li className="shrink-0">{children}</li>;
}

export function DesktopNav() {
  return (
    <nav aria-label="Primary">
      <ul className="m-0 flex list-none items-center gap-[var(--header-nav-gap)] p-0">
        <NavItem>
          <DesignInspirationTrigger className={itemClass} />
        </NavItem>
        <NavItem>
          <CitiesTrigger className={itemClass} />
        </NavItem>
        <NavItem>
          <Link href={routes.projects} className={itemClass}>
            Projects
          </Link>
        </NavItem>
        <NavItem>
          <MoreTrigger className={itemClass} />
        </NavItem>
        <NavItem>
          <span className={itemClass}>How it Works</span>
        </NavItem>
        <NavItem>
          <Link href={routes.services} className={itemClass}>
            Offerings
          </Link>
        </NavItem>
        <NavItem>
          <Link href={routes.calculator} className={itemClass}>
            Price Calculator
          </Link>
        </NavItem>
      </ul>
    </nav>
  );
}
