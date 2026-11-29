"use client";

import { useId, useState } from "react";

import { faqContent } from "@/app/(marketing)/home/content/faq";
import { Container, Panel, Section } from "@/shared/components/layout";
import { cn } from "@/shared/utils/cn";

type FaqSectionProps = {
  content?: typeof faqContent;
};

export function FaqSection({ content = faqContent }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const baseId = useId();

  return (
    <Section aria-labelledby="faq-heading">
      <Container>
        <Panel>
        <div className="mx-auto flex w-full max-w-[var(--marketing-faq-width)] flex-col items-center gap-[var(--space-8)]">
          <h2
            id="faq-heading"
            className="type-section-title text-center font-[var(--font-weight-medium)] text-text-primary"
          >
            {content.title}
          </h2>

          <ul className="m-0 flex w-full list-none flex-col gap-[var(--space-8)] p-0">
            {content.items.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `${baseId}-${item.id}-panel`;
              const buttonId = `${baseId}-${item.id}-button`;

              return (
                <li key={item.id} className="w-full">
                  <div
                    className={cn(
                      "overflow-hidden border-[length:var(--marketing-faq-border)] border-solid border-white bg-surface-inverse text-text-inverse transition-[border-radius] duration-300",
                      isOpen
                        ? "rounded-[var(--space-5)]"
                        : "rounded-[var(--radius-full)]",
                    )}
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-[var(--space-4)] px-[var(--space-8)] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                      style={{ minHeight: "var(--marketing-faq-item-height)" }}
                    >
                      <span className="font-display text-[length:var(--type-heading-4-size)] font-[var(--font-weight-regular)] leading-[var(--type-heading-4-line-height)] text-text-inverse">
                        {item.question}
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          "shrink-0 text-[22px] leading-none transition-transform duration-300 motion-reduce:transition-none",
                          isOpen && "rotate-45",
                        )}
                      >
                        +
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      className={cn(
                        "grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none",
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-[var(--space-8)] pb-[var(--space-6)] font-sans text-[length:var(--type-body-size)] font-[var(--font-weight-light)] leading-[var(--type-body-line-height)] text-text-inverse-secondary">
                          {item.answer}
                        </p>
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
