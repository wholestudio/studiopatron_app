import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Services',
  description: 'Studio Patron services.',
  path: routes.services,
});

export default function ServicesPage() {
  return <PlaceholderPage title="Services" headingId="services-heading" />;
}
