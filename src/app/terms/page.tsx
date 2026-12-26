import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Terms & Conditions',
  description: 'Terms and conditions for Studio Patron.',
  path: routes.terms,
});

export default function TermsPage() {
  return <PlaceholderPage title="Terms & Conditions" headingId="terms-heading" />;
}
