import Image from 'next/image';
import Link from 'next/link';

import { readyToBeginContent } from './content/ready-to-begin';
import { Panel, Section } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

import '@/shared/styles/ready-to-begin-section.css';

type ReadyToBeginSectionProps = {
  content?: typeof readyToBeginContent;
};

export function ReadyToBeginSection({
  content = readyToBeginContent,
}: ReadyToBeginSectionProps) {
  return (
    <Section
      id="ready-to-begin"
      aria-labelledby="ready-to-begin-heading"
      className="sp-rdb"
    >
      <Panel>
        <div className="sp-rdb__banner">
          <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            sizes="(min-width: 1280px) calc(100vw - 15rem), (min-width: 768px) calc(100vw - 5rem), calc(100vw - 2.5rem)"
            className="sp-rdb__image"
          />
          <div className="sp-rdb__content">
            <div className="sp-rdb__copy">
              <p className="sp-rdb__eyebrow">{content.eyebrow}</p>
              <h2 id="ready-to-begin-heading" className="sp-rdb__headline">
                {content.headline}
              </h2>
              <p className="sp-rdb__description">{content.description}</p>
            </div>
            <Link
              href={routes.contact}
              className="sp-button sp-button--primary sp-button--lg sp-rdb__cta"
            >
              {content.ctaLabel}
            </Link>
          </div>
        </div>
      </Panel>
    </Section>
  );
}
