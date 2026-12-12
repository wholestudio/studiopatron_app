'use client';

import Image from 'next/image';
import { useState, type CSSProperties } from 'react';

import { Container, Panel, Section } from '@/shared/components/layout';
import { SectionHeader } from '@/shared/components/section-header';
import {
  SegmentedControl,
  segmentedPanelId,
  segmentedTabId,
} from '@/shared/components/ui/segmented-control';

import '@/shared/styles/brands-section.css';

import { brandsContent, type BrandLogo } from './content/brands';

type BrandsSectionProps = {
  content?: typeof brandsContent;
};

const ID_PREFIX = 'brands';

function BrandLogoCell({ brand }: { brand: BrandLogo }) {
  const crop = brand.crop ?? { x: 0, y: 0, width: brand.width, height: brand.height };

  const frameStyle = { '--logo-ratio': crop.width / crop.height } as CSSProperties;
  const imageStyle: CSSProperties = {
    left: `${(-crop.x / crop.width) * 100}%`,
    top: `${(-crop.y / crop.height) * 100}%`,
    width: `${(brand.width / crop.width) * 100}%`,
  };

  return (
    <div className="flex h-[var(--marketing-brands-card-height)] w-full items-center justify-center p-[var(--space-4)]">
      <div className="sp-brand-logo" style={frameStyle}>
        <Image
          src={brand.src}
          alt={brand.name}
          width={brand.width}
          height={brand.height}
          sizes="12rem"
          className="sp-brand-logo__img"
          style={imageStyle}
        />
      </div>
    </div>
  );
}

export function BrandsSection({ content = brandsContent }: BrandsSectionProps) {
  const [activeId, setActiveId] = useState(content.categories[0].id);
  const activeCategory =
    content.categories.find((category) => category.id === activeId) ?? content.categories[0];

  return (
    <Section
      aria-labelledby="brands-heading"
      className="sp-brands pt-[var(--layout-gap-y)]"
    >
      <Container>
        <Panel>
          <div className="sp-brands__shell @container mx-auto flex w-full max-w-[var(--marketing-brands-width)] flex-col items-center">
            <SectionHeader
              title={content.title}
              subtitle={content.description}
              subtitleVariant="body"
              titleId="brands-heading"
              maxWidth="40.8125rem"
            />

            <div className="sp-brands__body flex w-full flex-col items-center gap-[var(--section-header-to-content)]">
              <SegmentedControl
                className="sp-brands__tabs"
                options={content.categories.map((category) => ({
                  value: category.id,
                  label: category.label,
                }))}
                value={activeId}
                onValueChange={setActiveId}
                ariaLabel={content.categoryAriaLabel}
                idPrefix={ID_PREFIX}
              />

              <div
                role="tabpanel"
                id={segmentedPanelId(ID_PREFIX, activeCategory.id)}
                aria-labelledby={segmentedTabId(ID_PREFIX, activeCategory.id)}
                className="w-full"
              >
                <ul className="sp-brands__grid m-0 grid w-full list-none grid-cols-2 gap-x-[var(--space-5)] gap-y-[var(--space-8)] p-0 @2xl:grid-cols-4 @4xl:gap-x-[var(--marketing-brands-col-gap)]">
                  {activeCategory.logos.map((brand) => (
                    <li key={brand.id}>
                      <BrandLogoCell brand={brand} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Panel>
      </Container>
    </Section>
  );
}
