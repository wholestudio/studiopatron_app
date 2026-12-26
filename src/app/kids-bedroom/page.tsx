import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Kids Bedroom',
  description: 'Playful rooms with study corners that grow with them.',
  path: routes.kidsBedroom,
});

export default function KidsBedroomPage() {
  return <PlaceholderPage title="Kids Bedroom" headingId="kids-bedroom-heading" />;
}
