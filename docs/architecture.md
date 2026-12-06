# Architecture decisions

## Single-product boundary

This repository is one standalone product: a music theory explorer. It is not a suite, a platform
or a shared frontend for other applications.

- `core`, `shared` and `features` are internal layering boundaries of this app, not packages meant
  to be consumed by other products.
- Do not introduce cross-app abstractions, shared design-system packages or platform services for
  hypothetical future applications.
- Every feature must serve music theory or music practice. Non-music domains are out of scope.
- The only planned feature areas are music-focused: chord and scale exploration, piano, ear and
  interval training, progression building, guitar fretboard and quizzes.

## Dependency direction

```text
features -> shared -> core
layout   -> shared -> core
core     -> no Angular feature or layout code
```

The `core/music` directory is framework-independent domain code. It owns musical models and pure
calculations. Components only format and present values supplied by stores or services.

`shared` means shared inside this application. It is not a cross-product library.

## State

`PreferencesStore` owns user preferences:

- theme,
- interface language,
- musical nomenclature.

It exposes read-only computed signals and semantic mutation methods. An effect persists the
normalized state through `StorageService`. Storage failures are intentionally ignored so private
browsing or embedded webviews cannot break the application.

Feature state will remain local to each feature until a cross-feature use case exists. This avoids
introducing a global state library prematurely.

## Presentation

The circle preview uses SVG for visual geometry and native HTML buttons for the interactive nodes.
This keeps keyboard navigation, focus management and accessible names independent from the drawing
layer. The SVG decorations are `aria-hidden`; the buttons carry the full accessible names.

Shared UI components are small and domain-agnostic. Musical presentation components may depend on
music models, but not on feature stores.

`PageTitleService` owns the document title. It combines the active route with the current interface
language, so titles stay localized without adding title metadata to every route.

## Accessibility

Accessibility is a presentation concern with three layers:

- semantic HTML and ARIA in components,
- focus management in the shell and in feature pages,
- automated axe-core checks in `e2e/accessibility.spec.ts`.

The shell moves focus to `#main-content` after route changes. Learning mode owns its quiz focus
sequence (answer → next → question) and uses `aria-disabled` rather than native `disabled` so focus
is never lost. See [accessibility.md](accessibility.md).

## Future audio

`AudioEngine` is a port. `SilentAudioEngine` is the Phase 1 adapter. A future Web Audio or MIDI
adapter can be provided through `AUDIO_ENGINE` without changing the piano, chord or exercise
components.

## Bilingual UI and notation

Interface language and musical nomenclature are separate preferences. This is deliberate: an
English interface can still display Do Re Mi, and a Spanish interface can display C D E.

## PWA

The Angular service worker is enabled only in production. The manifest, icons and static assets are
part of the application build; network-dependent domain functionality is not assumed.

`PwaUpdateService` isolates `SwUpdate` behind an application service and exposes update-ready and
unrecoverable states as signals. `UpdateBanner` renders those states; no feature code depends on the
service-worker API directly. `ngsw-config.json` prefetches the shell, assets, icons and manifest and
keeps the lazy feature chunks available offline.

## Testing

- **Unit/domain:** Vitest with the Angular unit-test builder, plus `@testing-library/angular` for
  component tests.
- **End-to-end:** Playwright runs `e2e/*.spec.ts` against the dev server, covering the circle,
  keyboard navigation, preferences, learning flow, mobile overflow, manifest integrity and axe
  audits.
- **Offline:** `e2e-pwa/*.spec.ts` runs against the production preview, waits for service-worker
  control, goes offline and verifies both lazy routes still render.

Feature and layout components are verified through their accessible roles and names, not CSS
implementation details, unless a visual state (such as feedback classes) is the behaviour under
test.
