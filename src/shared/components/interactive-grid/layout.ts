export type GridPlacement = {
  columnStart: number;
  columnSpan: number;
  rowStart: number;

  expandShift: number;
};

export function computeGridPlacements(
  count: number,
  columns: number,
  expandedSpan: number,
): GridPlacement[] {
  const spanLimit = Math.min(Math.max(expandedSpan, 1), columns);

  return Array.from({ length: count }, (_, index) => {
    const columnStart = (index % columns) + 1;
    const rowStart = Math.floor(index / columns) + 1;

    const expandShift = Math.max(0, columnStart + spanLimit - 1 - columns);

    return {
      columnStart,
      columnSpan: 1,
      rowStart,
      expandShift,
    };
  });
}
