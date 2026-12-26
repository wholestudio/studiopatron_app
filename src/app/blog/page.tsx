import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Journal',
  description: 'Studio Patron journal.',
  path: routes.blog,
});

export default function JournalPage() {
  return <PlaceholderPage title="Journal" headingId="blog-heading" />;
}
