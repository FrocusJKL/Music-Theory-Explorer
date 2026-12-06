# Delivery phases

## Scope guardrail

This is a standalone, music-only product. Phases and future work must not introduce a multi-app
suite, cross-product platform code or non-music features. Every phase adds at most one music module
unless it is platform work.

## Phase 0 — Music Studio platform foundation

Delivered:

- Typed `MusicModule` contract with `available` and `planned` states.
- `platform/module-registry.ts` as the composition root for the catalog and routes.
- All twelve module definitions; only Circle of Fifths is available.
- Studio home at `/` with modules grouped by category. Planned cards are not focusable.
- Circle explorer at `/circle-of-fifths`; practice at `/circle-of-fifths/practice`; `/learn`
  redirects to the new practice route.
- Localized titles derived from route and language.
- Registry contract tests and home-page E2E/axe coverage.
- Product rebrand across metadata, manifest, package and docs.

## Phase 1 — Foundations

Application shell, design tokens, themes, bilingual strings, nomenclature preference, lazy routes,
PWA setup, linting, formatting, tests and extension ports.

## Phase 2 — Music domain

Pure TypeScript models and functions for pitch classes, correctly spelled major scales, key
signatures, diatonic chords, relations and progressions. This phase includes invariant tests for
all twelve circle keys and the F♯/D♭ enharmonic seam.

## Phase 3 — Interactive circle

SVG geometry plus native keyboard-accessible key nodes, hover previews, selection signals,
relationship highlighting and contextual explanations.

## Phase 4 — Detail panel

Scale strip, signature, chords, progressions and relation navigation driven entirely by domain
outputs.

## Phase 5 — Piano

Two-octave keyboard with scale and chord highlighting. No audio initially; the existing audio port
will remain the integration boundary.

## Phase 6 — Learning

Extensible exercise definitions, deterministic validation, score/streak state, feedback and
keyboard-complete interactions.

## Phase 7 — Delivery

E2E coverage, accessibility audit, performance checks, offline validation, documentation and
deployment readiness.

Delivered:

- Playwright suites for the circle, learning mode, preferences, mobile layout, manifest integrity
  and production offline navigation.
- axe-core WCAG 2.1/2.2 A/AA audits for both pages, both themes and the quiz feedback state.
- Contrast token corrections, richer accessible names, route focus management and quiz focus
  sequencing.
- Localized document titles and an in-app service-worker update banner.
- Installable manifest, maskable icons, robots file, performance budgets and production caching.
- [Accessibility](accessibility.md) and [deployment](deployment.md) documentation.

## Next module phases

One phase per module. Each phase delivers domain code under `core/music`, UI, tests, accessibility,
docs and a new registry entry. No module is scaffolded before its phase starts; planned entries stay
metadata-only.
