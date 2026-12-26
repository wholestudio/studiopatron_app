import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Price Calculator',
  description: 'Estimate the cost of your interior project.',
  path: routes.calculator,
});

export default function PriceCalculatorPage() {
  return <PlaceholderPage title="Price Calculator" headingId="calculator-heading" />;
}
