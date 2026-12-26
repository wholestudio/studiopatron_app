import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Request a Quote',
  description: 'Request an interior quote.',
  path: routes.quote,
});

export default function RequestaQuotePage() {
  return <PlaceholderPage title="Request a Quote" headingId="quote-heading" />;
}
