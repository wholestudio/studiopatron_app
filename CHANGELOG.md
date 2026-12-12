# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased](https://github.com/wholestudio/studiopatron_app/compare/v0.1.0...HEAD)

### Added

- Individual page layouts based on approved design references.
- Detailed page sections and reusable page-level components.
- Inner and detail views for individual pages.
- Responsive layouts for individual pages across desktop, tablet, and mobile.

### Changed

- Align individual page UI with the existing homepage design system, including typography, spacing, colors, and shared components.
- Maintain existing App Router and feature-module architecture.

## [0.1.0](https://github.com/wholestudio/studiopatron_app/releases/tag/v0.1.0) - 2026-12-12

### Added

- Homepage at `src/app/page.tsx` with sections under `src/app/home/`.
- Site-wide Announcement Bar, Header, and Footer.
- Homepage sections: Hero, Brands, Interiors, Feel Like You, Inspiration Showcase, Calculator, Gallery That Speaks, Experience, How We Work, Why Homeowners, Testimonials, FAQ, and Closing CTA.
- Shared UI components, including `SegmentedControl`, liquid-glass styling, and icons.
- Lenis smooth scrolling.
- Homepage design tokens, section styles, content modules, and media assets.
- Responsive homepage layouts for desktop, tablet, and mobile.
- Development entrypoint at `scripts/dev.mjs`.

### Changed

- Migrated homepage from `src/app/(marketing)/` to `src/app/home/`.
- Refined homepage layouts, typography, visuals, and interactions.
- Expanded design tokens in `theme.css` and `components.css`.
- Updated Announcement Bar, Header, and Footer.

### Removed

- Placeholder `(marketing)` route stubs.
- Register page stub.

### Technical

- Updated Next.js to `^16.4.3`.
- Organized homepage sections, styles, and content within the existing project architecture.
- Used Server Components for static sections and Client Components where interactivity is required.
- Integrated the Lenis root provider and horizontal Lenis scrolling in the Inspiration Showcase.
