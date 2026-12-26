import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Account',
  description: 'Your Studio Patron account.',
  path: routes.account,
});

export default function AccountPage() {
  return <PlaceholderPage title="Account" headingId="account-heading" />;
}
