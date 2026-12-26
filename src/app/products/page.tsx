import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Products',
  description: 'Studio Patron products.',
  path: routes.products,
});

export default function ProductsPage() {
  return <PlaceholderPage title="Products" headingId="products-heading" />;
}
