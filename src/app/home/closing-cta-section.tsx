import Image from 'next/image';
import Link from 'next/link';

import { closingCtaContent } from './content/closing-cta';
import { routes } from '@/shared/constants/routes';

import '@/shared/styles/closing-cta-section.css';

type ClosingCtaSectionProps = {
  content?: typeof closingCtaContent;
};

export function ClosingCtaSection({ content = closingCtaContent }: ClosingCtaSectionProps) {
  return (
    <section aria-labelledby="closing-cta-heading" className="sp-closing-cta">
      <Image
        src={content.image.src}
        alt={content.image.alt}
        fill
        className="object-cover object-left"
        sizes="100vw"
        loading="lazy"
        priority={false}
      />

      <div className="sp-closing-cta__content">
        <div className="sp-closing-cta__inner">
          <Link href={routes.contact} className="sp-closing-cta__button">
            {content.ctaLabel}
          </Link>
          <h2 id="closing-cta-heading" className="sp-closing-cta__headline">
            {content.headline}
          </h2>
        </div>
      </div>
    </section>
  );
}
