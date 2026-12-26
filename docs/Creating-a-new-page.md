# Creating-a-new-page

This guide explains how to add a new route to the Studio Patron app and build its sections one by one.

## How the app is structured

- **Routes** are file-based under `src/app/`. A folder with a `page.tsx` becomes a URL (for example, `src/app/modular-kitchen/page.tsx` serves `/modular-kitchen`).
- **Route paths** are defined once in `src/shared/constants/routes.ts`. Always link with `routes.<name>` instead of hardcoding strings.
- **Shared, sticky chrome** lives in `src/app/layout.tsx`: the announcement bar, header/navbar, FAQ, closing CTA, and footer. Every page gets these automatically, so a new page should not render them again.
- **Page-specific content** lives only in the page itself and in its section components.

## Steps to create a new page

### 1. Add the route

Add the path to `src/shared/constants/routes.ts`:

```ts
export const routes = {
  // ...existing routes
  modularKitchen: '/modular-kitchen',
} as const;
```

### 2. Create the page file

Create `src/app/<route-name>/page.tsx`:

```tsx
import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { Container, Panel, Section } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Modular Kitchen',
  description: 'Short description for search engines.',
  path: routes.modularKitchen,
});

export default function ModularKitchenPage() {
  return (
    <Section aria-labelledby="modular-kitchen-heading">
      <Container>
        <Panel>
          <h1 id="modular-kitchen-heading">Modular Kitchen</h1>
        </Panel>
      </Container>
    </Section>
  );
}
```

Use `Section`, `Container`, and `Panel` from `@/shared/components/layout` to keep spacing and width consistent with the rest of the site.

### 3. Link to the page

Point navigation at the route constant:

```tsx
import Link from 'next/link';
import { routes } from '@/shared/constants/routes';

<Link href={routes.modularKitchen}>Modular Kitchen</Link>
```

Links in the header dropdown and mobile menu should use the same constant.

### 4. Build sections one at a time

For each section of the page:

1. Add the copy and image paths to a content file, for example `src/app/<page>/content/<section>.ts`.
2. Create the component, for example `src/app/<page>/<section>-section.tsx`, and accept an optional `content` prop that defaults to the content file (the same pattern used by the home page sections).
3. Put section styles in `src/shared/styles/<section>.css`.
4. Render the section inside the page file.

Start with a static placeholder section, then replace it with real content once the layout is approved.

## Styling rules

- Use theme tokens from `src/shared/theme/theme.css` for colors, spacing (`--space-*`), and typography. Do not hardcode brand colors.
- Prefer `gap` and `padding` over `margin`. Use `margin-inline: auto` only for centering.
- Use `width: 100%` for full-width blocks, with `max-width` to cap them.
- Use `rem` for spacing and typography, `px` for borders and shadows, and `fr`/`minmax()` for grids.
- Do not write inline `<svg>` markup. Use the existing icon set in `src/shared/components/icons`, and add missing icons there first.

## Checklist

- [ ] Route added to `routes.ts`
- [ ] `page.tsx` created with `metadata` set
- [ ] Page uses `Section` / `Container` / `Panel`
- [ ] Links use `routes.*`
- [ ] Does not render the shared announcement bar, header, FAQ, CTA, or footer
- [ ] Sections built one at a time, with content in `content/` files
- [ ] `npx tsc --noEmit` passes for the new files
