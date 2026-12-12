'use client';

import Image from 'next/image';
import { useCallback, useState, type CSSProperties, type KeyboardEvent } from 'react';

import { clientTestimonialContent, type ClientTestimonialItem } from './content/client-testimonial';
import { Container, Panel, Section } from '@/shared/components/layout';
import { SectionHeader } from '@/shared/components/section-header';
import { Button } from '@/shared/components/ui';

import '@/shared/styles/client-testimonial-section.css';

type ClientTestimonialSectionProps = {
  content?: typeof clientTestimonialContent;
};

type BeforeAfterView = 'split' | 'before' | 'after';

function BeforeAfterMedia({ item }: { item: ClientTestimonialItem }) {
  const [view, setView] = useState<BeforeAfterView>('split');

  const divider = view === 'before' ? '100%' : view === 'after' ? '0%' : '50%';

  return (
    <div
      className="sp-testimonial-ba"
      style={{ '--ba-divider': divider } as CSSProperties}
      role="group"
      aria-label="Before and after comparison"
    >
      <div className="sp-testimonial-ba__layers">
        <div
          className="sp-testimonial-ba__pane sp-testimonial-ba__pane--after"
          aria-hidden={view === 'before'}
        >
          <Image
            src={item.after.src}
            alt={item.after.alt}
            fill
            className="object-cover object-center"
            sizes="(max-width: 1280px) 100vw, 50vw"
            loading="lazy"
          />
        </div>

        <div
          className="sp-testimonial-ba__pane sp-testimonial-ba__pane--before"
          aria-hidden={view === 'after'}
        >
          <Image
            src={item.before.src}
            alt={item.before.alt}
            fill
            className="object-cover object-center"
            sizes="(max-width: 1280px) 100vw, 50vw"
            loading="lazy"
          />
        </div>
      </div>

      <Button
        type="button"
        variant="secondary"
        size="sm"
        className="sp-testimonial-ba-btn absolute bottom-[var(--space-4)] left-[var(--space-4)] z-10"
        aria-pressed={view === 'before'}
        aria-label={
          view === 'before'
            ? 'Show before and after side by side'
            : 'Expand before image to full size'
        }
        onClick={() => setView(view === 'before' ? 'split' : 'before')}
      >
        Before
      </Button>

      <Button
        type="button"
        variant="secondary"
        size="sm"
        className="sp-testimonial-ba-btn absolute right-[var(--space-4)] bottom-[var(--space-4)] z-10"
        aria-pressed={view === 'after'}
        aria-label={
          view === 'after'
            ? 'Show before and after side by side'
            : 'Expand after image to full size'
        }
        onClick={() => setView(view === 'after' ? 'split' : 'after')}
      >
        After
      </Button>
    </div>
  );
}

export function ClientTestimonialSection({
  content = clientTestimonialContent,
}: ClientTestimonialSectionProps) {
  const items = content.items;
  const total = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const item = items[activeIndex] ?? items[0]!;

  const goTo = useCallback(
    (index: number) => {
      if (total <= 0) return;
      setActiveIndex(((index % total) + total) % total);
    },
    [total],
  );

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(activeIndex - 1);
    }
  };

  const indexLabel = String(activeIndex + 1).padStart(2, '0');
  const totalLabel = String(total).padStart(2, '0');
  const paragraphs = item.quote.split('\n\n');

  return (
    <Section className="sp-testimonial" aria-labelledby="client-testimonial-heading">
      <Container>
        <Panel>
          <div className="sp-testimonial-layout">
            <div className="sp-testimonial-header">
              <SectionHeader title={content.title} titleId="client-testimonial-heading" />
            </div>

            <div
              className="sp-testimonial-stage"
              role="region"
              aria-roledescription="carousel"
              aria-label="Client testimonials"
              tabIndex={0}
              onKeyDown={onKeyDown}
            >
              <div className="sp-testimonial-media">
                <BeforeAfterMedia key={item.id} item={item} />
              </div>

              <div className="sp-testimonial-copy">
                <blockquote className="sp-testimonial-quote">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)} className="sp-testimonial-quote__p">
                      {paragraph}
                    </p>
                  ))}
                </blockquote>

                <div className="sp-testimonial-author-row">
                  <div className="sp-testimonial-avatar">
                    <Image
                      src={item.avatar.src}
                      alt={item.avatar.alt}
                      width={item.avatar.width ?? 241}
                      height={item.avatar.height ?? 241}
                      className="h-full w-full object-cover object-top"
                      sizes="(max-width: 767px) 48px, 241px"
                      loading="lazy"
                    />
                  </div>

                  <div className="sp-testimonial-author-meta">
                    <cite className="sp-testimonial-author-name">{item.author}</cite>
                    {item.role ? (
                      <span className="sp-testimonial-author-role">{item.role}</span>
                    ) : null}
                  </div>

                  <div
                    className="sp-testimonial-pager"
                    role="group"
                    aria-label="Testimonial pagination"
                  >
                    <button
                      type="button"
                      className="sp-testimonial-pager__arrow"
                      aria-label="Previous testimonial"
                      onClick={() => goTo(activeIndex - 1)}
                      disabled={total <= 1}
                    >
                      ‹
                    </button>
                    <div
                      className="sp-testimonial-pager__num"
                      aria-live="polite"
                      aria-atomic="true"
                    >
                      <span className="sp-testimonial-pager__current">{indexLabel}</span>
                      <span className="sp-testimonial-pager__total">/{totalLabel}</span>
                    </div>
                    <button
                      type="button"
                      className="sp-testimonial-pager__arrow"
                      aria-label="Next testimonial"
                      onClick={() => goTo(activeIndex + 1)}
                      disabled={total <= 1}
                    >
                      ›
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Panel>
      </Container>
    </Section>
  );
}
