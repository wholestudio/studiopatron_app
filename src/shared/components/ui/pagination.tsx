import Link from 'next/link';

import { cn } from '@/shared/utils';

type PaginationProps = {
  page: number;
  pageCount: number;
  hrefForPage: (page: number) => string;
  className?: string;
};

export function Pagination({ page, pageCount, hrefForPage, className }: PaginationProps) {
  if (pageCount <= 1) {
    return null;
  }

  const previous = page > 1 ? hrefForPage(page - 1) : undefined;
  const next = page < pageCount ? hrefForPage(page + 1) : undefined;

  return (
    <nav
      aria-label="Pagination"
      className={cn('flex items-center justify-center gap-4', className)}
    >
      {previous ? (
        <Link href={previous} className="text-ink text-sm hover:underline">
          Previous
        </Link>
      ) : (
        <span className="text-stone text-sm">Previous</span>
      )}
      <p className="text-ink-muted text-sm">
        Page {page} of {pageCount}
      </p>
      {next ? (
        <Link href={next} className="text-ink text-sm hover:underline">
          Next
        </Link>
      ) : (
        <span className="text-stone text-sm">Next</span>
      )}
    </nav>
  );
}
