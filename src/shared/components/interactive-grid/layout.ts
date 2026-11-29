export type GridPlacement = {
  columnStart: number;
  columnSpan: number;
  rowStart: number;
  /** How many columns to shift left when expanding near the row end (0–n). */
  expandShift: number;
};

/**
 * Fixed home cells only — every item always occupies one column.
 * Expansion is visual overflow (width/transform), so neighbors never shift.
 */
export function computeGridPlacements(
  count: number,
  columns: number,
  expandedSpan: number,
  _expandedIndex: number | null,
): GridPlacement[] {
  const spanLimit = Math.min(Math.max(expandedSpan, 1), columns);

  return Array.from({ length: count }, (_, index) => {
    const columnStart = (index % columns) + 1;
    const rowStart = Math.floor(index / columns) + 1;
    // If home + span would pass the row end, shift left so the grow stays in-bounds.
    const expandShift = Math.max(0, columnStart + spanLimit - 1 - columns);

    return {
      columnStart,
      columnSpan: 1,
      rowStart,
      expandShift,
    };
  });
}
