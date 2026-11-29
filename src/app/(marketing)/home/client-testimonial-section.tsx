"use client";

import Image from "next/image";
import { useCallback, useState, type KeyboardEvent } from "react";

import {
  clientTestimonialContent,
  type ClientTestimonialItem,
} from "@/app/(marketing)/home/content/client-testimonial";
import { Container, Panel, Section } from "@/shared/components/layout";

type ClientTestimonialSectionProps = {
  content?: typeof clientTestimonialContent;
};

type BeforeAfterView = "split" | "before" | "after";

function BeforeAfterMedia({ item }: { item: ClientTestimonialItem }) {
  const [view, setView] = useState<BeforeAfterView>("split");

  const beforeWidth = view === "after" ? "0%" : view === "before" ? "100%" : "50%";
  const afterWidth = view === "before" ? "0%" : view === "after" ? "100%" : "50%";

  return (
    <div
      className="relative flex w-full overflow-hidden rounded-[var(--radius-m)]"
      style={{
        maxWidth: "var(--marketing-testimonial-ba-width)",
        aspectRatio: "732 / 720",
      }}
      role="group"
      aria-label="Before and after comparison"
    >
      <button
        type="button"
        aria-pressed={view === "before"}
        aria-label={
          view === "before"
            ? "Show before and after side by side"
            : "Expand before image to full size"
        }
        onClick={() => setView(view === "before" ? "split" : "before")}
        className="relative h-full min-h-0 shrink-0 overflow-hidden transition-[width] duration-500 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-focus-ring motion-reduce:transition-none"
        style={{ width: beforeWidth }}
        tabIndex={view === "after" ? -1 : 0}
      >
        <Image
          src={item.before.src}
          alt={item.before.alt}
          fill
          className="object-cover object-center"
          sizes={
            view === "before"
              ? "(max-width: 1280px) 100vw, 732px"
              : "(max-width: 1280px) 50vw, 386px"
          }
          loading="lazy"
        />
        <span className="pointer-events-none absolute bottom-[var(--space-4)] left-[var(--space-4)] z-10 rounded-[var(--radius-s)] bg-white/85 px-[var(--space-3)] py-[var(--space-1)] font-sans text-[length:var(--type-caption-size)] font-[var(--font-weight-medium)] text-text-primary">
          Before
        </span>
      </button>

      <button
        type="button"
        aria-pressed={view === "after"}
        aria-label={
          view === "after"
            ? "Show before and after side by side"
            : "Expand after image to full size"
        }
        onClick={() => setView(view === "after" ? "split" : "after")}
        className="relative h-full min-h-0 shrink-0 overflow-hidden transition-[width] duration-500 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-focus-ring motion-reduce:transition-none"
        style={{ width: afterWidth }}
        tabIndex={view === "before" ? -1 : 0}
      >
        <Image
          src={item.after.src}
          alt={item.after.alt}
          fill
          className="object-cover object-center"
          sizes={
            view === "after"
              ? "(max-width: 1280px) 100vw, 732px"
              : "(max-width: 1280px) 50vw, 386px"
          }
          loading="lazy"
        />
        <span className="pointer-events-none absolute bottom-[var(--space-4)] right-[var(--space-4)] z-10 rounded-[var(--radius-s)] bg-white/85 px-[var(--space-3)] py-[var(--space-1)] font-sans text-[length:var(--type-caption-size)] font-[var(--font-weight-medium)] text-text-primary">
          After
        </span>
      </button>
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
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(activeIndex - 1);
    }
  };

  const indexLabel = String(activeIndex + 1).padStart(2, "0");

  return (
    <Section aria-labelledby="client-testimonial-heading">
      <Container>
        <Panel>
        <div className="mx-auto flex w-full max-w-[1446px] flex-col gap-[var(--space-8)]">
          <h2
            id="client-testimonial-heading"
            className="type-section-title text-center font-[var(--font-weight-regular)] text-text-primary"
          >
            {content.title}
          </h2>

          <div
            className="flex w-full flex-col items-stretch gap-[var(--marketing-testimonial-row-gap)] desktop:flex-row desktop:items-start"
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            tabIndex={0}
            onKeyDown={onKeyDown}
          >
            <div className="w-full shrink-0 desktop:w-[var(--marketing-testimonial-ba-width)]">
              <BeforeAfterMedia key={item.id} item={item} />
            </div>

            <div
              className="flex min-h-0 w-full flex-col desktop:min-h-[var(--marketing-testimonial-ba-height)]"
              style={{
                maxWidth: "var(--marketing-testimonial-copy-width)",
                gap: "var(--marketing-testimonial-copy-gap)",
              }}
            >
              <blockquote
                className="m-0 w-full"
                style={{ maxWidth: "var(--marketing-testimonial-quote-width)" }}
              >
                {item.quote.split("\n\n").map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="mb-[var(--space-4)] font-sans text-[length:var(--type-body-size)] font-[var(--font-weight-light)] leading-[var(--type-body-line-height)] text-text-secondary last:mb-0"
                  >
                    {paragraph}
                  </p>
                ))}
              </blockquote>

              <div className="mt-auto flex w-full items-end justify-between gap-[var(--space-5)]">
                <div className="flex min-w-0 flex-col gap-[var(--space-5)]">
                  <cite className="font-display text-[length:var(--type-heading-2-size)] font-[var(--font-weight-medium)] not-italic leading-[var(--type-heading-2-line-height)] text-text-primary">
                    {item.author}
                  </cite>

                  <div
                    className="flex items-center gap-[var(--marketing-testimonial-nav-gap)]"
                    role="group"
                    aria-label="Testimonial pagination"
                  >
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      onClick={() => goTo(activeIndex - 1)}
                      disabled={total <= 1}
                      className="font-sans text-[length:var(--type-heading-4-size)] leading-none text-text-primary disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      ‹
                    </button>
                    <span
                      className="min-w-[2ch] text-center font-display text-[length:var(--type-heading-2-size)] font-[var(--font-weight-regular)] leading-none text-text-disabled"
                      aria-live="polite"
                    >
                      {indexLabel}
                    </span>
                    <button
                      type="button"
                      aria-label="Next testimonial"
                      onClick={() => goTo(activeIndex + 1)}
                      disabled={total <= 1}
                      className="font-sans text-[length:var(--type-heading-4-size)] leading-none text-text-primary disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      ›
                    </button>
                  </div>
                </div>

                <div
                  className="relative shrink-0 overflow-hidden rounded-[var(--radius-full)]"
                  style={{
                    width: "var(--marketing-testimonial-avatar)",
                    height: "var(--marketing-testimonial-avatar)",
                  }}
                >
                  <Image
                    src={item.avatar.src}
                    alt={item.avatar.alt}
                    width={item.avatar.width ?? 241}
                    height={item.avatar.height ?? 241}
                    className="h-full w-full object-cover"
                    sizes="241px"
                    loading="lazy"
                  />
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
