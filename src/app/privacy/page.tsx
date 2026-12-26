import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Privacy',
  description: 'Privacy policy for Studio Patron.',
  path: routes.privacy,
});

export default function PrivacyPage() {
  return <PlaceholderPage title="Privacy" headingId="privacy-heading" />;
}
