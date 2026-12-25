'use client';

import Link from 'next/link';

import { ArrowRightIcon } from '@/shared/components/icons';
import { cn } from '@/shared/utils/cn';

type EstimateCtaProps = {
  href: string;
  label: string;
  hint: string;
  disabled: boolean;
};

export function EstimateCta({ href, label, hint, disabled }: EstimateCtaProps) {
  const className = cn(
    'bg-ink text-cream group inline-flex h-14 w-full items-center justify-center gap-3 rounded-full font-sans text-[12px] font-medium tracking-[0.2em] uppercase transition-[background-color,transform,opacity] duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
    disabled
      ? 'pointer-events-none opacity-40'
      : 'hover:bg-ink/90 active:scale-[0.99]',
  );

  return (
    <div className="w-full">
      {disabled ? (
        <span className={className} aria-disabled="true">
          {label}
          <ArrowRightIcon className="size-4" />
        </span>
      ) : (
        <Link href={href} className={className}>
          {label}
          <ArrowRightIcon className="size-4 transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
        </Link>
      )}
      <p className="text-muted mt-3 m-0 text-center font-sans text-[12px] leading-snug">{hint}</p>
    </div>
  );
}
