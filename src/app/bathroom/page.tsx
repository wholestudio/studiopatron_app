import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Bathroom',
  description: 'Bathroom interior designs.',
  path: routes.bathroom,
});

export default function BathroomPage() {
  return <PlaceholderPage title="Bathroom" headingId="bathroom-heading" />;
}
