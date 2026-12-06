# Circle of Fifths Explorer

Interactive music theory education app built with Angular 20, TypeScript, Signals and a custom
design system.

## Current milestone

**Phase 6 — functional learning mode**

- Angular 20 standalone application with strict TypeScript.
- Lazy routes for Explore and Learn.
- Dark/light theme with persistence.
- Spanish/English UI with persistence.
- C ↔ Do musical nomenclature toggle with persistence.
- PWA manifest and production service worker configuration.
- Silent `AudioEngine` port ready for a future Web Audio/MIDI adapter.
- Custom accessible UI primitives, responsive layout and reduced-motion support.
- ESLint, Prettier, Vitest and architecture-boundary rules.
- Pure music domain for pitch classes, correctly spelled major scales, key signatures, diatonic
  chords, key relationships, circle navigation and common progressions.
- Invariant tests covering all twelve canonical circle keys and the F♯/D♭ enharmonic seam.
- Interactive circle with keyboard navigation, relation highlighting and dynamic detail panel.
- Two-octave piano with automatic scale highlighting and tonic emphasis.
- Functional learning mode with four exercise types: find the key, relative minor, accidentals and
  dominant.
- Retry-based feedback, 10/5 point scoring, streak, persisted best streak and first-try accuracy.
- Pure, deterministic exercise generator covered by seeded unit tests.

The interactive experience is complete end-to-end. Phase 7 focuses on accessibility auditing,
end-to-end coverage, offline validation and delivery polish.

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

## Architecture

See [docs/architecture.md](docs/architecture.md) for dependency rules, state ownership and
extension points.

## Roadmap

1. Foundations and design system
2. Pure music theory domain
3. Interactive circle
4. Key detail panel
5. Piano keyboard
6. Learning exercises
7. PWA, accessibility and delivery polish
