"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import {
  howWeWorkContent,
  type HowWeWorkStep,
} from "@/app/(marketing)/home/content/how-we-work";
import { Container, Panel, Section } from "@/shared/components/layout";
import { SectionHeader } from "@/shared/components/section-header";
import { cn } from "@/shared/utils/cn";

type HowWeWorkSectionProps = {
  content?: typeof howWeWorkContent;
};

function StepCopy({ step, total }: { step: HowWeWorkStep; total: number }) {
  return (
    <div
      className="flex w-full max-w-[var(--marketing-stepper-copy-width)] flex-col gap-[var(--marketing-step-copy-gap)]"
    >
      <div className="flex flex-wrap items-baseline gap-[var(--space-2)]">
        <span className="font-sans text-[length:var(--type-numeral-size)] font-[var(--font-weight-medium)] leading-none text-text-primary">
          {step.index}
        </span>
        <span className="font-sans text-[length:var(--type-body-s-size)] font-[var(--font-weight-regular)] text-text-secondary">
          /{String(total).padStart(2, "0")}
        </span>
        <h3 className="font-display text-[length:var(--type-heading-3-size)] font-[var(--font-weight-regular)] leading-none text-text-primary">
          {step.title}
        </h3>
      </div>
      <p className="max-w-[319px] font-sans text-[length:var(--type-body-s-size)] font-[var(--font-weight-regular)] leading-[var(--type-body-s-line-height)] text-text-secondary">
        {step.description}
      </p>
    </div>
  );
}

export function HowWeWorkSection({ content = howWeWorkContent }: HowWeWorkSectionProps) {
  const steps = content.steps;
  const total = steps.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const pinRef = useRef<HTMLDivElement>(null);
  const regionId = useId();

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(Math.max(0, Math.min(total - 1, index)));
    },
    [total],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const root = pinRef.current;
    if (!root || reduceMotion) return;

    const onScroll = () => {
      const rect = root.getBoundingClientRect();
      const viewport = window.innerHeight;
      const totalScrollable = root.offsetHeight - viewport;
      if (totalScrollable <= 0) return;
      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      const progress = scrolled / totalScrollable;
      const next = Math.min(total - 1, Math.floor(progress * total));
      setActiveIndex((prev) => (prev === next ? prev : next));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [total, reduceMotion]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      goTo(activeIndex + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      goTo(activeIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(total - 1);
    }
  };

  const step = steps[activeIndex] ?? steps[0]!;

  return (
    <Section
      aria-labelledby="how-we-work-heading"
      className="pt-[calc(var(--layout-gap-y)/2)]"
    >
      <div
        ref={pinRef}
        className="relative"
        style={{ height: reduceMotion ? undefined : `${total * 100}vh` }}
      >
        <div
          className={cn(
            "flex w-full flex-col",
            !reduceMotion && "sticky top-0 min-h-[100svh] justify-center",
          )}
        >
          <Container>
            <Panel>
              <div className="mx-auto flex w-full max-w-[1436px] flex-col items-center gap-[var(--space-8)]">
                <SectionHeader
                  title={content.title}
                  subtitle={content.subtitle}
                  maxWidth="var(--marketing-header-max-how)"
                  titleId="how-we-work-heading"
                  className="sticky top-[var(--space-4)] z-10 bg-surface/90 backdrop-blur-sm desktop:static desktop:bg-transparent desktop:backdrop-blur-none"
                />

                <div
                  className="relative w-full bg-surface"
                  style={{ minHeight: "503px" }}
                  role="region"
                  aria-roledescription="carousel"
                  aria-labelledby={regionId}
                  tabIndex={0}
                  onKeyDown={onKeyDown}
                >
                  <span id={regionId} className="sr-only">
                    How we work steps
                  </span>

                  <button
                    type="button"
                    aria-label="Previous step"
                    disabled={activeIndex === 0}
                    onClick={() => goTo(activeIndex - 1)}
                    className="absolute left-0 top-1/2 z-20 -translate-y-1/2 px-[var(--space-3)] font-sans text-[length:var(--marketing-stepper-arrow-size)] text-text-secondary transition-opacity disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Next step"
                    disabled={activeIndex === total - 1}
                    onClick={() => goTo(activeIndex + 1)}
                    className="absolute right-0 top-1/2 z-20 -translate-y-1/2 px-[var(--space-3)] font-sans text-[length:var(--marketing-stepper-arrow-size)] text-text-secondary transition-opacity disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    ›
                  </button>

                  <div className="flex flex-col items-center gap-[var(--space-7)] px-[var(--space-7)] py-[var(--space-7)] desktop:flex-row desktop:items-center desktop:justify-start desktop:gap-[var(--marketing-stepper-media-gap)] desktop:px-[var(--marketing-stepper-pad-x)] desktop:py-[var(--marketing-stepper-pad-y)]">
                    <div
                      className="relative w-full overflow-hidden rounded-[var(--radius-m)] desktop:w-[var(--marketing-stepper-image-width)]"
                      style={{
                        aspectRatio: "771 / 422",
                        maxWidth: "var(--marketing-stepper-image-width)",
                      }}
                    >
                      {steps.map((s, index) => (
                        <div
                          key={s.id}
                          className={cn(
                            "absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none",
                            index === activeIndex ? "opacity-100" : "pointer-events-none opacity-0",
                          )}
                          aria-hidden={index !== activeIndex}
                        >
                          <Image
                            src={s.image.src}
                            alt={s.image.alt}
                            width={s.image.width ?? 771}
                            height={s.image.height ?? 422}
                            className="h-full w-full object-cover"
                            sizes="(max-width: 1280px) 100vw, 771px"
                            loading={index === 0 ? "eager" : "lazy"}
                          />
                        </div>
                      ))}
                    </div>

                    <div
                      className="relative min-h-[158px] w-full desktop:w-[var(--marketing-stepper-copy-width)]"
                      aria-live="polite"
                    >
                      {steps.map((s, index) => (
                        <div
                          key={s.id}
                          className={cn(
                            "transition-opacity duration-500 ease-out motion-reduce:transition-none",
                            index === activeIndex
                              ? "relative opacity-100"
                              : "pointer-events-none absolute inset-0 opacity-0",
                          )}
                          aria-hidden={index !== activeIndex}
                        >
                          <StepCopy step={s} total={total} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className="flex items-center justify-center gap-[var(--space-3)]"
                  role="tablist"
                  aria-label="How we work pagination"
                  style={{ width: "84px", height: "var(--marketing-pagination-dot)" }}
                >
                  {steps.map((s, index) => {
                    const selected = index === activeIndex;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-label={`Go to step ${s.index}: ${s.title}`}
                        onClick={() => goTo(index)}
                        className={cn(
                          "rounded-[var(--radius-full)] transition-[width,background-color] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none",
                          selected
                            ? "h-[var(--marketing-pagination-dot)] w-[var(--marketing-pagination-pill-width)] bg-surface-inverse"
                            : "size-[var(--marketing-pagination-dot)] bg-text-disabled",
                        )}
                      />
                    );
                  })}
                </div>
              </div>
            </Panel>
          </Container>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">
        Step {step.index}: {step.title}
      </span>
    </Section>
  );
}
