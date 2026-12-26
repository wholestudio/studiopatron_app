import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Design Ideas',
  description: 'Design ideas for every room.',
  path: routes.designIdeas,
});

export default function DesignIdeasPage() {
  return <PlaceholderPage title="Design Ideas" headingId="design-ideas-heading" />;
}
