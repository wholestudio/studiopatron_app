import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Vizag',
  description: 'Studio Patron interiors in Vizag.',
  path: routes.vizag,
});

export default function VizagPage() {
  return <PlaceholderPage title="Vizag" headingId="vizag-heading" />;
}
