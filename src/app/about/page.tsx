import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'About Us',
  description: 'About Studio Patron.',
  path: routes.about,
});

export default function AboutUsPage() {
  return <PlaceholderPage title="About Us" headingId="about-heading" />;
}
