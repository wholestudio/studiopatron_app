'use client';

import { useLenis } from 'lenis/react';
import Image from 'next/image';
import { useCallback, useEffect, useRef, type CSSProperties } from 'react';

import { howWeWorkContent, type HowWeWorkStep } from './content/how-we-work';
import { Container, Panel, Section } from '@/shared/components/layout';
import { SectionHeader } from '@/shared/components/section-header';

import '@/shared/styles/how-we-work-section.css';

type HowWeWorkSectionProps = {
  content?: typeof howWeWorkContent;
};

function ProcessCard({
  step,
  total,
  index,
}: {
  step: HowWeWorkStep;
  total: number;
  index: number;
}) {
  const totalLabel = String(total).padStart(2, '0');

  return (
    <article
      className="sp-hww-card"
      role="listitem"
      data-d="0"
      data-hww-index={index}
      style={{ '--hww-stack-index': index, '--d': 0 } as CSSProperties}
      aria-labelledby={`how-we-work-step-${step.id}`}
    >
      <div className="sp-hww-card__copy">
        <p className="sp-hww-card__eyebrow">
          {step.index} / {totalLabel}
        </p>
        <h3 id={`how-we-work-step-${step.id}`} className="sp-hww-card__title">
          {step.title}
        </h3>
        <p className="sp-hww-card__body">{step.description}</p>
      </div>

      <div className="sp-hww-card__media">
        <Image
          src={step.image.src}
          alt={step.image.alt}
          fill
          className="object-cover object-center"
          sizes="(max-width: 768px) 100vw, 55vw"
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      </div>
    </article>
  );
}

function readSiteHeaderPx(): number {
  const styles = getComputedStyle(document.documentElement);
  const fontSize = Number.parseFloat(styles.fontSize) || 16;
  const toPx = (value: string) => {
    const v = value.trim();
    if (v.endsWith('rem')) return Number.parseFloat(v) * fontSize;
    if (v.endsWith('px')) return Number.parseFloat(v);
    return Number.parseFloat(v) || 0;
  };
  return (
    toPx(styles.getPropertyValue('--announcement-bar-height')) +
    toPx(styles.getPropertyValue('--header-height'))
  );
}

export function HowWeWorkSection({ content = howWeWorkContent }: HowWeWorkSectionProps) {
  const steps = content.steps;
  const total = steps.length;
  const introRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const lastPinScrollRef = useRef<number | null>(null);

  const syncDepth = useCallback(() => {
    const stack = stackRef.current;
    const intro = introRef.current;
    if (!stack) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = [...stack.querySelectorAll<HTMLElement>('.sp-hww-card')];
    if (cards.length === 0) return;

    const introPx = intro?.offsetHeight ?? 0;

    if (reduceMotion) {
      lastPinScrollRef.current = null;
      stack.style.setProperty('--hww-intro-height', `${introPx}px`);
      stack.style.setProperty('--hww-exit-pad', '0px');
      if (intro) {
        intro.style.removeProperty('--hww-intro-shift');
        intro.style.pointerEvents = '';
      }
      for (const card of cards) {
        card.style.setProperty('--d', '0');
        card.dataset.d = '0';
      }
      return;
    }

    const headerPx = readSiteHeaderPx();
    const lastIndex = cards.length - 1;

    const stickBaseFull = headerPx + introPx;
    const stepPeek =
      cards.length > 1
        ? Math.max(
            0,
            Number.parseFloat(getComputedStyle(cards[1]!).top) -
              Number.parseFloat(getComputedStyle(cards[0]!).top),
          )
        : Number.parseFloat(getComputedStyle(cards[0]!).top) - stickBaseFull || 0;

    let front = 0;
    cards.forEach((card, index) => {
      const stickyLine = stickBaseFull + index * (stepPeek || 1);
      if (card.getBoundingClientRect().top <= stickyLine + 2) {
        front = index;
      }
    });

    // On the last card, further scroll tucks the section header away while the
    // card stays pinned and rises under the site header.
    let introAway = 0;
    if (front >= lastIndex && lastIndex >= 0) {
      if (lastPinScrollRef.current == null) {
        lastPinScrollRef.current = window.scrollY;
      }
      introAway = Math.min(
        introPx,
        Math.max(0, window.scrollY - lastPinScrollRef.current),
      );
    } else {
      lastPinScrollRef.current = null;
    }

    const introVisible = Math.max(0, introPx - introAway);
    stack.style.setProperty('--hww-intro-height', `${introVisible}px`);
    // Keep exit pad constant while pinned — resizing it with scroll caused the
    // gap to jump (padding fought Lenis / document height).
    stack.style.setProperty(
      '--hww-exit-pad',
      front >= lastIndex ? `${introPx}px` : '0px',
    );
    if (intro) {
      intro.style.setProperty('--hww-intro-shift', `${-introAway}px`);
      intro.style.pointerEvents = introAway >= introPx ? 'none' : '';
    }

    const maxDepth = Math.max(0, lastIndex);
    cards.forEach((card, index) => {
      const d = Math.min(Math.max(0, front - index), maxDepth);
      card.style.setProperty('--d', String(d));
      card.dataset.d = String(Math.min(d, 3));
    });
  }, []);

  const scheduleSync = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      syncDepth();
    });
  }, [syncDepth]);

  useLenis(() => {
    scheduleSync();
  }, [scheduleSync]);

  useEffect(() => {
    syncDepth();
    window.addEventListener('resize', scheduleSync);
    return () => {
      window.removeEventListener('resize', scheduleSync);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [scheduleSync, syncDepth]);

  return (
    <Section className="sp-hww" aria-labelledby="how-we-work-heading">
      <Container>
        <Panel>
          <div className="sp-hww-intro" ref={introRef}>
            <SectionHeader
              title={content.title}
              subtitle={content.subtitle}
              maxWidth="var(--marketing-header-max-how)"
              titleId="how-we-work-heading"
              contentGap={false}
            />
          </div>

          <div className="sp-hww-stack" role="list" ref={stackRef}>
            {steps.map((step, index) => (
              <ProcessCard key={step.id} step={step} total={total} index={index} />
            ))}
          </div>
        </Panel>
      </Container>
    </Section>
  );
}
