import type { Metadata } from "next";

import { BrandsSection } from "./home/brands-section";
import { ClientTestimonialSection } from "./home/client-testimonial-section";
import { ClosingCtaSection } from "./home/closing-cta-section";
import { ExperienceSection } from "./home/experience-section";
import { FaqSection } from "./home/faq-section";
import { FeelLikeYouSection } from "./home/feel-like-you-section";
import { GalleryThatSpeaksSection } from "./home/gallery-that-speaks-section";
import { Hero } from "./home/hero";
import { HomeInteriorsShowcase } from "./home/home-interiors-showcase";
import { HowWeWorkSection } from "./home/how-we-work-section";
import { InteriorsSection } from "./home/interiors-section";
import { WhyHomeownersSection } from "./home/why-homeowners-section";
import { routes } from "@/shared/constants/routes";
import { createPageMetadata } from "@/infra/seo";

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
