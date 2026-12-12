import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { BrandsSection } from './home/brands-section';
import { CalculatorSection } from './home/calculator-section';
import { ClientTestimonialSection } from './home/client-testimonial-section';
import { ClosingCtaSection } from './home/closing-cta-section';
import { ExperienceSection } from './home/experience-section';
import { FaqSection } from './home/faq-section';
import { FeelLikeYouSection } from './home/feel-like-you-section';
import { GalleryThatSpeaksSection } from './home/gallery-that-speaks-section';
import { Hero } from './home/hero';
import { HomeInteriorsShowcase } from './home/Inspiration';
import { HowWeWorkSection } from './home/how-we-work-section';
import { InteriorsSection } from './home/interiors-section';
import { WhyHomeownersSection } from './home/why-homeowners-section';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  path: routes.home,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandsSection />
      <InteriorsSection />
      <FeelLikeYouSection />
      <HomeInteriorsShowcase />
      <CalculatorSection />
      <GalleryThatSpeaksSection />
      <ExperienceSection />
      <HowWeWorkSection />
      <WhyHomeownersSection />
      <ClientTestimonialSection />
      <FaqSection />
      <ClosingCtaSection />
    </>
  );
}
