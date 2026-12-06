# Architecture decisions

## Dependency direction

```text
features -> shared -> core
layout   -> shared -> core
core     -> no Angular feature or layout code
```

The `core/music` directory is framework-independent domain code. It owns musical models and pure
calculations. Components only format and present values supplied by stores or services.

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

The circle preview uses SVG for visual geometry and will use native HTML buttons for the actual
interactive nodes. This keeps keyboard navigation, focus management and accessible names independent
from the drawing layer.

Shared UI components are small and domain-agnostic. Musical presentation components may depend on
music models, but not on feature stores.

## Future audio

`AudioEngine` is a port. `SilentAudioEngine` is the Phase 1 adapter. A future Web Audio or MIDI
adapter can be provided through `AUDIO_ENGINE` without changing the piano, chord or exercise
components.

## Bilingual UI and notation

Interface language and musical nomenclature are separate preferences. This is deliberate: an
English interface can still display Do Re Mi, and a Spanish interface can display C D E.

## PWA

The Angular service worker is enabled only in production. The manifest, icons and static assets are
already part of the application build; network-dependent domain functionality is not assumed.
