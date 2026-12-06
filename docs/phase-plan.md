# Delivery phases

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
