import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Wardrobe',
  description: 'Sliding and hinged wardrobes with smart storage inside.',
  path: routes.wardrobe,
});

export default function WardrobePage() {
  return <PlaceholderPage title="Wardrobe" headingId="wardrobe-heading" />;
}
