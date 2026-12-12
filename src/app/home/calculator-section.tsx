'use client';

import Image from 'next/image';
import { useState } from 'react';

import { calculatorContent } from './content/calculator';
import { ArrowRightIcon } from '@/shared/components/icons';
import { Container, Panel, Section } from '@/shared/components/layout';
import { Button } from '@/shared/components/ui';

import '@/shared/styles/calculator-section.css';

type CalculatorSectionProps = {
  content?: typeof calculatorContent;
};

export function CalculatorSection({ content = calculatorContent }: CalculatorSectionProps) {
  const [activeId, setActiveId] = useState(content.categories[0]?.id ?? '');
  const activeCategory =
    content.categories.find((category) => category.id === activeId) ?? content.categories[0];

  return (
    <Section className="sp-calc" aria-label={content.title}>
      <Container>
        <Panel>
          <div className="sp-calc-layout">
            <div className="sp-calc-body">
              <div className="sp-calc-group" data-group="primary">
                <div className="sp-calc-sheet-meta">
                  <span className="sp-calc-sheet-brand">{content.previewBrand}</span>
                  <span className="sp-calc-sheet-label">{content.previewSheet}</span>
                </div>

                <div className="sp-calc-preview">
                  <Image
                    key={activeCategory?.id ?? 'preview'}
                    src={activeCategory?.imageSrc ?? content.previewImageSrc}
                    alt={
                      activeCategory?.imageAlt || activeCategory?.label || content.previewImageAlt
                    }
                    width={1177}
                    height={820}
                    sizes="(max-width: 1280px) 50vw, 40vw"
                    className="sp-calc-preview-image"
                    priority
                  />
                </div>

                <div className="sp-calc-sheet-copy">
                  <p className="sp-calc-sheet-title">
                    {activeCategory?.label ?? content.previewTitle}
                  </p>
                  <p className="sp-calc-sheet-caption">
                    {content.previewCaptionLead}
                    <em>{content.previewCaptionEmphasis}</em>
                  </p>
                </div>
              </div>
              <div className="sp-calc-group" data-group="secondary">
                <h3
                  id="calculator-estimate-heading"
                  className="sp-calc-estimate-title type-heading-3 text-text-primary m-0 w-full font-[var(--font-weight-regular)]"
                >
                  {content.estimateTitle}
                </h3>

                <div className="sp-calc-category-block">
                  <p
                    id="calculator-category-prompt"
                    className="sp-calc-category-heading type-body text-text-primary m-0"
                  >
                    {content.categoryPrompt}
                  </p>
                  <div
                    className="sp-calc-actions"
                    role="group"
                    aria-labelledby="calculator-category-prompt"
                  >
                    {content.categories.map((category) => {
                      const isActive = category.id === activeCategory?.id;

                      return (
                        <div key={category.id} className="sp-calc-action-wrap">
                          <Button
                            type="button"
                            variant="secondary"
                            size="xl"
                            className="sp-calc-action"
                            aria-pressed={isActive}
                            onClick={() => setActiveId(category.id)}
                            icon={
                              <Image
                                src={category.imageSrc}
                                alt={category.imageAlt}
                                width={56}
                                height={56}
                                className="sp-calc-action-thumb"
                              />
                            }
                          >
                            <span className="sp-calc-action-copy">
                              <span className="sp-calc-action-title">{category.label}</span>
                              {category.description ? (
                                <span className="sp-calc-action-subtitle">
                                  {category.description}
                                </span>
                              ) : null}
                            </span>
                          </Button>
                          <span
                            className="sp-calc-action-indicator"
                            data-checked={isActive ? 'true' : 'false'}
                            aria-hidden="true"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  className="sp-calc-cta"
                  icon={<ArrowRightIcon />}
                  iconPosition="end"
                >
                  {content.ctaLabel}
                </Button>
              </div>
            </div>
          </div>
        </Panel>
      </Container>
    </Section>
  );
}
