import Image from 'next/image';
import Link from 'next/link';

import { Logo } from '@/shared/components/header/logo';
import { Section } from '@/shared/components/layout';
import { DesktopNav } from '@/shared/components/navigation/desktop-nav';
import {
  CitiesPanel,
  DesignInspirationPanel,
  DesignInspirationProvider,
} from '@/shared/components/navigation/design-inspiration-menu';
import { MobileNav } from '@/shared/components/navigation/mobile-nav';
import { routes } from '@/shared/constants/routes';

export function Header() {
  return (
    <header className="bg-surface sticky top-[var(--announcement-bar-height)] z-40">
      <DesignInspirationProvider>
        <Section className="relative z-30 px-[var(--grid-margin-mobile)] py-0 tablet:px-[var(--grid-margin-tablet)] desktop:px-[var(--layout-gap-x)]">
          <div className="desktop:grid-cols-[auto_1fr_auto] desktop:gap-x-[var(--header-group-gap)] desktop:py-[var(--header-padding-y)] relative grid min-h-[var(--header-height)] grid-cols-[1fr_auto_1fr] items-center">
            <div className="z-10 flex items-center justify-self-start">
              <MobileNav />
              <div className="desktop:block hidden">
                <Logo />
              </div>
            </div>

            <div className="desktop:hidden absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <Logo />
            </div>

            <div className="desktop:justify-self-center justify-self-center">
              <div className="desktop:block hidden">
                <DesktopNav />
              </div>
            </div>

            <div className="tablet:gap-[var(--space-3)] z-10 flex min-w-0 items-center gap-[var(--space-2)] justify-self-end">
              <div className="flex items-center gap-[var(--header-cta-to-profile)]">
                <Link
                  href={routes.contact}
                  className="sp-button sp-button--primary sp-button--lg sp-header-cta desktop:inline-flex hidden"
                >
                  Book a consultation
                </Link>
                <Link
                  href={routes.account}
                  aria-label="Account"
                  className="focus-visible:outline-focus-ring inline-flex shrink-0 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <Image
                    src="/images/user.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="h-[var(--header-profile-size)] w-[var(--header-profile-size)] object-contain"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Section>
        <DesignInspirationPanel />
        <CitiesPanel />
      </DesignInspirationProvider>
    </header>
  );
}
