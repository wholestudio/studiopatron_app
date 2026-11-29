"use client";

import Image from "next/image";
import { useId, useState } from "react";

import {
  experienceContent,
  type ExperienceMediaSlide,
} from "@/app/(marketing)/home/content/experience";
import { Container, Panel, Section } from "@/shared/components/layout";
import { SectionHeader } from "@/shared/components/section-header";
import { cn } from "@/shared/utils/cn";

type ExperienceSectionProps = {
  content?: typeof experienceContent;
};

function ExperienceMediaFrame({
  slide,
  priority,
}: {
  slide: ExperienceMediaSlide;
  priority?: boolean;
}) {
  if (slide.mediaKind === "gif") {
    return (
      // Animated GIF — native img keeps frame animation (Next/Image can freeze GIFs).
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={slide.mediaSrc}
        alt={slide.image.alt}
        width={slide.image.width ?? 1443}
        height={slide.image.height ?? 777}
        className="h-full w-full object-cover"
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    );
  }

  return (
    <video
      className="h-full w-full object-cover"
      src={slide.mediaSrc}
      poster={slide.image.src}
      muted
      playsInline
      autoPlay
      loop
      controls={false}
      aria-label={slide.label}
    />
  );
}

function ExperienceMedia({
  slides,
  activeIndex,
  onSelect,
}: {
  slides: ExperienceMediaSlide[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const labelId = useId();
  const active = slides[activeIndex] ?? slides[0];

  return (
    <div
      className="relative w-full overflow-hidden rounded-[var(--radius-m)]"
      style={{ aspectRatio: "1443 / 777" }}
      role="region"
      aria-labelledby={labelId}
    >
      <span id={labelId} className="sr-only">
        Experience media viewer
      </span>

      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none",
            index === activeIndex ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          aria-hidden={index !== activeIndex}
        >
          <ExperienceMediaFrame slide={slide} priority={index === 0} />
        </div>
      ))}

      <div
        className="absolute bottom-[var(--marketing-thumb-inset-bottom)] right-[var(--marketing-thumb-inset-right)] z-10 flex items-end gap-[var(--button-gap)]"
        role="tablist"
        aria-label="Experience media thumbnails"
      >
        {slides.map((slide, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-label={`Show ${slide.label}`}
              onClick={() => onSelect(index)}
              className={cn(
                "relative shrink-0 overflow-hidden rounded-[var(--radius-m)] border-[length:var(--border-thumb)] border-solid border-white transition-opacity duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none",
                selected
                  ? "opacity-100"
                  : "opacity-[var(--marketing-thumb-inactive-opacity)] hover:opacity-80",
              )}
              style={{
                width: "var(--marketing-thumb-width)",
                height: "var(--marketing-thumb-height)",
              }}
            >
              <Image
                src={slide.image.src}
                alt=""
                width={183}
                height={122}
                className="h-full w-full object-cover"
                sizes="183px"
              />
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {active?.label}
      </p>
    </div>
  );
}

export function ExperienceSection({ content = experienceContent }: ExperienceSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Section
      aria-labelledby="experience-heading"
      className="pb-[calc(var(--layout-gap-y)/2)]"
    >
      <Container>
        <Panel>
          <div className="flex w-full flex-col items-center gap-[var(--space-9)]">
            <SectionHeader
              title={content.title}
              subtitle={content.subtitle}
              maxWidth="var(--marketing-header-max-experience)"
              titleId="experience-heading"
            />
            <ExperienceMedia
              slides={content.slides}
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
            />
          </div>
        </Panel>
      </Container>
    </Section>
  );
}
