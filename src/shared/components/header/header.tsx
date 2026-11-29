import Image from "next/image";
import Link from "next/link";

import { Logo } from "@/shared/components/header/logo";
import { Container, Section } from "@/shared/components/layout";
import { DesktopNav } from "@/shared/components/navigation/desktop-nav";
import {
  CitiesPanel,
  DesignInspirationPanel,
  DesignInspirationProvider,
} from "@/shared/components/navigation/design-inspiration-menu";
import { MobileNav } from "@/shared/components/navigation/mobile-nav";
import { routes } from "@/shared/constants/routes";

/**
 * Header → Container → Logo | Navigation | CTA + Profile
 * Desktop: 3-column grid so nav stays visually centered despite unequal side widths.
 * Mobile: flex row — logo left, menu/CTA/profile right (drawer via MobileNav).
 */
export function Header() {
  return (
    <header className="sticky top-[var(--announcement-bar-height)] z-40 bg-surface">
      <DesignInspirationProvider>
        <Section className="relative z-30 py-0">
          <Container>
            <div
              className="flex items-center py-[var(--header-padding-y)] desktop:grid desktop:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] desktop:gap-x-[var(--header-group-gap)]"
            >
              <div className="flex shrink-0 items-center desktop:justify-self-start">
                <Logo />
              </div>

              <div className="hidden min-w-0 desktop:block desktop:justify-self-center">
                <DesktopNav />
              </div>

              <div className="ml-auto flex min-w-0 shrink-0 items-center gap-[var(--space-2)] tablet:gap-[var(--space-3)] desktop:ml-0 desktop:justify-self-end">
                <MobileNav />
                <div className="flex items-center gap-[var(--header-cta-to-profile)]">
                  <Link
                    href={routes.contact}
                    className="sp-button sp-button--primary sp-button--md"
                  >
                    <span className="tablet:hidden">Book</span>
                    <span className="hidden tablet:inline">Book a consultation</span>
                  </Link>
                  <Link
                    href={routes.account}
                    aria-label="Account"
                    className="inline-flex shrink-0 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    <Image
                      src="/images/profile.png"
                      alt=""
                      width={24}
                      height={24}
                      className="h-[var(--header-profile-size)] w-[var(--header-profile-size)] object-contain"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </Section>
        <DesignInspirationPanel />
        <CitiesPanel />
      </DesignInspirationProvider>
    </header>
  );
}
