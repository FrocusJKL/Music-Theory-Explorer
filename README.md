# Music Studio

Standalone music theory studio built with Angular 20, TypeScript, Signals and a custom design
system.

## Product scope

Music Studio is **one standalone product** focused exclusively on music theory. Its modules are
internal capabilities of the same application, not separate apps, packages or a cross-product
suite.

- `core`, `shared`, `layout`, `platform` and `features` are internal layers of this application.
- The only extension axis is a new music module.
- No cross-app abstractions, shared design-system packages or non-music features.
- The module registry is the composition root for navigation, the home catalog and routes.

## Modules

| Module                    | Status    | Category  |
| ------------------------- | --------- | --------- |
| Circle of Fifths Explorer | Available | Explore   |
| Chord Explorer            | Planned   | Explore   |
| Scale Explorer            | Planned   | Explore   |
| Piano Keyboard            | Planned   | Explore   |
| Guitar Fretboard          | Planned   | Explore   |
| Chord Progression Builder | Planned   | Explore   |
| Interval Trainer          | Planned   | Practice  |
| Ear Training              | Planned   | Practice  |
| Music Quiz                | Planned   | Practice  |
| Music Dictionary          | Planned   | Reference |
| Metronome                 | Planned   | Rhythm    |
| Rhythm Trainer            | Planned   | Rhythm    |

Only Circle of Fifths Explorer is implemented. Planned modules declare metadata only: they add no
routes, lazy chunks or focusable navigation.

## Current milestone

**Phase 0 — Music Studio platform foundation**

- Studio home at `/` with the module catalog grouped by category.
- Circle of Fifths moved to `/circle-of-fifths`; practice moved to
  `/circle-of-fifths/practice` (`/learn` still redirects).
- Typed module contract, registry and route derivation.
- Rebranded product metadata, manifest, icons and localized titles.
- Dark/light theme, ES/EN UI and C ↔ Do nomenclature preferences persist.
- Installable PWA with production service worker and an in-app update banner.
- Circle explorer, two-octave piano and four exercise types with scoring and streaks.
- Playwright E2E suite covering home, circle, practice, preferences, mobile layout, manifest and
  the legacy redirect.
- axe-core WCAG 2.1/2.2 A/AA audit across home, circle, practice, both themes and feedback.
- Production offline test that verifies service-worker control and module navigation without a
  network connection.

## Development

```bash
npm install
npm start
```

Quality checks:

```bash
npm run build
npm run lint
npm test
npm run format:check
```

End-to-end and PWA validation:

```bash
npm run e2e          # Playwright against the dev server
npm run e2e:pwa      # build, preview and verify offline navigation
npm run e2e:install  # install the Chromium browser once
```

`npm run preview` serves the production build on `http://localhost:4300`.

## Architecture

See [docs/architecture.md](docs/architecture.md) for dependency rules, module ownership and the
single-product boundary. The full target design is in
[docs/music-studio-architecture.md](docs/music-studio-architecture.md).

Layer direction:

```text
app / platform registry
        │
        ├── feature modules (lazy)
        │         └── shared ──► core
        │
        └── layout ──► shared ──► core
```

## Quality and delivery

- [Accessibility](docs/accessibility.md) documents the audit scope, contrast tokens, focus
  management and keyboard model.
- [Deployment](docs/deployment.md) covers production builds, hosting requirements, service-worker
  behaviour and release verification.
- [Delivery phases](docs/phase-plan.md) records what is complete and what comes next.
