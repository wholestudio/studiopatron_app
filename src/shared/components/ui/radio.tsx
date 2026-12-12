import type { InputHTMLAttributes } from 'react';

import { cn } from '@/shared/utils';

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'>;

export function Radio({ className, ...props }: RadioProps) {
  return <input type="radio" className={cn('sp-radio', className)} {...props} />;
}
