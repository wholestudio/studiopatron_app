import Link from 'next/link';

import { Card, CardBody } from '@/shared/components/ui/card';
import { routes } from '@/shared/constants/routes';
import type { Product } from '@/shared/types/commerce';

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card>
      <div className="bg-linen aspect-[4/3]" aria-hidden="true" />
      <CardBody>
        <h3 className="font-display text-ink text-xl">
          <Link href={routes.product(product.slug)} className="hover:text-bronze">
            {product.title}
          </Link>
        </h3>
        {product.excerpt ? <p className="text-ink-muted text-sm">{product.excerpt}</p> : null}
      </CardBody>
    </Card>
  );
}
