import Image from 'next/image';
import Link from 'next/link';

import { feelLikeYouContent } from './content/feel-like-you';
import { Container, Panel, Section } from '@/shared/components/layout';
import { SmoothCorners } from '@/shared/components/ui';
import { routes } from '@/shared/constants/routes';

import '@/shared/styles/feel-like-you-section.css';

type FeelLikeYouSectionProps = {
  content?: typeof feelLikeYouContent;
};

export function FeelLikeYouSection({ content = feelLikeYouContent }: FeelLikeYouSectionProps) {
  return (
    <Section className="sp-fly" aria-labelledby="feel-like-you-heading">
      <Container>
        <Panel className="!p-0">
          <div className="sp-fly-layout">
            <SmoothCorners className="sp-fly-media">
              <div className="sp-fly-image">
                <Image
                  src={content.image.src}
                  alt={content.image.alt}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1280px) 100vw, 1440px"
                  loading="lazy"
                />
              </div>

              <div className="sp-fly-content">
                <div className="sp-fly-inner">
                  <h2 id="feel-like-you-heading" className="sp-fly-title">
                    <span className="sp-fly-title-line">{content.lineOne}</span>
                    <span>{content.lineTwo}</span>
                  </h2>

                  <Link href={routes.contact} className="sp-fly-cta">
                    {content.ctaLabel}
                  </Link>
                </div>
              </div>
            </SmoothCorners>
          </div>
        </Panel>
      </Container>
    </Section>
  );
}
