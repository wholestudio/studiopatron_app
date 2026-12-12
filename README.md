# Studio Patron

Customer-facing web application for Studio Patron — interior design, interior services, and commerce.

This repository is the public storefront. It talks to the backend API in `spcms_backend`. The CMS/admin lives in `spcms_frontend`.

## Technologies

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- TanStack Query
- React Hook Form
- Zod
- ESLint
- Prettier
- Playwright
- Vitest

## Architecture

**Studio Patron Architecture V1** — handbook:

| Doc                                                                                                                | Purpose                                                    |
| ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| [docs/architecture/01-architecture-overview.md](docs/architecture/01-architecture-overview.md)                     | Five areas: `app` / `infra` / `features` / `shared` / root |
| [docs/architecture/02-feature-domain-protocol.md](docs/architecture/02-feature-domain-protocol.md)                 | Feature ownership; category ≠ feature                      |
| [docs/architecture/03-application-data-infra-protocol.md](docs/architecture/03-application-data-infra-protocol.md) | Request flow, HTTP, Page Registry, RSC rules               |
| [docs/architecture/04-ui-shared-layout-protocol.md](docs/architecture/04-ui-shared-layout-protocol.md)             | Shared UI, cards, layout vocabulary                        |
| [Design tokens](#design-tokens)                                                                                    | How to use colors, spacing, and type uniformly             |

Index: [docs/architecture.md](docs/architecture.md)

```text
src/app        → routing
src/infra      → HTTP, auth, config, seo, query, analytics
src/features   → business capabilities
src/shared     → reusable UI, theme, types, constants
```

Mandatory data path: `Page/UI → (queries if client) → services → api → DTO → httpClient → env → Backend`.

- **Server Components by default**; Client Components only for real interaction.
- **Page Registry** (`infra/config/page-registry.ts`) = page identity; Next.js = URL routing.
- **Features** own api/services/queries/components; nav leaves (kitchen, wardrobe) are categories inside a feature.
- **HTTP:** `feature/api` → `infra/api/publicApi|customerApi` → `httpClient`.
- **Products** is the wired reference feature.
- **Auth** via `infra/auth` + `src/proxy.ts` for `/account/*`.

**Do not add** Indore SPA clones: `domains/`, CSRF machinery, shell-wrapper trees, permission registries, dashboard renderers, premature section registries, Bootstrap, or one feature per navbar item.

Product catalog routes live in `(commerce)/products` (not also in `(marketing)`).

## Design tokens

Use the shared tokens for every new screen. Do not paste a hex color, a font stack, or a one-off spacing value into a component when a token already covers it.

| File                               | What it does                                                                                |
| ---------------------------------- | ------------------------------------------------------------------------------------------- |
| `studio-patron-tokens-studio.json` | **Foundation.** Tokens Studio export (also under `public/images/`). Design source of truth. |
| `src/shared/theme/theme.css`       | CSS variables and Tailwind mappings. What the page renders.                                 |
| `src/shared/theme/tokens.ts`       | TypeScript mirror for OG images and tests.                                                  |

`src/app/globals.css` loads `theme.css` once. Import TypeScript values only from `@/shared/theme`. When a foundation value changes, update the JSON and both theme files together.

`brand-primary`, `brand-secondary`, and `on-brand-primary` are placeholders aliased to text/surface tokens. Do not invent a brand hex. Header/menu measurements, `button-primary`, and `radius-button` are app extensions on top of the foundation.

### Colors

Prefer the semantic utilities. The name after `bg-`, `text-`, or `border-` is the token name.

| Use                 | Utility               | Meaning              |
| ------------------- | --------------------- | -------------------- |
| Page background     | `bg-surface`          | White                |
| Alternate surface   | `bg-surface-alt`      | Warm gray            |
| Primary text        | `text-text-primary`   | Near black           |
| Secondary text      | `text-text-secondary` | Muted gray           |
| Hairline            | `border-line`         | Light border         |
| Primary button fill | `bg-button-primary`   | `#171A20`            |
| Inverse text        | `text-text-inverse`   | White on a dark fill |

Older names such as `bg-paper` and `text-ink` still resolve to these tokens. New code uses the semantic names above.

`brand-primary`, `brand-secondary`, and `on-brand-primary` are aliases of `text-primary`, `surface-alt`, and `surface`. Keep them as aliases. Do not replace them with a new hex.

Dark values live under `[data-theme="dark"]` in `theme.css`. The app does not set `data-theme`, so the site stays on the light values. A new light-only color needs a dark override only when a dark theme is actually turned on.

### Spacing

The design scale is `--space-0` through `--space-13`. It matches a 4px step only through 16px.

| Token        | Size  |
| ------------ | ----- |
| `--space-1`  | 4px   |
| `--space-2`  | 8px   |
| `--space-3`  | 12px  |
| `--space-4`  | 16px  |
| `--space-5`  | 24px  |
| `--space-6`  | 32px  |
| `--space-8`  | 48px  |
| `--space-9`  | 64px  |
| `--space-12` | 160px |
| `--space-13` | 240px |

Tailwind’s numeric utilities (`p-4`, `gap-6`) use a 4px base, because `--spacing` is `--space-1`. So `p-4` is 16px, and `p-5` is 20px. `p-5` is not `--space-5`.

Use a design-scale step like this:

```tsx
<section className="flex flex-col gap-[var(--space-8)] px-[var(--space-4)]">
```

That gap is 48px. `gap-8` would be 32px.

Header, menu, and cities measurements already have names, such as `--header-nav-gap`, `--dropdown-card-width`, and `--cities-card-gap`. Reuse the variable. Do not copy its pixel value into a new class. The same names exist on the `spacing` export in `tokens.ts`.

### Type

| Role                 | Class                                                                                                                                                                 |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Display and headings | `font-display` (Cormorant Garamond) plus `type-display-xl`, `type-heading-1`, `type-heading-2`, `type-heading-3`, `type-heading-4`, `type-quote`, or `type-numeral`   |
| Body copy            | `font-sans` (Jost) plus `type-title`, `type-lead`, `type-body`, `type-body-s`, `type-caption`, `type-eyebrow`, `type-label-button`, `type-nav`, or `type-label-field` |

`text-heading-1` and `text-h1` read the same size token. Prefer the `type-*` class when the style includes family, weight, and letter-spacing together.

Heading sizes grow at 768px and 1280px. The numbers in `tokens.ts` are the desktop sizes. The responsive steps live in `theme.css`.

Header links are the one place that uses Figtree: `font-[family-name:var(--font-figtree)]`. Do not set Figtree on page body or headings.

### Radius, shadow, and layout

| Need              | Class or variable                                  |
| ----------------- | -------------------------------------------------- |
| 8px corner        | `rounded-m`                                        |
| Pill              | `rounded-full`                                     |
| Button corner     | `rounded-[var(--radius-button)]` (34px)            |
| Brand card shadow | `shadow-brand-card`                                |
| Page container    | `sp-container` (`max-width: 1600px`)               |
| Named breakpoints | `tablet:` 768px, `desktop:` 1280px, `wide:` 1600px |

`md:` is still Tailwind’s 768px step, and `lg:` is still 1024px. Use `desktop:` when a measurement is meant for the 1280px layout.

Shared controls live in `src/shared/styles/components.css` and already consume the tokens. Use the shared button, input, and container components instead of restyling a new button with raw values.

### In TypeScript

```ts
import { colors, spacing, typography } from '@/shared/theme';
```

Use this only outside CSS, such as a generated image or a unit test. A React component should use the utilities.

### Adding a token

1. Add the variable on `:root` in `theme.css`.
2. If components need a Tailwind utility, map it in the `@theme inline` block in that same file. A color `--button-primary` becomes `--color-button-primary`, which enables `bg-button-primary`.
3. Add the same value to the matching export in `tokens.ts`.
4. Use the utility in the component.

Do not add another theme file for one color or one measurement. `theme.css` and `tokens.ts` stay the pair.

## Local development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command             | Purpose                        |
| ------------------- | ------------------------------ |
| `npm run dev`       | Development server (Turbopack) |
| `npm run build`     | Production build               |
| `npm run start`     | Serve the production build     |
| `npm run lint`      | ESLint                         |
| `npm run format`    | Prettier                       |
| `npm run typecheck` | TypeScript (`tsc --noEmit`)    |
| `npm test`          | Vitest unit tests              |
| `npm run test:e2e`  | Playwright end-to-end tests    |

## Environment variables

| Variable                 | Purpose                                      |
| ------------------------ | -------------------------------------------- |
| `NEXT_PUBLIC_API_URL`    | Backend API origin, no trailing slash        |
| `NEXT_PUBLIC_SITE_URL`   | Canonical site origin used for SEO           |
| `NEXT_PUBLIC_MEDIA_HOST` | Optional CMS/media hostname for `next/image` |
| `NEXT_PUBLIC_APP_ENV`    | `development`, `preview`, or `production`    |

## Testing

Unit tests cover environment parsing, API errors, SEO helpers, query keys, validation, and route guards.

Playwright smoke-tests public routes, navigation landmarks, and the unauthenticated `/account` redirect. The config uses the locally installed Chrome browser.

## Next development phase

1. Connect `NEXT_PUBLIC_API_URL` to `spcms_backend`.
2. Fetch published CMS content into marketing and catalog shells (same service pattern as products).
3. Implement customer auth against `/api/v1/customer/auth/*`.
4. Wire quote, calculator, contact, and lead forms to the API.
5. Persist cart and complete checkout.
6. Connect CMS media to `next/image` via `NEXT_PUBLIC_MEDIA_HOST`.
7. Register an analytics provider.

## TODO

- [ ] Load CMS page, project, design idea, product, service, and article data
- [ ] Implement customer login, registration, logout, and session cookies
- [ ] Submit contact, quote, calculator, and enquiry forms
- [ ] Render galleries from CMS media
- [ ] Add search and catalog filters
- [ ] Persist cart and checkout
- [ ] Expand sitemap with published slugs
- [ ] Connect analytics and media hosts
