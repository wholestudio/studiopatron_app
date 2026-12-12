import { queryOptions } from '@tanstack/react-query';

import { getProductDetailPage, getProductListPage } from '@/features/products/services';
import { queryKeys } from '@/infra/query/keys';
import type { ListQuery } from '@/shared/types/api';

export function productsQueryOptions(query?: ListQuery) {
  return queryOptions({
    queryKey: queryKeys.products.list(query),
    queryFn: () => getProductListPage(query),
  });
}

export function productQueryOptions(slug: string) {
  return queryOptions({
    queryKey: queryKeys.products.detail(slug),
    queryFn: () => getProductDetailPage(slug),
  });
}
