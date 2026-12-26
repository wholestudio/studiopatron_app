import Image from 'next/image';

import { modularKitchenHeroContent } from './content/hero';
import { Section } from '@/shared/components/layout';
import type { MediaImage } from '@/shared/types/media';

import '@/shared/styles/modular-kitchen-hero.css';

type ModularKitchenHeroSectionProps = {
  content?: typeof modularKitchenHeroContent;
};

function SideCard({ image }: { image: MediaImage }) {
  return (
    <li className="sp-mk-hero__card">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 1280px) 12vw, (min-width: 768px) 14vw, 50vw"
        className="sp-mk-hero__image"
      />
    </li>
  );
}

export function ModularKitchenHeroSection({
  content = modularKitchenHeroContent,
}: ModularKitchenHeroSectionProps) {
  const [first, second, third, fourth] = content.sideImages;

  return (
    <Section aria-labelledby="mk-hero-heading" className="sp-mk-hero">
      <div className="sp-mk-hero__inner">
        <div className="sp-mk-hero__copy">
          <h1 id="mk-hero-heading" className="sp-mk-hero__title">
            <span className="sp-mk-hero__line">{content.titleLines[0]}</span>{' '}
            <span className="sp-mk-hero__line">{content.titleLines[1]}</span>
          </h1>
          <p className="sp-mk-hero__description">
            <span className="sp-mk-hero__line">{content.descriptionLines[0]}</span>{' '}
            <span className="sp-mk-hero__line">{content.descriptionLines[1]}</span>
          </p>
        </div>

        <ul className="sp-mk-hero__gallery">
          <SideCard image={first} />
          <SideCard image={second} />
          <li className="sp-mk-hero__card sp-mk-hero__card--featured">
            <Image
              src={content.featured.src}
              alt={content.featured.alt}
              fill
              priority
              unoptimized
              sizes="(min-width: 768px) 50vw, 100vw"
              className="sp-mk-hero__image"
            />
          </li>
          <SideCard image={third} />
          <SideCard image={fourth} />
        </ul>
      </div>
    </Section>
  );
}
