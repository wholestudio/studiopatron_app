import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Living Room',
  description: 'TV units, seating and decor for the room you live in most.',
  path: routes.livingRoom,
});

export default function LivingRoomPage() {
  return <PlaceholderPage title="Living Room" headingId="living-room-heading" />;
}
