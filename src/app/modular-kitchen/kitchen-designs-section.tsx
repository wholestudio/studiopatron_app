import { Suspense, type ReactNode } from 'react';

import { KitchenCatalog } from './kitchen-catalog';

export function KitchenDesignsSection({ children }: { children?: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <KitchenCatalog>{children}</KitchenCatalog>
    </Suspense>
  );
}
