"use client";

import Image from "next/image";
import { useState } from "react";

import {
  whyHomeownersContent,
  type WhyUsCard,
} from "@/app/(marketing)/home/content/why-homeowners";
import { Container, Panel, Section } from "@/shared/components/layout";
import { SectionHeader } from "@/shared/components/section-header";
import { cn } from "@/shared/utils/cn";

type WhyHomeownersSectionProps = {
  content?: typeof whyHomeownersContent;
};

function WhyCard({ card }: { card: WhyUsCard }) {
  const [open, setOpen] = useState(false);
  const hasDescription = Boolean(card.description);

  return (
    <article
      className="relative w-full overflow-hidden rounded-[var(--radius-m)]"
      style={{ height: "var(--marketing-why-card-height)" }}
    >
      <Image
        src={card.image.src}
        alt={card.image.alt}
        width={card.image.width ?? 420}
        height={card.image.height ?? 501}
        className="absolute inset-0 h-full w-full object-cover"
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
        loading="lazy"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent"
        aria-hidden
      />

      {hasDescription ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`why-card-desc-${card.id}`}
          aria-label={open ? `Hide details for ${card.title}` : `Show details for ${card.title}`}
          onClick={() => setOpen((v) => !v)}
          className="absolute z-20 flex items-center justify-center rounded-[var(--radius-full)] border-[length:var(--border-card)] border-solid border-surface-inverse bg-surface text-text-primary transition-transform duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none"
          style={{
            width: "var(--marketing-plus-size)",
            height: "var(--marketing-plus-size)",
            top: "var(--marketing-why-plus-inset)",
            right: "var(--marketing-why-plus-inset)",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          <span aria-hidden className="text-[22px] leading-none">
            +
          </span>
        </button>
      ) : null}

      <div
        className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-[var(--marketing-why-index-gap)] text-left"
        style={{ padding: "var(--marketing-why-card-pad)" }}
      >
        <span className="font-sans text-[length:var(--type-eyebrow-size)] font-[var(--font-weight-regular)] leading-none text-white/80">
          {card.index}
        </span>
        <h3
          className="font-display font-[var(--font-weight-regular)] leading-none tracking-normal text-white"
          style={{
            fontSize: "var(--marketing-why-title-size)",
            maxWidth: "var(--marketing-why-title-max)",
          }}
        >
          {card.title}
        </h3>
      </div>

      {hasDescription ? (
        <div
          id={`why-card-desc-${card.id}`}
          className={cn(
            "absolute inset-0 z-10 flex items-end bg-black/55 p-[var(--marketing-why-card-pad)] transition-opacity duration-300 motion-reduce:transition-none",
            open ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          aria-hidden={!open}
        >
          <p className="max-w-[var(--marketing-why-title-max)] font-sans text-[length:var(--type-body-s-size)] leading-[var(--type-body-s-line-height)] text-white">
            {card.description}
          </p>
        </div>
      ) : null}
    </article>
  );
}

export function WhyHomeownersSection({
  content = whyHomeownersContent,
}: WhyHomeownersSectionProps) {
  return (
    <Section aria-labelledby="why-homeowners-heading">
      <Container>
        <Panel className="flex flex-col gap-[var(--space-8)]">
          <SectionHeader
            title={content.title}
            subtitle={content.subtitle}
            titleId="why-homeowners-heading"
          />

          <div className="grid grid-cols-1 gap-[var(--marketing-card-gap)] tablet:grid-cols-2 desktop:grid-cols-4">
            {content.cards.map((card) => (
              <WhyCard key={card.id} card={card} />
            ))}
          </div>
        </Panel>
      </Container>
    </Section>
  );
}
