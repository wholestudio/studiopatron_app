'use client';

import Lenis from 'lenis';
import Image from 'next/image';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';

import {
  homeInteriorsShowcaseContent,
  type HomeInteriorsShowcaseContent,
  type InspirationSlide,
} from './content/home-interiors-showcase';
import { Section } from '@/shared/components/layout';
import { SectionHeader } from '@/shared/components/section-header';

import '@/shared/styles/home-interiors-showcase.css';

type HomeInteriorsShowcaseProps = {
  content?: HomeInteriorsShowcaseContent;
};

function middleIndex(length: number) {
  return Math.max(0, Math.floor((length - 1) / 2));
}

const ELLIPSE_RX = 0.53;
const DIP_PER_RY = 1 - Math.sqrt(1 - (0.5 / ELLIPSE_RX) ** 2);
const CLIP_DIP = { sm: 0.0375, md: 0.0525, lg: 0.075 } as const;

function silhouettePath(dip: number) {
  const ry = (dip / DIP_PER_RY).toFixed(4);
  return `M 0 0 A ${ELLIPSE_RX} ${ry} 0 0 0 1 0 L 1 1 A ${ELLIPSE_RX} ${ry} 0 0 0 0 1 Z`;
}

function GalleryClipDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="sp-hi-clip-defs">
      <defs>
        {(Object.keys(CLIP_DIP) as (keyof typeof CLIP_DIP)[]).map((size) => (
          <clipPath
            key={size}
            id={`recent-projects-clip-${size}`}
            clipPathUnits="objectBoundingBox"
          >
            <path d={silhouettePath(CLIP_DIP[size])} />
          </clipPath>
        ))}
      </defs>
    </svg>
  );
}

