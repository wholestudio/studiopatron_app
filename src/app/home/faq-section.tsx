'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState, type TransitionEvent } from 'react';

import { faqContent } from './content/faq';
import { Container, Panel, Section } from '@/shared/components/layout';
import { SectionHeader } from '@/shared/components/section-header';
import { cn } from '@/shared/utils/cn';

import '@/shared/styles/faq-section.css';

type FaqSectionProps = {
  content?: typeof faqContent;
};

export function FaqSection({ content = faqContent }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [softRadiusIds, setSoftRadiusIds] = useState<ReadonlySet<string>>(() => new Set());
  const openIdRef = useRef<string | null>(null);
  const baseId = useId();

  useEffect(() => {
    openIdRef.current = openId;
  }, [openId]);

  function releaseSoftRadius(id: string) {
    if (openIdRef.current === id) return;
    setSoftRadiusIds((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }

  function toggleItem(id: string) {
    if (openId === id) {
      setOpenId(null);
      window.setTimeout(() => releaseSoftRadius(id), 520);
      return;
    }

    setSoftRadiusIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setOpenId(id);
  }

  function handlePanelTransitionEnd(id: string, event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== 'grid-template-rows') return;
    releaseSoftRadius(id);
  }

  return (
    <Section aria-labelledby="faq-heading">
      <Container>
        <Panel>
          <div className="mx-auto flex w-full max-w-[var(--marketing-faq-width)] flex-col items-center">
            <SectionHeader title={content.title} titleId="faq-heading" />

            <ul className="m-0 flex w-full list-none flex-col gap-[var(--space-5)] p-0">
              {content.items.map((item) => {
                const isOpen = openId === item.id;
                const useOpenRadius = isOpen || softRadiusIds.has(item.id);
                const panelId = `${baseId}-${item.id}-panel`;
                const buttonId = `${baseId}-${item.id}-button`;
                const hasIllustration = Boolean(item.illustration);

                return (
                  <li key={item.id} className="w-full">
                    <div
                      className={cn(
                        'bg-surface-inverse text-text-inverse overflow-hidden border-[length:var(--marketing-faq-border)] border-solid border-white',
                        useOpenRadius
                          ? 'rounded-[var(--marketing-faq-open-radius)]'
                          : 'rounded-[var(--radius-full)]',
                      )}
                    >
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="sp-faq-trigger focus-visible:outline-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      >
                        <span className="font-display text-text-inverse text-[length:var(--type-heading-4-size)] leading-[var(--type-heading-4-line-height)] font-[var(--font-weight-regular)]">
                          {item.question}
                        </span>
                        <Image
                          src={isOpen ? '/icons/chevron-up.png' : '/icons/chevron-down.png'}
                          alt=""
                          width={24}
                          height={24}
                          aria-hidden
                          className="sp-faq-trigger__icon"
                        />
                      </button>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        aria-hidden={!isOpen}
                        onTransitionEnd={(event) => handlePanelTransitionEnd(item.id, event)}
                        className={cn(
                          'grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                        )}
                      >
                        <div className="min-h-0 overflow-hidden">
                          <div
                            className={cn(
                              'flex w-full flex-col gap-[var(--marketing-faq-body-gap)] px-[var(--marketing-faq-panel-pad-x)] pb-[var(--marketing-faq-panel-pad-bottom)] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                              isOpen ? 'opacity-100' : 'opacity-0',
                              hasIllustration && 'md:flex-row md:items-center',
                            )}
                          >
                            {item.illustration ? (
                              <div className="sp-faq-illustration">
                                <Image
                                  src={item.illustration.src}
                                  alt={item.illustration.alt}
                                  width={item.illustration.width}
                                  height={item.illustration.height}
                                  className="sp-faq-illustration__img"
                                />
                              </div>
                            ) : null}

                            <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-4)]">
                              {item.answer.map((paragraph) => (
                                <p
                                  key={paragraph}
                                  className="m-0 font-sans text-[length:var(--type-body-size)] font-[var(--font-weight-light)] leading-[var(--type-body-line-height)] text-text-inverse-secondary"
                                >
                                  {paragraph}
                                </p>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Panel>
      </Container>
    </Section>
  );
}
