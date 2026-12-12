import type { ButtonHTMLAttributes, ElementType, HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/shared/utils';

export type LiquidGlassVariant = 'default' | 'card' | 'nav' | 'button';

type LiquidGlassSharedProps = {
  variant?: LiquidGlassVariant;
  className?: string;
  children?: ReactNode;
};

const variantClass: Record<LiquidGlassVariant, string | undefined> = {
  default: undefined,
  card: 'liquid-glass-card',
  nav: 'liquid-glass-nav',
  button: 'liquid-glass-button',
};

export type LiquidGlassProps = LiquidGlassSharedProps &
  (
    | ({ as?: 'button' } & ButtonHTMLAttributes<HTMLButtonElement>)
    | ({
        as?: Exclude<ElementType, 'button'>;
      } & HTMLAttributes<HTMLElement>)
  );

export function LiquidGlass({
  as,
  variant = 'default',
  className,
  children,
  ...props
}: LiquidGlassProps) {
  const Comp: ElementType =
    as ?? (variant === 'button' ? 'button' : variant === 'nav' ? 'nav' : 'div');

  return (
    <Comp className={cn('liquid-glass', variantClass[variant], className)} {...props}>
      {children}
    </Comp>
  );
}
