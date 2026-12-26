import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { routes } from '@/shared/constants/routes';
import { ModularKitchenHeroSection } from './hero-section';
import { KitchenDesignsSection } from './kitchen-designs-section';
import { KitchensInMotionSection } from './kitchens-in-motion-section';
import { ReadyToBeginSection } from './ready-to-begin-section';

export const metadata: Metadata = createPageMetadata({
  title: 'Modular Kitchen',
  description:
    'Beautifully crafted modular kitchens with smart storage, thoughtful layouts and timeless aesthetics.',
  path: routes.modularKitchen,
});

export default function ModularKitchenPage() {
  return (
    <>
      <ModularKitchenHeroSection />
      <KitchenDesignsSection>
        <ReadyToBeginSection />
      </KitchenDesignsSection>
      <KitchensInMotionSection />
    </>
  );
}
