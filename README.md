# Circle of Fifths Explorer

Interactive music theory education app built with Angular 20, TypeScript, Signals and a custom
design system.

## Product scope

Circle of Fifths Explorer is a **standalone, single-product application** focused exclusively on
music theory. It is not part of a multi-app suite and must not grow shared architecture with other
products.

- `core`, `shared` and `features` are internal boundaries of this application only. They are not a
  reusable company platform, SDK or cross-app library.
- New functionality must stay within music theory and practice.
- Non-music domains are out of scope, including generic modules created mainly for hypothetical
  future applications.

## Current milestone

**Phase 7 — delivery, accessibility and offline readiness**

- Angular 20 standalone application with strict TypeScript.
- Lazy routes for Explore and Learn with localized document titles.
- Dark/light theme with persistence.
- Spanish/English UI with persistence.
- C ↔ Do musical nomenclature toggle with persistence.
- Installable PWA with production service worker, maskable icons and an in-app update banner.
- Silent `AudioEngine` port ready for a future Web Audio/MIDI adapter.
- Custom accessible UI primitives, responsive layout and reduced-motion support.
- ESLint, Prettier, Vitest, architecture-boundary rules and Angular performance budgets.
- Pure music domain for pitch classes, correctly spelled major scales, key signatures, diatonic
  chords, key relationships, circle navigation and common progressions.
- Invariant tests covering all twelve canonical circle keys and the F♯/D♭ enharmonic seam.
- Interactive circle with keyboard navigation, relation highlighting and dynamic detail panel.
- Two-octave piano with automatic scale highlighting and tonic emphasis.
- Functional learning mode with four exercise types: find the key, relative minor, accidentals and
  dominant.
- Retry-based feedback, 10/5 point scoring, streak, persisted best streak and first-try accuracy.
- Pure, deterministic exercise generator covered by seeded unit tests.
- Playwright end-to-end suite covering both routes, preferences, keyboard flow, mobile layout and
  PWA manifest integrity.
- Automated axe-core audit (WCAG 2.1/2.2 A and AA) across both pages, both themes and the feedback
  state.
- Production offline test that verifies service-worker control and lazy-route navigation without a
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

See [docs/architecture.md](docs/architecture.md) for dependency rules, state ownership and the
single-product boundary.

## Future music-only features

Any future work must remain inside music theory. Candidate directions, not commitments:

- Chord Explorer
- Scale Explorer
- Piano Keyboard
- Ear Training
- Interval Trainer
- Chord Progression Builder
- Guitar Fretboard
- Music Quiz

## Quality and delivery

- [Accessibility](docs/accessibility.md) documents the audit scope, contrast tokens, focus
  management and keyboard model.
- [Deployment](docs/deployment.md) covers production builds, hosting requirements, service-worker
  behaviour and release verification.

## Roadmap

1. Foundations and design system
2. Pure music theory domain
3. Interactive circle
4. Key detail panel
5. Piano keyboard
6. Learning exercises
7. PWA, accessibility and delivery polish
