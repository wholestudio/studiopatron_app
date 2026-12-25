'use client';

import Image from 'next/image';
import { useState } from 'react';

import { whyHomeownersContent, type WhyUsCard } from './content/why-homeowners';
import { Container, Section } from '@/shared/components/layout';
import { SectionHeader } from '@/shared/components/section-header';
import { SmoothCorners } from '@/shared/components/ui';
import { cn } from '@/shared/utils/cn';

import '@/shared/styles/why-homeowners-section.css';

type WhyHomeownersSectionProps = {
  content?: typeof whyHomeownersContent;
};

function WhyCard({ card }: { card: WhyUsCard }) {
  const [open, setOpen] = useState(false);
  const hasDescription = Boolean(card.description);

  return (
    <SmoothCorners as="article" className="sp-why-card">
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
          data-open={open ? 'true' : 'false'}
          className="sp-why-card__plus focus-visible:outline-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <span aria-hidden className="text-[22px] leading-none">
            +
          </span>
        </button>
      ) : null}

      <div className="sp-why-card__meta">
        <span className="font-sans text-[length:var(--type-eyebrow-size)] leading-none font-[var(--font-weight-regular)] text-white/80">
          {card.index}
        </span>
        <h3 className="sp-why-card__title">{card.title}</h3>
      </div>

      {hasDescription ? (
        <div
          id={`why-card-desc-${card.id}`}
          className={cn(
            'absolute inset-0 z-10 flex items-end bg-black/55 p-[var(--marketing-why-card-pad)] transition-opacity duration-300 motion-reduce:transition-none',
            open ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
          aria-hidden={!open}
        >
          <p className="max-w-[var(--marketing-why-title-max)] font-sans text-[length:var(--type-body-s-size)] leading-[var(--type-body-s-line-height)] text-white">
            {card.description}
          </p>
        </div>
      ) : null}
    </SmoothCorners>
  );
}

export function WhyHomeownersSection({
  content = whyHomeownersContent,
}: WhyHomeownersSectionProps) {
  return (
    <Section aria-labelledby="why-homeowners-heading">
      <div className="flex w-full flex-col">
        <Container>
          <SectionHeader
            title={content.title}
            subtitle={content.subtitle}
            titleId="why-homeowners-heading"
          />
        </Container>

        <div className="tablet:grid-cols-2 desktop:grid-cols-4 grid w-full grid-cols-1 gap-[var(--space-5)] px-[var(--space-5)]">
          {content.cards.map((card) => (
            <WhyCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </Section>
  );
}
