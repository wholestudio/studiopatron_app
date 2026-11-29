import Image from "next/image";
import Link from "next/link";

import { feelLikeYouContent } from "@/app/(marketing)/home/content/feel-like-you";
import { Container, Panel, Section } from "@/shared/components/layout";
import { routes } from "@/shared/constants/routes";

type FeelLikeYouSectionProps = {
  content?: typeof feelLikeYouContent;
};

/**
 * Feel Like You — Section → Container → Panel.
 * Full container width (aligned with Interiors), radius `--radius-m` (8px).
 */
export function FeelLikeYouSection({ content = feelLikeYouContent }: FeelLikeYouSectionProps) {
  return (
    <Section aria-labelledby="feel-like-you-heading">
      <Container>
        <Panel className="!p-0">
          <div
            className="relative w-full overflow-hidden rounded-[var(--radius-m)]"
            style={{
              aspectRatio: "1441 / 839",
              minHeight: "min(70vw, var(--marketing-fly-height))",
            }}
          >
            <Image
              src={content.image.src}
              alt={content.image.alt}
              width={content.image.width ?? 1441}
              height={content.image.height ?? 839}
              className="absolute inset-0 h-full w-full object-cover"
              sizes="(max-width: 1280px) 100vw, 1440px"
              loading="lazy"
            />

            <div className="relative z-10 flex h-full min-h-[inherit] w-full items-start justify-center px-[var(--space-5)] pt-[clamp(120px,28%,234px)]">
              <div
                className="flex w-full flex-col items-center text-center"
                style={{
                  maxWidth: "var(--marketing-fly-content-width)",
                  gap: "var(--marketing-fly-content-gap)",
                }}
              >
                <h2
                  id="feel-like-you-heading"
                  className="m-0 flex flex-col items-center font-display text-[clamp(36px,5vw,var(--marketing-fly-title-size))] font-[var(--font-weight-regular)] leading-none text-text-inverse"
                >
                  <span className="uppercase tracking-normal">{content.lineOne}</span>
                  <span>{content.lineTwo}</span>
                </h2>

                <Link
                  href={routes.contact}
                  className="inline-flex items-center justify-center rounded-[var(--radius-full)] bg-surface-inverse px-[var(--space-5)] font-sans text-[length:var(--type-eyebrow-size)] font-[var(--font-weight-medium)] uppercase text-text-inverse transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  style={{
                    width: "var(--marketing-cta-button-width)",
                    height: "var(--marketing-fly-button-height)",
                    letterSpacing: "var(--marketing-cta-button-tracking)",
                  }}
                >
                  {content.ctaLabel}
                </Link>
              </div>
            </div>
          </div>
        </Panel>
      </Container>
    </Section>
  );
}
