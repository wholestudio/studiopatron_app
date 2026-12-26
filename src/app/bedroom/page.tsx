import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Bedroom',
  description: 'Bedroom interior designs.',
  path: routes.bedroom,
});

export default function BedroomPage() {
  return <PlaceholderPage title="Bedroom" headingId="bedroom-heading" />;
}
