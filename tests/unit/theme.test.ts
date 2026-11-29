import { describe, expect, it } from "vitest";

import { colors, darkColors, fonts, layout, radii, spacing, typography } from "@/shared/theme";

describe("theme tokens", () => {
  it("exposes the semantic color set and keeps brand tokens aliased", () => {
    expect(colors.brandPrimary).toBe(colors.textPrimary);
    expect(colors.brandSecondary).toBe(colors.surfaceAlt);
    expect(colors.onBrandPrimary).toBe(colors.surface);
    expect(darkColors.brandPrimary).toBe(darkColors.textPrimary);
    expect(darkColors.brandSecondary).toBe(darkColors.surfaceAlt);
    expect(darkColors.onBrandPrimary).toBe(darkColors.surface);
    expect(darkColors.surface).toBe("#0e0e0e");
    expect(colors.buttonPrimary).toBe("#171a20");
    expect(colors.primary300).toBe("#6d6d6d");
    expect(colors.dropdownMuted).toBe("#5c5e62");
    expect(colors.dropdownDivider).toBe("#e2e2e280");
    expect(colors.black60).toBe("#666666");
    expect(colors.black40).toBe("#999999");
  });

  it("keeps font tokens pointed at next/font variables", () => {
    expect(fonts.sans).toBe("var(--font-jost)");
    expect(fonts.display).toBe("var(--font-cormorant)");
  });

  it("defines the supplied radius tokens", () => {
    expect(radii.none).toBe("0px");
    expect(radii.s).toBe("4px");
    expect(radii.m).toBe("8px");
    expect(radii.full).toBe("999px");
  });

  it("exposes the supplied spacing, type, and layout scales", () => {
    expect(spacing[1]).toBe("4px");
    expect(spacing[4]).toBe("16px");
    expect(spacing[5]).toBe("24px");
    expect(spacing[12]).toBe("160px");
    expect(spacing[13]).toBe("240px");
    expect(spacing.headerLogoLeft).toBe("166px");
    expect(spacing.headerLogoToNav).toBe("263px");
    expect(spacing.headerNavToProfile).toBe("536.48px");
    expect(spacing.headerProfileRight).toBe("135px");
    expect(spacing.headerProfilePaddingY).toBe("24px");
    expect(spacing.headerNavLeft).toBe("685px");
    expect(spacing.headerNavGap).toBe("16px");
    expect(spacing.headerNavDesignHeight).toBe("41px");
    expect(spacing.dropdownCardWidth).toBe("237.2001953125px");
    expect(spacing.dropdownColGap).toBe("150px");
    expect(spacing.dropdownRowGap).toBe("33px");
    expect(spacing.dropdownPaddingLeft).toBe("143px");
    expect(spacing.dropdownDividerGap).toBe("53.8px");
    expect(spacing.dropdownCopyRight).toBe("136px");
    expect(spacing.citiesPaddingLeft).toBe("229px");
    expect(spacing.citiesCardGap).toBe("48.8px");
    expect(spacing.citiesDividerGap).toBe("277.8px");
    expect(spacing.citiesCopyGap).toBe("49px");
    expect(typography.displayXl.fontSize).toBe("120px");
    expect(typography.displayXl.lineHeight).toBe("112px");
    expect(typography.body.fontSize).toBe("16px");
    expect(typography.labelButton.letterSpacing).toBe("0.14em");
    expect(typography.quote.fontStyle).toBe("italic");
    expect(layout.containerMaxWidth).toBe("1600px");
    expect(layout.gapY).toBe("120px");
    expect(layout.gapX).toBe("144px");
    expect(layout.breakpoints.desktop).toBe("1280px");
    expect(layout.grid.columnsDesktop).toBe(12);
  });
});
