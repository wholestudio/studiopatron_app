'use client';

import { useMemo, useState } from 'react';

import { InteractiveGrid } from '@/shared/components/interactive-grid';
import { Container, Panel, Section } from '@/shared/components/layout';
import { SectionHeader } from '@/shared/components/section-header';
import { Button } from '@/shared/components/ui/button';

import '@/shared/styles/gallery-that-speaks.css';

const filters = [
  'All of Our Works',
  'Living Room Interior',
  'Bedroom Interior',
  'Kids Bedroom Interior',
] as const;

const galleryImages = [
  '/images/Gallery/image-1.png',
  '/images/Gallery/image-2.png',
  '/images/Gallery/img-3.png',
  '/images/Gallery/img-4.png',
  '/images/Gallery/img-5.png',
  '/images/Gallery/img-6.png',
  '/images/Gallery/img-7.png',
  '/images/Gallery/img-8.png',
  '/images/Gallery/img-9.png',
  '/images/Gallery/img-10.png',
  '/images/Gallery/image-1.png',
  '/images/Gallery/image-2.png',
] as const;

export function GalleryThatSpeaksSection() {
  const [active, setActive] = useState<(typeof filters)[number]>('All of Our Works');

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
    <Section className="sp-gts" aria-labelledby="gallery-that-speaks-heading">
      <Container>
        <Panel>
          <div className="sp-gts-layout">
            <div className="sp-gts-chrome">
              <SectionHeader
                title="Gallery That Speaks"
                titleId="gallery-that-speaks-heading"
                maxWidth="45.25rem"
                contentGap={false}
              />

              <div className="sp-gallery-filters flex flex-wrap items-center justify-center gap-[var(--space-5)]">
                {filters.map((filter) => {
                  const selected = active === filter;
                  return (
                    <Button
                      key={filter}
                      variant="secondary"
                      size="md"
                      className="sp-gallery-filter"
                      aria-pressed={selected}
                      onClick={() => setActive(filter)}
                    >
                      {filter}
                    </Button>
                  );
                })}
              </div>
            </div>

            <div className="sp-gts-stage">
              <InteractiveGrid
                className="sp-gts-grid"
                items={items}
                columns={6}
                expandedSpan={3}
                defaultExpandedIndex={0}
                gap="var(--space-5)"
                enableHoverExpansion
                responsive
                sizes="(min-width: 1280px) 16vw, (min-width: 768px) 30vw, 50vw"
              />
            </div>
          </div>
        </Panel>
      </Container>
    </Section>
  );
}