function InspirationSlideCard({
  slide,
  index,
  total,
  active,
  slideRef,
}: {
  slide: InspirationSlide;
  index: number;
  total: number;
  active: boolean;
  slideRef: (node: HTMLElement | null) => void;
}) {
  return (
    <article
      ref={slideRef}
      className="sp-hi-slide"
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}: ${slide.roomLabel}`}
      data-active={active ? 'true' : 'false'}
    >
      <Image
        src={slide.image.src}
        alt={slide.image.alt}
        width={slide.image.width ?? 732}
        height={slide.image.height ?? 900}
        sizes="(min-width: 1280px) min(42.36vw, 45.75rem), (min-width: 768px) 56vw, 78vw"
        className="h-full w-full object-cover"
        style={slide.focal ? { objectPosition: slide.focal } : undefined}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
      <div className="sp-hi-caption" aria-hidden={!active}>
        <p className="sp-hi-caption-title">{slide.title}</p>
        <p className="sp-hi-caption-subtitle">{slide.subtitle}</p>
      </div>
    </article>
  );
}

export function HomeInteriorsShowcase({
  content = homeInteriorsShowcaseContent,
}: HomeInteriorsShowcaseProps) {
  const slides = content.slides;
  const defaultIndex = content.initialIndex ?? middleIndex(slides.length);
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const drag = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    scrollLeft: number;
    moved: boolean;
  }>({ active: false, pointerId: null, startX: 0, scrollLeft: 0, moved: false });
  const reduceMotionRef = useRef(false);
  const didCenterRef = useRef(false);

  const clampScrollLeft = useCallback((root: HTMLDivElement, left: number) => {
    const max = Math.max(0, root.scrollWidth - root.clientWidth);
    return Math.min(max, Math.max(0, left));
  }, []);

  const getCenteredScrollLeft = useCallback(
    (index: number) => {
      const root = scrollerRef.current;
      const slide = slideRefs.current[index];
      if (!root || !slide) return null;
      const ideal = slide.offsetLeft - (root.clientWidth - slide.clientWidth) / 2;
      return clampScrollLeft(root, ideal);
    },
    [clampScrollLeft],
  );

  const scrollToIndex = useCallback(
    (index: number, immediate = false) => {
      const root = scrollerRef.current;
      const left = getCenteredScrollLeft(index);
      if (!root || left === null) return;

      const lenis = lenisRef.current;
      if (lenis && !reduceMotionRef.current) {
        lenis.scrollTo(left, {
          immediate: immediate || reduceMotionRef.current,
          duration: 0.9,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        return;
      }

      root.scrollTo({
        left,
        behavior: immediate || reduceMotionRef.current ? 'auto' : 'smooth',
      });
    },
    [getCenteredScrollLeft],
  );

  const findNearestIndex = useCallback(() => {
    const root = scrollerRef.current;
    if (!root) return 0;
    const rootRect = root.getBoundingClientRect();
    const centerX = rootRect.left + rootRect.width / 2;
    let best = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    slideRefs.current.forEach((node, i) => {
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const mid = rect.left + rect.width / 2;
      const dist = Math.abs(mid - centerX);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    return best;
  }, []);

  useEffect(() => {
    const wrapper = scrollerRef.current;
    const content = trackRef.current;
    if (!wrapper || !content) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduceMotionRef.current = motionQuery.matches;

    const centerNow = (immediate: boolean) => {
      const left = getCenteredScrollLeft(defaultIndex);
      if (left === null) return;
      if (lenisRef.current && !reduceMotionRef.current) {
        lenisRef.current.scrollTo(left, { immediate });
      } else {
        wrapper.scrollLeft = left;
      }
      setActiveIndex(defaultIndex);
    };

    if (motionQuery.matches) {
      if (!didCenterRef.current) {
        didCenterRef.current = true;
        centerNow(true);
      }
      const onScroll = () => setActiveIndex(findNearestIndex());
      wrapper.addEventListener('scroll', onScroll, { passive: true });
      return () => wrapper.removeEventListener('scroll', onScroll);
    }

    const lenis = new Lenis({
      wrapper,
      content,
      orientation: 'horizontal',
      gestureOrientation: 'horizontal',
      smoothWheel: false,
      syncTouch: false,
      overscroll: false,
      autoRaf: true,
      autoResize: true,
      lerp: 0.1,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    const onScroll = () => setActiveIndex(findNearestIndex());
    lenis.on('scroll', onScroll);

    requestAnimationFrame(() => {
      if (didCenterRef.current) return;
      didCenterRef.current = true;
      centerNow(true);
    });

    return () => {
      lenis.off('scroll', onScroll);
      lenis.destroy();
      if (lenisRef.current === lenis) lenisRef.current = null;
    };
  }, [defaultIndex, findNearestIndex, getCenteredScrollLeft, slides.length]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToIndex(Math.min(slides.length - 1, activeIndex + 1));
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToIndex(Math.max(0, activeIndex - 1));
    }
  };

  const DRAG_THRESHOLD_PX = 4;

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    if (event.button !== 0) return;
    const el = scrollerRef.current;
    const stage = stageRef.current;
    if (!el || !stage) return;
    drag.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: lenisRef.current?.scroll ?? el.scrollLeft,
      moved: false,
    };
    stage.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    const stage = stageRef.current;
    if (!el || !stage || !drag.current.active) return;
    const delta = event.clientX - drag.current.startX;
    if (!drag.current.moved && Math.abs(delta) < DRAG_THRESHOLD_PX) return;
    if (!drag.current.moved) {
      drag.current.moved = true;
      stage.classList.add('is-dragging');
      lenisRef.current?.stop();
    }
    const next = clampScrollLeft(el, drag.current.scrollLeft - delta);
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(next, { immediate: true });
    } else {
      el.scrollLeft = next;
    }
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage || !drag.current.active) return;
    const didDrag = drag.current.moved;
    drag.current.active = false;
    drag.current.pointerId = null;
    stage.classList.remove('is-dragging');
    stage.classList.remove("is-dragging");
    if (stage.hasPointerCapture(event.pointerId)) {
      stage.releasePointerCapture(event.pointerId);
    }
    if (!didDrag) return;
    lenisRef.current?.start();
    const nearest = findNearestIndex();
    setActiveIndex(nearest);
    scrollToIndex(nearest);
  };

  return (
    <Section className="sp-hi" aria-labelledby="inspiration-heading">
      <div className="sp-hi-gallery">
        <GalleryClipDefs />
        <div className="sp-hi-header">
          <SectionHeader
            title={content.title}
            subtitle={content.eyebrow}
            titleId="inspiration-heading"
            maxWidth="45.25rem"
          />
        </div>

        <div
          ref={stageRef}
          className="sp-hi-stage"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="sp-hi-stage-clip">
            <div
              ref={scrollerRef}
              className="sp-hi-scroller"
              role="region"
              aria-roledescription="carousel"
              aria-label={content.ariaLabel}
              tabIndex={0}
              onKeyDown={onKeyDown}
            >
              <div ref={trackRef} className="sp-hi-track">
                {slides.map((slide, index) => (
                  <InspirationSlideCard
                    key={slide.id}
                    slide={slide}
                    index={index}
                    total={slides.length}
                    active={index === activeIndex}
                    slideRef={(node) => {
                      slideRefs.current[index] = node;
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="sp-hi-controls">
            <button
              type="button"
              className="sp-hi-control sp-hi-control--prev sr-only focus:not-sr-only"
              aria-label="Previous project"
              disabled={activeIndex <= 0}
              onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
            >
              Previous
            </button>
            <button
              type="button"
              className="sp-hi-control sp-hi-control--next sr-only focus:not-sr-only"
              aria-label="Next project"
              disabled={activeIndex >= slides.length - 1}
              onClick={() => scrollToIndex(Math.min(slides.length - 1, activeIndex + 1))}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
