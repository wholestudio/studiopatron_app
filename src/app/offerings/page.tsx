import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Offerings',
  description: 'Interior offerings from Studio Patron.',
  path: routes.offerings,
});

export default function OfferingsPage() {
  return <PlaceholderPage title="Offerings" headingId="offerings-heading" />;
}
