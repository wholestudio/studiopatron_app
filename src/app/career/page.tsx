import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Career',
  description: 'Careers at Studio Patron.',
  path: routes.career,
});

export default function CareerPage() {
  return <PlaceholderPage title="Career" headingId="career-heading" />;
}
