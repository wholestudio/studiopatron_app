import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Refer a Friend',
  description: 'Refer a friend to Studio Patron.',
  path: routes.refer,
});

export default function ReferaFriendPage() {
  return <PlaceholderPage title="Refer a Friend" headingId="refer-heading" />;
}
