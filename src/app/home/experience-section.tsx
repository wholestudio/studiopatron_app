'use client';

import Image from 'next/image';
import { useId, useState } from 'react';

import { experienceContent, type ExperienceMediaSlide } from './content/experience';
import { Container, Panel, Section } from '@/shared/components/layout';
import { SectionHeader } from '@/shared/components/section-header';
import { cn } from '@/shared/utils/cn';

import '@/shared/styles/experience-section.css';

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
  if (slide.mediaKind === 'gif') {
    return (
      <img
        src={slide.mediaSrc}
        alt={slide.image.alt}
        width={slide.image.width ?? 1443}
        height={slide.image.height ?? 777}
        className="h-full w-full object-cover"
        loading={priority ? 'eager' : 'lazy'}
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
    <div className="sp-exp-viewer" role="region" aria-labelledby={labelId}>
      <span id={labelId} className="sr-only">
        Experience media viewer
      </span>

      <div className="sp-exp-media">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={cn(
              'absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none',
              index === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0',
            )}
            aria-hidden={index !== activeIndex}
          >
            <ExperienceMediaFrame slide={slide} priority={index === 0} />
          </div>
        ))}
      </div>

      <div className="sp-exp-thumbs" role="tablist" aria-label="Experience media thumbnails">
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
                'sp-exp-thumb focus-visible:outline-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                selected
                  ? 'opacity-100'
                  : 'opacity-[var(--marketing-thumb-inactive-opacity)] hover:opacity-80',
              )}
            >
              <Image
                src={slide.image.src}
                alt=""
                width={182}
                height={122}
                className="h-full w-full object-cover"
                sizes="(max-width: 767px) 33vw, 183px"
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
    <Section className="sp-exp" aria-labelledby="experience-heading">
      <Container>
        <Panel>
          <div className="sp-exp-layout">
            <div className="sp-exp-header">
              <SectionHeader
                title={content.title}
                subtitle={content.subtitle}
                maxWidth="var(--marketing-header-max-experience)"
                titleId="experience-heading"
              />
            </div>
            <div className="sp-exp-stage">
              <ExperienceMedia
                slides={content.slides}
                activeIndex={activeIndex}
                onSelect={setActiveIndex}
              />
            </div>
          </div>
        </Panel>
      </Container>
    </Section>
  );
}
