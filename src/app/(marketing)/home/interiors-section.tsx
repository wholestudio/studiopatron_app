import Image from "next/image";
import Link from "next/link";

import { Container, Panel, Section } from "@/shared/components/layout";
import { routes } from "@/shared/constants/routes";

const description =
  "Bespoke layouts, stone tops and soft-close craft engineered for daily use. Bespoke layouts, stone tops";

const interiors = [
  {
    title: "Modular Kitchens",
    href: `${routes.designIdeas}/kitchen-designs`,
  },
  {
    title: "Wardrobes & Storage",
    href: `${routes.designIdeas}/wardrobe-designs`,
  },
  {
    title: "Full Home Interiors",
    href: routes.services,
  },
  {
    title: "Bedroom",
    href: `${routes.designIdeas}/bedroom-designs`,
  },
  {
    title: "Full Renovation",
    href: routes.services,
  },
  {
    title: "Kids Bed Room",
    href: `${routes.designIdeas}/kids-bedroom-designs`,
  },
] as const;

const cardImage = "/images/New%20folder/final.png";
const cardHoverImage = "/images/New%20folder/1.png";

function ExploreArrow() {
  return (
    <span className="relative h-[25.649267188724206px] w-[27.534723388835854px] shrink-0" aria-hidden="true">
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
    <Section>
      <Container>
        <Panel>
        <div className="mx-auto flex w-full max-w-[854px] flex-col items-center gap-[var(--space-5)] text-center">
          <h2 className="type-section-title w-full max-w-[681px]">
            One stop shop for all things interiors
          </h2>
          <p className="type-eyebrow text-text-primary">
            One studio, everything interiors
          </p>
        </div>
        <ul className="mx-auto mt-[var(--space-8)] grid w-full grid-cols-1 gap-x-[var(--space-5)] gap-y-[var(--space-6)] tablet:grid-cols-2 desktop:grid-cols-3">
          {interiors.map((item) => (
            <li key={item.title} className="min-w-0 w-full">
              <div className="group relative h-[480px] w-full overflow-hidden rounded-[var(--radius-m)] border border-line bg-surface tablet:h-[560px] desktop:h-[639px]">
                <Image
                  src={cardImage}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 464px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-opacity duration-700 ease-in-out group-hover:opacity-0"
                />
                <Image
                  src={cardHoverImage}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 464px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(153,153,153,0)_46.65%,#FFFFFF_86.54%)]" />
                <div className="absolute inset-x-[var(--space-5)] bottom-[var(--space-5)] z-10 flex flex-col gap-[var(--space-3)] desktop:inset-x-[var(--space-5)] desktop:top-[496px] desktop:bottom-auto desktop:h-[113px] desktop:w-[calc(100%-48px)]">
                  <h3 className="type-heading-3 text-text-primary">
                    {item.title}
                  </h3>
                  <p className="type-body text-black-60 desktop:h-[44px]">
                    {description}
                  </p>
                  <Link
                    href={item.href}
                    className="inline-flex h-[33px] w-fit max-w-full items-center gap-[var(--space-2)] text-black-40"
                  >
                    <span className="font-sans text-[16px] font-medium leading-[1.5] tracking-[0.2em] uppercase desktop:text-[20px] desktop:tracking-[0.42em]">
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
