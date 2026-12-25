'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import type { CalculatorOption } from '@/shared/components/calculator/types';

type PlanPanelProps = {
  brand: string;
  sheet: string;
  option: CalculatorOption | null;
  fallbackHero: string;
  fallbackAlt: string;
};

const creamBlur =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiMxNDEzMTIiLz48L3N2Zz4=';

export function PlanPanel({
  brand,
  sheet,
  option,
  fallbackHero,
  fallbackAlt,
}: PlanPanelProps) {
  const reduceMotion = useReducedMotion();
  const heroSrc = option?.hero ?? fallbackHero;
  const heroAlt = option?.heroAlt ?? fallbackAlt;
  const label = option?.label ?? 'Interiors';
  const fig = option ? `FIG. 01 — ${option.label}` : 'FIG. 01 — PLAN';

  return (
    <div className="bg-charcoal text-cream flex h-full min-h-0 flex-col px-6 py-6 min-[1024px]:px-8 min-[1024px]:py-8">
      <div className="hidden shrink-0 items-center justify-between gap-4 min-[1024px]:flex">
        <p className="m-0 font-sans text-[11px] tracking-[0.2em] uppercase">{brand}</p>
        <p className="m-0 font-sans text-[11px] tracking-[0.2em] uppercase">{sheet}</p>
      </div>

      <div className="mt-4 flex min-h-0 flex-1 flex-col min-[1024px]:mt-6">
        <div className="border-cream/20 relative mx-auto aspect-[4/3] w-full max-w-full min-h-0 flex-1 overflow-hidden border p-4 min-[1024px]:aspect-auto min-[1024px]:p-6">
          <div className="relative h-full w-full overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.div
                key={heroSrc}
                className="absolute inset-0"
                initial={
                  reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1 }
                }
                animate={
                  reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1.04 }
                }
                exit={{ opacity: 0 }}
                transition={
                  reduceMotion
                    ? { duration: 0.15 }
                    : {
                        opacity: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
                        scale: { duration: 6, ease: 'easeOut' },
                      }
                }
              >
                <Image
                  src={heroSrc}
                  alt={heroAlt}
                  fill
                  priority
                  placeholder="blur"
                  blurDataURL={creamBlur}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <p className="text-cream/70 mt-3 m-0 shrink-0 font-sans text-[11px] tracking-[0.18em] uppercase min-[1024px]:mt-4">
          {fig}
        </p>

        <h3 className="font-display text-cream mt-2 m-0 shrink-0 text-[clamp(2rem,3.5vw,3.5rem)] font-light tracking-[-0.01em] min-[1024px]:mt-3">
          {label}
        </h3>
      </div>
    </div>
  );
}
