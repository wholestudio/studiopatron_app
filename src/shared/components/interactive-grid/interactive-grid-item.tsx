'use client';

import Image from 'next/image';
import type { CSSProperties, KeyboardEvent } from 'react';

import { cn } from '@/shared/utils';

import type { GridPlacement } from './layout';

export type InteractiveGridItemData = {
  id: string;
  src: string;
  alt?: string;
};

type InteractiveGridItemProps = {
  item: InteractiveGridItemData;
  placement: GridPlacement;
  expanded: boolean;

  collapsing?: boolean;
  interactive: boolean;
  sizes: string;
  onActivate: () => void;
};

export function InteractiveGridItem({
  item,
  placement,
  expanded,
  collapsing = false,
  interactive,
  sizes,
  onActivate,
}: InteractiveGridItemProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLLIElement>) {
    if (!interactive) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onActivate();
    }
  }

  return (
    <li
      className={cn(
        'sp-interactive-grid__item',
        expanded && 'sp-interactive-grid__item--expanded',
        collapsing && 'sp-interactive-grid__item--collapsing',
      )}
      style={
        {
          gridColumn: placement.columnStart,
          gridRow: placement.rowStart,
          '--ig-expand-shift': placement.expandShift,
        } as CSSProperties
      }
      tabIndex={interactive ? 0 : undefined}
      onMouseEnter={interactive ? onActivate : undefined}
      onFocus={interactive ? onActivate : undefined}
      onKeyDown={handleKeyDown}
      onClick={interactive ? onActivate : undefined}
    >
      <div className="sp-interactive-grid__frame">
        <div className="sp-interactive-grid__media-fill">
          <Image
            src={item.src}
            alt={item.alt ?? ''}
            fill
            sizes={sizes}
            className="sp-interactive-grid__media"
          />
        </div>
      </div>
    </li>
  );
}
