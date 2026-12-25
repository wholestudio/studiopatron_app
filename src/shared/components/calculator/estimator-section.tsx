'use client';

import { motion, useReducedMotion } from 'framer-motion';

import { EstimateCta } from '@/shared/components/calculator/estimate-cta';
import { OptionCard } from '@/shared/components/calculator/option-card';
import { PlanPanel } from '@/shared/components/calculator/plan-panel';
import type { CalculatorContent } from '@/shared/components/calculator/types';
import { useEstimator } from '@/shared/components/calculator/use-estimator';
import { Container, Section } from '@/shared/components/layout';

import '@/shared/styles/estimator-section.css';

type EstimatorSectionProps = {
  content: CalculatorContent;
};

export function EstimatorSection({ content }: EstimatorSectionProps) {
  const reduceMotion = useReducedMotion();
  const { selectedId, selected, select, estimateHref, canSubmit } = useEstimator({
    options: content.options,
  });

  const fallback = content.options[0];

  return (
    <Section className="sp-estimator" aria-label={content.title}>
      <Container>
        <div className="sp-estimator-sheet mx-auto grid h-full min-h-0 w-full max-w-[90rem] overflow-hidden rounded-2xl min-[1024px]:grid-cols-[1.1fr_1fr] min-[1024px]:grid-rows-1">
          <div className="min-h-0 min-[1024px]:h-full">
            <PlanPanel
              brand={content.previewBrand}
              sheet={content.previewSheet}
              option={selected}
              fallbackHero={fallback?.hero ?? '/images/Calculator/2BHK.jpg'}
              fallbackAlt={fallback?.heroAlt ?? 'Interior plan sheet'}
            />
          </div>

          <div className="sp-estimator-form flex min-h-0 items-center justify-center overflow-hidden px-6 py-6 min-[1024px]:h-full min-[1024px]:px-10 min-[1024px]:py-8">
            <div className="sp-estimator-stack flex w-full max-w-[27.5rem] flex-col gap-6">
              <div>
                <motion.h2
                  id="calculator-estimate-heading"
                  className="sp-estimator-heading text-ink font-display m-0 text-[clamp(1.75rem,3vw,2.5rem)] font-light tracking-[-0.01em]"
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{
                    duration: reduceMotion ? 0.2 : 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {content.estimateTitle}
                </motion.h2>

                <motion.p
                  id="calculator-category-prompt"
                  className="sp-estimator-prompt text-muted mt-3 m-0 font-sans text-[15px] leading-relaxed"
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{
                    duration: reduceMotion ? 0.2 : 0.6,
                    delay: reduceMotion ? 0 : 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {content.categoryPrompt}
                </motion.p>
              </div>

              <div
                role="radiogroup"
                aria-labelledby="calculator-category-prompt"
                className="sp-estimator-options flex flex-col gap-4 p-1"
              >
                {content.options.map((option, index) => (
                  <OptionCard
                    key={option.id}
                    option={option}
                    name="estimator-category"
                    selected={selectedId === option.id}
                    onSelect={select}
                    index={index}
                  />
                ))}
              </div>

              <EstimateCta
                href={estimateHref}
                label={content.ctaLabel}
                hint={content.ctaHint}
                disabled={!canSubmit}
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
