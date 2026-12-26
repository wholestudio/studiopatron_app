import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact Us',
  description: 'Contact Studio Patron.',
  path: routes.contact,
});

export default function ContactUsPage() {
  return <PlaceholderPage title="Contact Us" headingId="contact-heading" />;
}
