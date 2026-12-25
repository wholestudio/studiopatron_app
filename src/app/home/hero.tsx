import Image from 'next/image';
import Link from 'next/link';

import { Section } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';
import type { MediaImage } from '@/shared/types/media';

import '@/shared/styles/hero.css';

type HeroProps = {
  title?: string;
  description?: string;
  ctaLabel?: string;
  image?: MediaImage;
};

const defaultTitle = 'Not Just Interiors. A Complete Home Transformation';
const defaultDescription =
  'From design and material selection to execution, installation and final detailing, we take care of the entire journey—and keep you informed along the way.';
const defaultCtaLabel = 'Book a consultation';

const defaultImage: MediaImage = {
  src: '/images/hero/new-hero.jpg',
  alt: 'Family relaxing together on a sofa in a bright, modern living room and kitchen',
};

function HeroMedia({ image }: { image: MediaImage }) {
  return (
    <div className="sp-hero-media">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        sizes="100vw"
        className="sp-hero-image"
      />
      <div className="sp-hero-scrim" aria-hidden="true" />
    </div>
  );
}

function HeroContent({
  title,
  description,
  ctaLabel,
}: {
  title: string;
  description: string;
  ctaLabel: string;
}) {
  return (
    <div className="sp-hero-content">
      <div className="sp-hero-inner">
        <h1 id="hero-heading" className="sp-hero-title">
          {title}
        </h1>
        <p className="sp-hero-description">{description}</p>
        <Link href={routes.contact} className="sp-button sp-button--primary sp-button--lg">
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}

export function Hero({
  title = defaultTitle,
  description = defaultDescription,
  ctaLabel = defaultCtaLabel,
  image = defaultImage,
}: HeroProps) {
  return (
    <Section aria-labelledby="hero-heading" className="sp-hero">
      <HeroMedia image={image} />
      <HeroContent title={title} description={description} ctaLabel={ctaLabel} />
    </Section>
  );
}
