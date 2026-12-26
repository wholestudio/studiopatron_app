'use client';

import Image from 'next/image';
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

import { kitchensInMotionContent } from './content/kitchens-in-motion';
import { ArrowRightIcon } from '@/shared/components/icons';
import { Panel, Section } from '@/shared/components/layout';

import '@/shared/styles/kitchens-in-motion-section.css';

const SWIPE_THRESHOLD = 40;
const MAX_OFFSET = 3;

type KitchensInMotionSectionProps = {
  content?: typeof kitchensInMotionContent;
};

function getOffset(index: number, active: number, total: number) {
  let offset = (((index - active) % total) + total) % total;
  if (offset > total / 2) offset -= total;
  return Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, offset));
}

export function KitchensInMotionSection({
  content = kitchensInMotionContent,
}: KitchensInMotionSectionProps) {
  const { slides } = content;
  const total = slides.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const pointerStartX = useRef<number | null>(null);
  const swiped = useRef(false);

  function goTo(index: number) {
    setPlaying(false);
    setActive(((index % total) + total) % total);
  }

  const showPrevious = () => goTo(active - 1);
  const showNext = () => goTo(active + 1);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPrevious();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showNext();
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLUListElement>) {
    pointerStartX.current = event.clientX;
    swiped.current = false;
  }

  function handlePointerUp(event: PointerEvent<HTMLUListElement>) {
    if (pointerStartX.current === null) return;
    const deltaX = event.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(deltaX) < SWIPE_THRESHOLD) return;
    swiped.current = true;
    if (deltaX < 0) showNext();
    else showPrevious();
  }

  function handleCardClick(index: number) {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    if (index === active) setPlaying(true);
    else goTo(index);
  }

  return (
    <Section id="kitchens-in-motion" aria-labelledby="kim-heading" className="sp-kim">
      <Panel className="sp-kim__panel">
        <header className="sp-kim__header">
          <p className="sp-kim__eyebrow">{content.eyebrow}</p>
          <h2 id="kim-heading" className="sp-kim__title">
            {content.title} <em>{content.titleItalic}</em>
          </h2>
          <p className="sp-kim__subtitle">{content.subtitle}</p>
        </header>

        <div
          className="sp-kim__carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Kitchen walkthrough videos"
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          <button
            type="button"
            className="sp-kim__arrow sp-kim__arrow--prev"
            aria-label="Previous video"
            onClick={showPrevious}
          >
            <ArrowRightIcon className="sp-kim__arrow-icon sp-kim__arrow-icon--prev" />
          </button>

          <ul
            className="sp-kim__stage"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              pointerStartX.current = null;
            }}
          >
            {slides.map((slide, index) => {
              const offset = getOffset(index, active, total);
              const isActive = offset === 0;

              return (
                <li
                  key={slide.title}
                  className="sp-kim-card"
                  data-pos={offset}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${total}: ${slide.title}`}
                  aria-hidden={Math.abs(offset) === MAX_OFFSET ? true : undefined}
                >
                  {isActive && playing ? (
                    <video
                      className="sp-kim-card__video"
                      src={slide.video}
                      poster={slide.poster}
                      controls
                      autoPlay
                      playsInline
                    />
                  ) : (
                    <button
                      type="button"
                      className="sp-kim-card__hit"
                      tabIndex={isActive ? 0 : -1}
                      aria-label={isActive ? `Play ${slide.title}` : `Show ${slide.title}`}
                      onClick={() => handleCardClick(index)}
                    >
                      <Image
                        src={slide.poster}
                        alt=""
                        fill
                        sizes="300px"
                        draggable={false}
                        className="sp-kim-card__poster"
                      />
                      <span className="sp-kim-card__shade" aria-hidden="true" />
                      <span className="sp-kim-card__tag">{slide.tag}</span>
                      {isActive ? (
                        <Image
                          src="/icons/white-play-button.svg"
                          alt=""
                          width={48}
                          height={48}
                          aria-hidden="true"
                          className="sp-kim-card__play"
                        />
                      ) : null}
                      <span className="sp-kim-card__text">
                        <span className="sp-kim-card__title">{slide.title}</span>
                        <span className="sp-kim-card__hint">
                          {isActive ? 'Click to watch' : 'Click to view'}
                        </span>
                      </span>
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="sp-kim__arrow sp-kim__arrow--next"
            aria-label="Next video"
            onClick={showNext}
          >
            <ArrowRightIcon className="sp-kim__arrow-icon" />
          </button>
        </div>

        <p className="sp-kim__description" aria-live="polite">
          {slides[active]?.description}
        </p>

        <div className="sp-kim__dots">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className="sp-kim__dot"
              aria-label={`Go to video ${index + 1}`}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      </Panel>
    </Section>
  );
}
