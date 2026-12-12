import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/shared/utils';

export type PageContainerProps = ComponentPropsWithoutRef<'div'>;

export function Container({ className, ...props }: PageContainerProps) {
  return <div className={cn('sp-page-container', className)} {...props} />;
}
