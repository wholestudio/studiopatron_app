import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/shared/utils';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
};

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'sp-button--primary',
  secondary: 'sp-button--secondary',
  accent: 'sp-button--accent',
  ghost: 'sp-button--ghost',
};

const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'sp-button--sm',
  md: 'sp-button--md',
  lg: 'sp-button--lg',
  xl: 'sp-button--xl',
};

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  type = 'button',
  icon,
  iconPosition = 'start',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn('sp-button', variants[variant], sizes[size], className)}
      {...props}
    >
      {icon && iconPosition === 'start' ? icon : null}
      {children}
      {icon && iconPosition === 'end' ? icon : null}
    </button>
  );
}
