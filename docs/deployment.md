# Deployment

## Build

```bash
npm ci
npm run build
```

The production bundle is written to `dist/music-studio/browser`. It includes:

- `index.html`,
- hashed JS/CSS chunks,
- `manifest.webmanifest`,
- generated favicons and PWA icons under `icons/`,
- `ngsw-worker.js` and `ngsw.json` for the Angular service worker,
- `robots.txt`.

The build enforces the budgets in `angular.json`:

| Budget          | Warning | Error |
| --------------- | ------- | ----- |
| Initial bundle  | 500kB   | 1MB   |
| Component style | 8kB     | 16kB  |

The current initial bundle is about 321kB raw / 90kB transferred. Each available module is its own
lazy chunk; the studio home is about 8kB and the Circle module about 33kB.

## Hosting requirements

1. **HTTPS** — service workers only register in a secure context (`localhost` is exempt for local
   checks).
2. **SPA fallback** — rewrite unknown paths to `index.html` so `/circle-of-fifths`,
   `/circle-of-fifths/practice` and `/learn` work on a hard refresh. The router has no server-side
   rendering; it redirects unknown routes to `/`.
3. **Do not cache the app shell yourself.** Let the Angular service worker manage `index.html`,
   `ngsw.json`, `ngsw-worker.js` and hashed assets. If the host adds its own long-lived cache for
   `index.html`, updates cannot be discovered.
4. Serve `manifest.webmanifest` with `application/manifest+json` or `application/json`.

Any static host that supports SPA rewrites works (Netlify, Vercel, Cloudflare Pages, GitHub Pages
with a fallback rule, Azure Static Web Apps, or an Nginx `try_files` rule).

## Service worker and updates

The production build registers `ngsw-worker.js`. `PwaUpdateService` listens for:

- `VERSION_READY` and exposes an update banner with a reload action,
- `VERSION_INSTALLATION_FAILED` and other version events,
- unrecoverable states, which surface a persistent reload prompt.

The banner is rendered by `UpdateBanner` inside the shell. In development the service worker is
disabled, so the banner stays hidden.

The runtime cache groups in `ngsw-config.json` prefetch the app shell, assets, icons, manifest and
`robots.txt`, and include the lazily loaded feature chunks.

## Release verification

```bash
npm run build
npm run e2e:pwa
```

`e2e:pwa` starts `serve` on port 4300, loads the production app, warms the home, circle and practice
routes, waits for the service worker to control the page, switches the browser context offline and
verifies that the studio home and both module routes still render.

Manual checks before publishing:

- Lighthouse installability and PWA categories.
- Offline reload from the installed app.
- Update banner appears after deploying a new build while an old tab remains open.
- Manifest icons at 192, 512 and maskable sizes are present.
- `/circle-of-fifths`, `/circle-of-fifths/practice` and the legacy `/learn` redirect work on the
  host.

## Continuous integration

```bash
npm run format:check
npm run lint
npm test
npm run e2e
npm run e2e:pwa
```

`npm run e2e:install` installs Chromium once per CI image. Both Playwright configs start their own
servers and use `CI` to disable server reuse and enable retries.
