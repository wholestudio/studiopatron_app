import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'How it Works',
  description: 'How Studio Patron designs and delivers interiors.',
  path: routes.howItWorks,
});

export default function HowitWorksPage() {
  return <PlaceholderPage title="How it Works" headingId="how-it-works-heading" />;
}
