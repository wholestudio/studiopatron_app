import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Hyderabad',
  description: 'Studio Patron interiors in Hyderabad.',
  path: routes.hyderabad,
});

export default function HyderabadPage() {
  return <PlaceholderPage title="Hyderabad" headingId="hyderabad-heading" />;
}
