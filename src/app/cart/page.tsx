import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Cart',
  description: 'Your cart.',
  path: routes.cart,
});

export default function CartPage() {
  return <PlaceholderPage title="Cart" headingId="cart-heading" />;
}
