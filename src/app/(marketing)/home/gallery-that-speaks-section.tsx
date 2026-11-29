"use client";

import { useMemo, useState } from "react";

import { InteractiveGrid } from "@/shared/components/interactive-grid";
import { Container, Panel, Section } from "@/shared/components/layout";
import { cn } from "@/shared/utils";

const filters = ["All", "Kitchen", "Living", "Bedroom", "Bath"] as const;

const galleryImages = [
  "/images/Gallery/image-1.png",
  "/images/Gallery/image-2.png",
  "/images/Gallery/img-3.png",
  "/images/Gallery/img-4.png",
  "/images/Gallery/img-5.png",
  "/images/Gallery/img-6.png",
  "/images/Gallery/img-7.png",
  "/images/Gallery/img-8.png",
  "/images/Gallery/img-9.png",
  "/images/Gallery/img-10.png",
  "/images/Gallery/image-1.png",
  "/images/Gallery/image-2.png",
] as const;

export function GalleryThatSpeaksSection() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const items = useMemo(
    () =>
      galleryImages.map((src, index) => ({
        id: `gallery-${index}`,
        src,
        alt: `Gallery interior ${index + 1}`,
      })),
    [],
  );

  return (
    <Section className="pt-0">
      <Container>
        <div className="mx-auto flex w-full flex-col items-center gap-[var(--space-8)]">
          <div className="flex flex-col items-center gap-[var(--space-4)] text-center">
            <p className="type-eyebrow text-text-primary">Our Gallery</p>
            <div className="w-full max-w-[724px]">
              <h2 className="type-section-title">Gallery That Speaks</h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-[var(--space-5)]">
            {filters.map((filter) => {
              const selected = active === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActive(filter)}
                  className={cn(
                    "sp-button inline-flex h-[41px] w-[189px] items-center justify-center gap-[var(--button-gap)] rounded-[var(--radius-button)] px-4 py-3",
                    selected ? "sp-button--primary" : "sp-button--secondary",
                  )}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <InteractiveGrid
            items={items}
            columns={6}
            expandedSpan={3}
            defaultExpandedIndex={null}
            gap="var(--space-5)"
            enableHoverExpansion
            responsive
          />
        </div>
      </Container>
    </Section>
  );
}
