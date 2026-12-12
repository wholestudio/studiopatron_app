# Styling and design tokens

The root Next.js app uses Tailwind CSS v4 for page composition and a shared design
system for visual values and reusable UI primitives.

## Foundation

`studio-patron-tokens-studio.json` (mirrored under `public/images/`) is the
**design foundation**. It owns light/dark colors, spacing `space-0`…`13`, radii,
borders, breakpoints, grid, typography, fonts, and `shadow-overlay`.

Rules:

- Do not invent a new brand hex. `brand-primary`, `brand-secondary`, and
  `on-brand-primary` stay aliases until design replaces the placeholders.
- Do not change foundation values in `theme.css` without updating the JSON in
  the same change (or leave the JSON as the documented source and keep CSS in
  sync by hand).
- App-only extensions (header/menu measurements, `button-primary`,
  `radius-button`, `shadow-brand-card`, dropdown greys) live in `theme.css` and
  are marked as extensions. Prefer a foundation token when one fits.

## Where styles live

| Concern                                           | Source                                 |
| ------------------------------------------------- | -------------------------------------- |
| Design foundation (Tokens Studio)                 | `studio-patron-tokens-studio.json`     |
| Colors, spacing, type, layout, radii, and shadows | `src/shared/theme/theme.css`           |
| TypeScript mirror of those values                 | `src/shared/theme/tokens.ts`           |
| Reusable UI primitive styles (`sp-*`)             | `src/shared/styles/components.css`     |
| Global document defaults and accessibility        | `src/app/globals.css`                  |
| Page-specific layout and composition              | Tailwind classes in the page/component |

The root layout imports `globals.css`, which loads the theme and shared component
styles once for the app. Keep component styles in the shared stylesheet when a
style belongs to a reusable UI primitive; avoid adding global selectors for
page-specific presentation.

The usage guide for new developers is the Design tokens section of the root
`README.md`.

## Layout primitives

| Class / component                           | Role                     | Foundation rule                                                                 |
| ------------------------------------------- | ------------------------ | ------------------------------------------------------------------------------- |
| `Section` / `.sp-section`                   | Vertical section padding | Half of `--layout-gap-y` top + bottom (desktop) so neighbors total the full gap |
| `Container` (layout) / `.sp-page-container` | Full-width + 4/8/12 grid | `--layout-gap-x` from the viewport’s left and right                             |
| `Container` (ui) / `.sp-container`          | Full-width shell box     | Same `--layout-gap-x` from the very left and right                              |
| `Panel` / `.sp-panel`                       | Optional extra inset     | Default `0` (does not stack on container)                                       |

## CSS units

Choose units by behavior (see `.cursor/rules/css-units.mdc`):

| Unit                 | Typical use                                                                             |
| -------------------- | --------------------------------------------------------------------------------------- |
| **rem**              | Typography, spacing, padding, gaps, radii, component metrics (`--space-*`, type tokens) |
| **px**               | Borders, focus rings, shadows, breakpoints                                              |
| **em**               | Padding/icons that should scale with the component’s font-size                          |
| **% / fr / clamp()** | Fluid widths, grid tracks, constrained fluid type/spacing                               |
| **svh / dvh**        | Viewport heroes (prefer over raw `vh` on mobile)                                        |

Do not change the root font-size to simplify rem math. Tokens Studio JSON stays
unitless; `theme.css` applies the unit.

## Using the system

- Use Tailwind for layout and responsive composition (`flex`, `grid`, `gap-*`,
  padding, and breakpoints). Prefer named breakpoints `tablet:`, `desktop:`,
  and `wide:` from the theme.
- Use semantic color utilities such as `bg-surface`, `text-text-primary`, and
  `border-line`. Older names such as `bg-paper` and `text-ink` still resolve to
  those tokens.
- Use `font-sans` for Jost and `font-display` for Cormorant Garamond.
- Use the type styles `type-display-xl`, `type-heading-1`, `type-body`,
  `type-label-button`, and the matching `text-*` size utilities.
- Centered marketing section titles use `type-section-title` (Cormorant, medium,
  fluid rem size, line-height 102%, tracking -1.2%, `text-primary`). `#050505`
  is not a foundation token; use `text-primary` (`#0e0e0e`) instead.
- Use `sp-button`, `sp-card`, `sp-input`, `sp-textarea`, `sp-label`, and
  `sp-container` through their shared React components. Add a new `sp-*` class
  only when the pattern is reusable and not adequately expressed by Tailwind.
- Use `--space-*` for the design spacing scale (rem). Prefer tokens over
  arbitrary Tailwind lengths. The scale is not linear after `1rem` (`--space-4`).

For TypeScript contexts that need a raw value (for example, canvas or generated
metadata), import the matching export from `src/shared/theme`.
