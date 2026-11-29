"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
} from "react";

import { cn } from "@/shared/utils";

import "./interactive-grid.css";
import { InteractiveGridItem, type InteractiveGridItemData } from "./interactive-grid-item";
import { computeGridPlacements } from "./layout";

const HOVER_DELAY_MS = 40;

export type InteractiveGridProps = {
  items: InteractiveGridItemData[];
  columns?: number;
  expandedSpan?: number;
  /** `null` = nothing expanded until hover/focus. */
  defaultExpandedIndex?: number | null;
  /** CSS gap value; defaults to foundation `--space-5` (24px). */
  gap?: string;
  enableHoverExpansion?: boolean;
  /** When true, columns drop to 3 / 2 at tablet / mobile breakpoints. */
  responsive?: boolean;
  className?: string;
  sizes?: string;
};

function useFinePointer() {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFine(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return fine;
}

function useResponsiveColumns(desktopColumns: number, enabled: boolean) {
  const [columns, setColumns] = useState(desktopColumns);

  useEffect(() => {
    if (!enabled) {
      setColumns(desktopColumns);
      return;
    }

    const desktop = window.matchMedia("(min-width: 1280px)");
    const tablet = window.matchMedia("(min-width: 768px)");

    const sync = () => {
      if (desktop.matches) setColumns(desktopColumns);
      else if (tablet.matches) setColumns(Math.min(3, desktopColumns));
      else setColumns(Math.min(2, desktopColumns));
    };

    sync();
    desktop.addEventListener("change", sync);
    tablet.addEventListener("change", sync);
    return () => {
      desktop.removeEventListener("change", sync);
      tablet.removeEventListener("change", sync);
    };
  }, [desktopColumns, enabled]);

  return columns;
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
  gap = "var(--space-5)",
  enableHoverExpansion = true,
  responsive = true,
  className,
  sizes = "(min-width: 1280px) 33vw, (min-width: 768px) 30vw, 50vw",
}: InteractiveGridProps) {
  const finePointer = useFinePointer();
  const columns = useResponsiveColumns(columnsProp, responsive);
  const expansionEnabled = enableHoverExpansion && columns >= expandedSpan;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const hoverTimer = useRef<number | null>(null);

  const resolvedExpandedIndex = useMemo(
    () => resolveExpandedIndex(activeIndex, defaultExpandedIndex, items.length, expansionEnabled),
    [activeIndex, defaultExpandedIndex, expansionEnabled, items.length],
  );

  // Placements are always home cells (span 1). Expansion is overflow width only.
  const placements = useMemo(
    () => computeGridPlacements(items.length, columns, expandedSpan, resolvedExpandedIndex),
    [items.length, columns, expandedSpan, resolvedExpandedIndex],
  );

  useEffect(() => {
    return () => {
      if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);
    };
  }, []);

  const activate = useCallback(
    (index: number) => {
      if (!expansionEnabled) return;
      if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);
      hoverTimer.current = window.setTimeout(() => {
        setActiveIndex((current) => (current === index ? current : index));
      }, HOVER_DELAY_MS);
    },
    [expansionEnabled],
  );

  const clearExpansion = useCallback(() => {
    if (!finePointer) return;
    if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => {
      setActiveIndex(null);
    }, HOVER_DELAY_MS);
  }, [finePointer]);

  function handleGridBlur(event: FocusEvent<HTMLUListElement>) {
    if (!finePointer) return;
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);
    setActiveIndex(null);
  }

  return (
    <ul
      className={cn("sp-interactive-grid", className)}
      style={
        {
          "--ig-columns": columns,
          "--ig-gap": gap,
          "--ig-expanded-span": expandedSpan,
        } as CSSProperties
      }
      data-ig-expansion={expansionEnabled ? "on" : "off"}
      onMouseLeave={expansionEnabled ? clearExpansion : undefined}
      onBlur={expansionEnabled ? handleGridBlur : undefined}
    >
      {items.map((item, index) => (
        <InteractiveGridItem
          key={item.id}
          item={item}
          placement={placements[index]!}
          expanded={index === resolvedExpandedIndex}
          interactive={expansionEnabled}
          sizes={sizes}
          onActivate={() => activate(index)}
        />
      ))}
    </ul>
  );
}
