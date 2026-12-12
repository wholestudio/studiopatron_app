import type { SVGProps } from 'react';

import { cn } from '@/shared/utils';

type ArrowRightIconProps = SVGProps<SVGSVGElement>;

export function ArrowRightIcon({ className, ...props }: ArrowRightIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn('sp-icon-arrow-right', className)}
      {...props}
    >
      <path
        d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
