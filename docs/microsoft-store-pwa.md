# Await by Aevon Digital — Microsoft Store PWA preparation

## Web release

The public app is at https://priyanshusaini980.github.io/await-follow-up-tracker/.
The generated manifest is at https://priyanshusaini980.github.io/await-follow-up-tracker/manifest.webmanifest.

The existing manifest ID, start URL, scope and browser storage keys are retained so an existing installation continues to use its local data. The manifest identifies the app as Await by Aevon Digital and declares English, left-to-right text, productivity, any orientation, standalone display and a focus-existing launch handler. The Trackers, Agenda and Insights shortcuts have real static entry points. The launch handler leaves open dialogs intact.

The bundled 192px and 512px icons use the existing Await artwork. The 512px icon is also declared maskable. The three screenshots in `await-mobile/pwa-screenshots/` were captured from the actual web app in an isolated browser with fictional records. Two show desktop views and one shows a narrow viewport.

## Verification

Run from `await-mobile/`:

```sh
npm run lint
npm run typecheck
npm test
npm run release:web
npm run pwa:check
node scripts/offline-release-check.cjs
npm run workflow:smoke
npm run update:check
node scripts/a11y-audit.cjs
```

The PWA check validates manifest URLs, PNG dimensions, cached assets and shortcut entry points. It exercises desktop and narrow viewports, shortcut navigation, preservation of an open draft and offline shortcut reopening. The offline check uses an isolated browser profile and verifies local data migration and edits after a browser restart. Screenshots can be recaptured with `node scripts/capture-pwa-screenshots.cjs` after building.

The Expo patch versions were aligned with the SDK compatibility check. A scoped
`domutils` override under `css-select` addresses the high-severity transitive
advisories reported by the existing Pages audit. The audit still reports
moderate upstream advisories, which should be revisited when compatible
upstream releases are available.

## Deployed verification

The [PWABuilder report](https://www.pwabuilder.com/reportcard?site=https://priyanshusaini980.github.io/await-follow-up-tracker/) reported the manifest ready for packaging, with 0 required and 0 recommended action items. It listed 4 optional items and 12 additional capabilities. We left native-app association, IARC, scope extensions, file/protocol handlers, sharing, widgets, side panels, title-bar overlays, tabbed display, note-taking integration, background sync and push unconfigured because they are outside this app's current scope.

PWABuilder detected the service worker and its logic. Its offline analyzer logged a browser-target-closed exception on both attempts. An independent, isolated Chromium test of the deployed site successfully cached 45 files, reopened the Trackers shortcut offline and retained an offline edit after reload. All deployed manifest assets and shortcut URLs returned HTTP 200.

## Store packaging

Enter the public URL at https://www.pwabuilder.com/ to inspect the report. For a Microsoft Store package, use the Windows package option and the identity assigned to the app in Partner Center. The package identity and publisher fields must match the owner’s reserved app identity. Review the generated package and Store listing before submission. No Microsoft Store submission has been made.

The app remains local-first. Browser storage is specific to the origin and browser profile. Offline access requires a successful initial load and service worker installation. Browser notification and calendar capabilities remain as described in the app. No analytics or tracking was added.
