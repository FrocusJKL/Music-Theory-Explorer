# Music Studio — target architecture

> Status: Phase 0 implemented. Music Studio, the module registry, the studio home and the
> `/circle-of-fifths` module are live. Planned modules remain metadata-only.

## 1. Product boundary

Music Studio is **one standalone product**. Its modules are internal capabilities of the same
application, not separate apps, packages or a cross-product suite.

- All modules are music-related.
- `core`, `shared` and `features` are application-internal layers, not libraries for other products.
- No shared platform code is created for hypothetical non-music applications.
- The only extension axis is new music modules.

## 2. Architectural principles

- Angular 20 standalone components, signals, computed/effects, `OnPush`, control flow and SCSS.
- Strict TypeScript and strict template checks.
- Clean Architecture: presentation does not own music rules; `core/music` is framework-free.
- SOLID, DRY, KISS, YAGNI. Empty placeholders for unbuilt modules are avoided.
- Feature modules are lazy-loaded and isolated.
- One global preference store; feature state is provided at feature/route level.
- No NgRx, Bootstrap, jQuery or Angular Material.
- The module registry is the composition root for navigation and routes.

## 3. Layers and dependency direction

```text
app shell / platform registry
        │
        ├── feature modules (lazy)
        │         │
        │         └── shared ──► core
        │
        └── layout ──► shared ──► core
```

Rules:

- A feature module may import `shared`, `core` and its own files.
- A feature module must not import another feature module.
- `shared` and `core` never import features or the registry.
- The platform registry may import feature metadata and lazy loaders, but it never imports a
  feature page directly.
- Domain code in `core/music` has no Angular dependencies.

## 4. Module contract

Every module exposes a typed definition. The registry composes them; the shell, home page and
router consume the registry.

```ts
// platform/music-module.ts
export type MusicModuleId =
  | 'circle-of-fifths'
  | 'chord-explorer'
  | 'scale-explorer'
  | 'interval-trainer'
  | 'ear-training'
  | 'piano-keyboard'
  | 'guitar-fretboard'
  | 'chord-progression-builder'
  | 'music-quiz'
  | 'music-dictionary'
  | 'metronome'
  | 'rhythm-trainer';

export type ModuleCategory = 'explore' | 'practice' | 'reference' | 'rhythm';

interface MusicModuleBase {
  readonly id: MusicModuleId;
  readonly slug: string;
  readonly category: ModuleCategory;
  readonly icon: IconName;
  readonly order: number;
}

export interface AvailableMusicModule extends MusicModuleBase {
  readonly status: 'available';
  readonly loadRoutes: () => Promise<Routes>;
}

export interface PlannedMusicModule extends MusicModuleBase {
  readonly status: 'planned';
  readonly loadRoutes?: never;
}

export type MusicModule = AvailableMusicModule | PlannedMusicModule;
```

Each feature exports one definition:

```ts
// features/circle-of-fifths/circle-of-fifths.module.ts
import { Routes } from '@angular/router';

import { MusicModule } from '../../platform/music-module';

export const CIRCLE_OF_FIFTHS_MODULE: MusicModule = {
  id: 'circle-of-fifths',
  slug: 'circle-of-fifths',
  category: 'explore',
  icon: 'circle',
  order: 10,
  status: 'available',
  loadRoutes: (): Promise<Routes> =>
    import('./circle-of-fifths.routes').then((module) => module.CIRCLE_OF_FIFTHS_ROUTES),
};
```

Planned modules only declare metadata. They have no route and no chunk.

```ts
// platform/module-registry.ts
export const MUSIC_MODULES: readonly MusicModule[] = [
  CIRCLE_OF_FIFTHS_MODULE,
  CHORD_EXPLORER_MODULE,
  // ...
];

export const AVAILABLE_MODULES = MUSIC_MODULES.filter(
  (module): module is AvailableMusicModule => module.status === 'available',
);
```

`app.routes.ts` derives module routes from the registry, so shipping a module requires no manual
route edits:

```ts
export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/pages/studio-home/studio-home').then((m) => m.StudioHome),
  },
  ...AVAILABLE_MODULES.map((module) => ({
    path: module.slug,
    loadChildren: module.loadRoutes,
  })),
  { path: '**', redirectTo: '' },
];
```

The home page shows available modules and planned modules as non-interactive “coming soon”
entries. Planned modules do not register routes, so deep links fall back to home.

## 5. Folder structure

```text
src/app/
  core/
    audio/                  # audio port + silent adapter
    models/                 # preferences, theme and other app-wide models
    music/                  # framework-free music domain
      theory/               # pitch, keys, scales, intervals, chords, progressions
      rhythm/               # future: durations, meters, patterns
      training/             # future: exercise generation/scoring
      fretboard/            # future: tunings and fretboard mapping
    services/               # i18n, theme, storage, title, PWA
    state/                  # global PreferencesStore
  shared/
    ui/                     # design system primitives
    music/                  # musical presentation components
  layout/
    shell/
    header/
    footer/
    update-banner/
    module-launcher/        # future: module switcher for many modules
  platform/
    module-registry.ts
    planned-modules.ts
    music-module.ts
  features/
    home/
      pages/studio-home/
      components/module-card/
    circle-of-fifths/
      pages/circle-page/
      practice/pages/learning-page/
      practice/state/
      components/
      state/
      circle-of-fifths.module.ts
      circle-of-fifths.routes.ts
  app.routes.ts
  app.config.ts
  app.ts
```

