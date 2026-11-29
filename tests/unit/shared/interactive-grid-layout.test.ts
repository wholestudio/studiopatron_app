import { describe, expect, it } from "vitest";

import { computeGridPlacements } from "@/shared/components/interactive-grid/layout";

describe("computeGridPlacements", () => {
  it("always keeps one-column home cells", () => {
    const placements = computeGridPlacements(8, 6, 3, 0);
    expect(placements.every((p) => p.columnSpan === 1)).toBe(true);
    expect(placements[0]).toMatchObject({ columnStart: 1, rowStart: 1, expandShift: 0 });
    expect(placements[5]).toMatchObject({ columnStart: 6, rowStart: 1, expandShift: 2 });
    expect(placements[6]).toMatchObject({ columnStart: 1, rowStart: 2, expandShift: 0 });
  });

  it("computes left shift for items near the row end", () => {
    const placements = computeGridPlacements(6, 6, 3, null);
    expect(placements[3]?.expandShift).toBe(0);
    expect(placements[4]?.expandShift).toBe(1);
    expect(placements[5]?.expandShift).toBe(2);
  });
});
