'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
} from 'react';

import { cn } from '@/shared/utils';

import './interactive-grid.css';
import { InteractiveGridItem, type InteractiveGridItemData } from './interactive-grid-item';
import { computeGridPlacements } from './layout';

const HOVER_DELAY_MS = 40;

const MOTION_MS = 520;

export type InteractiveGridProps = {
  items: InteractiveGridItemData[];
  columns?: number;
  expandedSpan?: number;

  defaultExpandedIndex?: number | null;

  gap?: string;
  enableHoverExpansion?: boolean;

  responsive?: boolean;
  className?: string;
  sizes?: string;
};

function useFinePointer() {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setFine(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  return fine;
}

function useResponsiveColumns(desktopColumns: number, enabled: boolean) {
  const [mediaColumns, setMediaColumns] = useState(desktopColumns);

  useEffect(() => {
    if (!enabled) return;

    const desktop = window.matchMedia('(min-width: 1280px)');
    const tablet = window.matchMedia('(min-width: 768px)');

    const sync = () => {
      if (desktop.matches) setMediaColumns(desktopColumns);
      else if (tablet.matches) setMediaColumns(Math.min(3, desktopColumns));
      else setMediaColumns(Math.min(2, desktopColumns));
    };

    sync();
    desktop.addEventListener('change', sync);
    tablet.addEventListener('change', sync);
    return () => {
      desktop.removeEventListener('change', sync);
      tablet.removeEventListener('change', sync);
    };
  }, [desktopColumns, enabled]);

  return enabled ? mediaColumns : desktopColumns;
}

function resolveExpandedIndex(
  activeIndex: number | null,
  defaultExpandedIndex: number | null,
  itemCount: number,
  expansionEnabled: boolean,
): number | null {
  if (itemCount === 0) return null;

  if (expansionEnabled && activeIndex !== null) {
    return Math.min(activeIndex, itemCount - 1);
  }

  if (defaultExpandedIndex === null) return null;
  return Math.min(defaultExpandedIndex, itemCount - 1);
}

export function InteractiveGrid({
  items,
  columns: columnsProp = 6,
  expandedSpan = 3,
  defaultExpandedIndex = null,
  gap = 'var(--space-5)',
  enableHoverExpansion = true,
  responsive = true,
  className,
  sizes = '(min-width: 1280px) 33vw, (min-width: 768px) 30vw, 50vw',
}: InteractiveGridProps) {
  const finePointer = useFinePointer();
  const columns = useResponsiveColumns(columnsProp, responsive);
  const expansionEnabled = enableHoverExpansion && columns >= expandedSpan;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [collapsingIndex, setCollapsingIndex] = useState<number | null>(null);
  const activeIndexRef = useRef<number | null>(null);
  const hoverTimer = useRef<number | null>(null);
  const collapseTimer = useRef<number | null>(null);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const beginCollapse = useCallback((index: number) => {
    if (collapseTimer.current !== null) window.clearTimeout(collapseTimer.current);
    setCollapsingIndex(index);
    collapseTimer.current = window.setTimeout(() => {
      setCollapsingIndex((current) => (current === index ? null : current));
      collapseTimer.current = null;
    }, MOTION_MS);
  }, []);

  const resolvedExpandedIndex = useMemo(
    () => resolveExpandedIndex(activeIndex, defaultExpandedIndex, items.length, expansionEnabled),
    [activeIndex, defaultExpandedIndex, expansionEnabled, items.length],
  );

  const placements = useMemo(
    () => computeGridPlacements(items.length, columns, expandedSpan, resolvedExpandedIndex),
    [items.length, columns, expandedSpan, resolvedExpandedIndex],
  );

  useEffect(() => {
    return () => {
      if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);
      if (collapseTimer.current !== null) window.clearTimeout(collapseTimer.current);
    };
  }, []);

  const activate = useCallback(
    (index: number) => {
      if (!expansionEnabled) return;
      if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);

      const current = activeIndexRef.current;
      if (current === index) return;

      if (current !== null) {
        beginCollapse(current);
        setActiveIndex(index);
        return;
      }

      hoverTimer.current = window.setTimeout(() => {
        setActiveIndex(index);
      }, HOVER_DELAY_MS);
    },
    [beginCollapse, expansionEnabled],
  );

  const clearExpansion = useCallback(() => {
    if (!finePointer) return;
    if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);
    const current = activeIndexRef.current;
    if (current !== null) beginCollapse(current);

    setActiveIndex(null);
  }, [beginCollapse, finePointer]);

  function handleGridBlur(event: FocusEvent<HTMLUListElement>) {
    if (!finePointer) return;
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);
    const current = activeIndexRef.current;
    if (current !== null) beginCollapse(current);
    setActiveIndex(null);
  }

  return (
    <ul
      className={cn('sp-interactive-grid', className)}
      style={
        {
          '--ig-columns': columns,
          '--ig-gap': gap,
          '--ig-expanded-span': expandedSpan,
        } as CSSProperties
      }
      data-ig-expansion={expansionEnabled ? 'on' : 'off'}
      onMouseLeave={expansionEnabled ? clearExpansion : undefined}
      onBlur={expansionEnabled ? handleGridBlur : undefined}
    >
      {items.map((item, index) => (
        <InteractiveGridItem
          key={item.id}
          item={item}
          placement={placements[index]!}
          expanded={index === resolvedExpandedIndex}
          collapsing={index === collapsingIndex && index !== resolvedExpandedIndex}
          interactive={expansionEnabled}
          sizes={sizes}
          onActivate={() => activate(index)}
        />
      ))}
    </ul>
  );
}