Future feature modules repeat the `circle-of-fifths` shape. Shared code is promoted to `core` or
`shared` only when a second real consumer exists.

## 6. Navigation and UX

### Studio home (`/`)

- Music Studio hero and short positioning statement.
- Module catalog grouped by category: Explore, Practice, Reference, Rhythm.
- Available modules are interactive cards with a short description.
- Planned modules show a “Próximamente” status and are not focusable links.
- Cards expose icon, title, summary, category and status.

### Header

- Music Studio brand links to `/`.
- Primary navigation stays small: Studio and the current module breadcrumb.
- Module discovery lives in the home catalog; as the catalog grows, the `ModuleLauncher` can become
  a command-palette overlay without changing route structure.
- Language, nomenclature and theme controls remain global and persistent.

### Module pages

- Each module uses the shared `PageIntro`, panels and section headings.
- Module content is lazy-loaded; the shell renders immediately.
- Route changes move focus to the main region and update the localized document title.
- A module may own subroutes (for example, Circle of Fifths practice).

### Circle of Fifths migration

- Current explorer becomes `/circle-of-fifths`.
- Current learning mode becomes `/circle-of-fifths/practice` while it remains circle-specific.
- If it later becomes the general Music Quiz, its domain moves to `core/music/training` and the
  feature becomes its own module. That extraction happens only when needed.

## 7. State and data

- `PreferencesStore` is the only global store: language, nomenclature, theme.
- Feature stores are provided at feature-route level and reset when the feature unmounts.
- No feature imports another feature’s store.
- Persistence remains local (localStorage) and namespaced per concern.
- No backend is assumed.
- Module metadata is static and typed; no database or CMS is required for navigation.

## 8. Domain roadmap

Only the theory needed by the Circle of Fifths is implemented now. Future directories are created
when their module starts, not beforehand:

| Module                    | Domain target                               |
| ------------------------- | ------------------------------------------- |
| Chord Explorer            | `core/music/theory/chord-theory`            |
| Scale Explorer            | `core/music/theory/scale-theory`            |
| Interval Trainer          | `core/music/theory/interval-theory`         |
| Ear Training              | `core/music/training`, `core/audio`         |
| Piano Keyboard            | `shared/music/piano-keyboard`, `core/audio` |
| Guitar Fretboard          | `core/music/fretboard`                      |
| Chord Progression Builder | `core/music/theory/progression-theory`      |
| Music Quiz                | `core/music/training`                       |
| Music Dictionary          | `core/music` models + reference data        |
| Metronome                 | `core/audio` scheduler                      |
| Rhythm Trainer            | `core/music/rhythm`, `core/audio`           |

Cross-cutting musical concepts (pitch classes, note spelling, intervals, keys) live in `core/music`
once and are reused by modules. Cross-cutting presentation (note pill, staff, keyboard) lives in
`shared/music`.

## 9. Testing strategy

- Domain tests per music concern, independent of Angular.
- Registry contract test:
  - unique `id` and `slug`,
  - every available module has `loadRoutes`,
  - planned modules have no loader,
  - every `category` and `icon` is valid.
- Route test: every available module route resolves and every planned slug is absent.
- Component tests for shared UI and module pages.
- Playwright per available module, plus home, preferences, mobile layout and PWA manifest.
- axe-core audit per module page, both themes, and interactive feedback states.
- Production offline test; each available module chunk must work offline.

## 10. Performance and PWA

- One lazy chunk per module; planned modules add no bytes.
- Prefetch only available module chunks (or keep runtime prefetch configurable).
- Initial bundle budget remains strict; module budgets are reviewed per module.
- Music Studio manifest, icons and update banner replace the current branding.
- Service-worker update state stays behind `PwaUpdateService`.

## 11. Internationalization

- UI language and musical nomenclature remain independent global preferences.
- Module titles, summaries and status labels live in `translations.modules.<id>`.
- Module-specific strings may be grouped under the same module namespace.
- New modules must ship ES/EN strings; no hard-coded user-facing text.

## 12. Migration phases

### Phase 0 — Platform foundation

1. Add the module contract and registry with all 12 definitions; only Circle of Fifths is available.
2. Rebrand product metadata to Music Studio (title, manifest, brand, README, package metadata).
3. Add the studio home at `/` with available/planned module cards.
4. Move the current explorer to `/circle-of-fifths`.
5. Move current learning into the Circle module at `/circle-of-fifths/practice`; keep a redirect from
   `/learn` for existing bookmarks.
6. Update title service, navigation, focus management and E2E paths.
7. Add registry tests and home-page E2E/a11y coverage.

### Phase 1 — Circle of Fifths module

Keep and polish the existing explorer, practice mode, piano and bilingual experience under the
module route. No functional regression. The explorer and its practice subroute share the same
feature boundary; practice is not a separate top-level product module.

### Future phases

One phase per module. Each phase delivers domain, UI, tests, a11y, docs and a new registry entry.
No module is scaffolded until its phase starts.

## 13. Anti-patterns to reject

- A shared package or platform layer intended for other applications.
- Feature-to-feature imports.
- Empty placeholder modules that ship dead code.
- A single monolithic store for all modules.
- Generic UI frameworks or design systems that override the custom visual language.
- Non-music features or navigation entries.
- Route strings duplicated across header, home, titles and tests instead of using the registry.
