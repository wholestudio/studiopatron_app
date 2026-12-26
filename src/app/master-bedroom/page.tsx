import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Master Bedroom',
  description: 'Calm bedrooms with beds, side tables and storage.',
  path: routes.masterBedroom,
});

export default function MasterBedroomPage() {
  return <PlaceholderPage title="Master Bedroom" headingId="master-bedroom-heading" />;
}
