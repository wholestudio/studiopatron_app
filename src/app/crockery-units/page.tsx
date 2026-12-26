import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Crockery Units',
  description: 'Display cabinets that keep dinnerware close and on show.',
  path: routes.crockeryUnits,
});

export default function CrockeryUnitsPage() {
  return <PlaceholderPage title="Crockery Units" headingId="crockery-units-heading" />;
}
