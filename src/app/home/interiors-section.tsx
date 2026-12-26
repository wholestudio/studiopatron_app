import Image from 'next/image';
import Link from 'next/link';

import { Container, Panel, Section } from '@/shared/components/layout';
import { SectionHeader } from '@/shared/components/section-header';
import { routes } from '@/shared/constants/routes';

const description =
  'Bespoke layouts, stone tops and soft-close craft engineered for daily use.';

const interiors = [
  {
    title: 'Modular Kitchens',
    href: `${routes.designIdeas}/kitchen-designs`,
  },
  {
    title: 'Wardrobes & Storage',
    href: `${routes.designIdeas}/wardrobe-designs`,
  },
  {
    title: 'Full Home Interiors',
    href: routes.services,
  },
  {
    title: 'Bedroom',
    href: `${routes.designIdeas}/bedroom-designs`,
  },
  {
    title: 'Full Renovation',
    href: routes.services,
  },
  {
    title: 'Kids Bed Room',
    href: `${routes.designIdeas}/kids-bedroom-designs`,
  }
] as const;

const cardImage = '/images/New%20folder/final.png';
const cardHoverImage = '/images/New%20folder/1.png';

function ExploreArrow() {
  return (
    <span
      className="relative h-[25.649267188724206px] w-[27.534723388835854px] shrink-0"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 14 15"
        fill="none"
        className="absolute top-[7.44px] left-[9.48px] h-[14.962073321484384px] w-[13.763485008306674px]"
      >
        <path
          d="M1.4 13.2 12.4 1.6M12.4 1.6H5.4M12.4 1.6v6.6"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function InteriorsSection() {
  return (
    <Section aria-labelledby="interiors-heading">
      <Container>
        <Panel>
          <SectionHeader
            title="Designed for Living"
            subtitle="One studio, everything interiors"
            titleId="interiors-heading"
            maxWidth="53.375rem"
          />
          <ul className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {interiors.slice(0, 6).map((item) => (
              <li key={item.title} className="w-full min-w-0">
                <div className="group border-line bg-surface relative aspect-[464/639] w-full overflow-hidden rounded-[var(--radius-m)] border">
                  <Image
                    src={cardImage}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-opacity duration-700 ease-in-out group-hover:opacity-0"
                  />
                  <Image
                    src={cardHoverImage}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(153,153,153,0)_46.65%,#FFFFFF_86.54%)]" />
                  <div className="tablet:inset-x-[var(--space-5)] tablet:bottom-[var(--space-5)] tablet:gap-[var(--space-3)] absolute inset-x-[var(--space-4)] bottom-[var(--space-4)] z-10 flex flex-col gap-[var(--space-2)]">
                    <h3 className="type-heading-3 text-text-primary">{item.title}</h3>
                    <p className="type-body text-black-60 tablet:block desktop:h-[44px] hidden">
                      {description}
                    </p>
                    <Link
                      href={item.href}
                      className="text-black-40 inline-flex h-[var(--button-height-sm)] w-fit max-w-full items-center gap-[var(--space-2)]"
                    >
                      <span className="font-sans text-[16px] leading-[1.5] font-medium tracking-[0.2em] uppercase">
                        Explore
                      </span>
                      <ExploreArrow />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </Container>
    </Section>
  );
}
