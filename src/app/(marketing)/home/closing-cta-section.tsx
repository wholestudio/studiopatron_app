import Image from "next/image";
import Link from "next/link";

import { closingCtaContent } from "@/app/(marketing)/home/content/closing-cta";
import { routes } from "@/shared/constants/routes";

type ClosingCtaSectionProps = {
  content?: typeof closingCtaContent;
};

/**
 * Full-bleed consultation CTA band — CTA.jpg, button above headline.
 */
export function ClosingCtaSection({ content = closingCtaContent }: ClosingCtaSectionProps) {
  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="relative w-full overflow-hidden bg-surface-inverse"
      style={{ minHeight: "var(--marketing-cta-band-height)" }}
    >
      <Image
        src={content.image.src}
        alt={content.image.alt}
        fill
        className="object-cover object-left"
        sizes="100vw"
        loading="lazy"
        priority={false}
      />

      <div className="relative z-10 flex min-h-[var(--marketing-cta-band-height)] w-full items-center justify-center px-[var(--layout-gap-x)] py-[var(--space-10)] desktop:justify-end">
        <div
          className="flex w-full flex-col items-center gap-[var(--space-6)] text-center desktop:items-start desktop:text-left"
          style={{ maxWidth: "var(--marketing-cta-headline-width)" }}
        >
          <Link
            href={routes.contact}
            className="inline-flex items-center justify-center rounded-[var(--radius-full)] bg-surface px-[var(--space-5)] font-sans text-[length:var(--type-eyebrow-size)] font-[var(--font-weight-medium)] uppercase text-text-primary transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            style={{
              width: "var(--marketing-cta-button-width)",
              height: "var(--marketing-cta-button-height)",
              letterSpacing: "var(--marketing-cta-button-tracking)",
            }}
          >
            {content.ctaLabel}
          </Link>
          <h2
            id="closing-cta-heading"
            className="font-display text-[clamp(28px,3.5vw,48px)] font-[var(--font-weight-regular)] leading-[1.15] text-text-inverse"
          >
            {content.headline}
          </h2>
        </div>
      </div>
    </section>
  );
}
