# Await by Aevon Digital — Microsoft Store PWA preparation

Production: [Await](https://priyanshusaini980.github.io/await-follow-up-tracker/) · [Manifest](https://priyanshusaini980.github.io/await-follow-up-tracker/manifest.webmanifest) · [PWABuilder report](https://www.pwabuilder.com/reportcard?site=https://priyanshusaini980.github.io/await-follow-up-tracker/)

## Integration decisions

| PWABuilder capability | Implementation and limitations |
| --- | --- |
| File handlers | The installed PWA accepts JSON files. The launch queue reads one file locally, validates the existing Await backup format and 25 MB limit, and opens the existing restore confirmation. Restore merges records, skips identical entries and preserves conflicting edits under separate IDs. Windows may associate Await with other JSON files too. Invalid files are rejected. |
| Protocol handlers | `web+await://trackers`, `web+await://agenda`, `web+await://insights` and `web+await://note` open known views or quick note. Other hosts, credentials, ports, paths, queries and fragments are rejected. Browser/OS registration is required. |
| Prefer related applications | Explicitly false. Await remains independently installable. PWABuilder may treat a false value as an unfulfilled optional capability. |
| Related applications | Omitted. No verified public Google Play or App Store listing was supplied or found. Add official store URLs and identifiers after publication. |
| Share target | Installed browsers supporting Web Share Target can POST text, HTTP(S) links and up to three PNG, JPEG, PDF or UTF-8 text files, each at most 2 MB. The service worker validates and stages the draft locally. The user reviews and explicitly saves the follow-up. Unsupported or oversized content is rejected. |
| IARC rating ID | Omitted until an official rating ID is issued. |
| Windows widgets | A Windows PWA widget definition, Adaptive Card, fallback data and picker preview are included. The worker reads local records and sends only aggregate counts to the Widgets Board. The user must add the widget. Counts update on local changes and on browser-scheduled periodic sync when available. Refresh is best effort, and the card shows its last update. The preview is a rendered design preview, not a Windows capture. Physical Windows installation and rendering remain unverified. |
| Edge side panel | Omitted. Microsoft announced deprecation of the sidebar PWA integration in July 2026. The regular app remains responsive at narrow widths. |
| Note taking | The experimental `note_taking.new_note_url` points to the quick-note dialog. Convert a note into an editable follow-up and explicitly save it. OS exposure depends on browser support. |
| Scope extensions | Omitted. Await uses its existing GitHub Pages origin and scope; no additional trusted origin needs association. |

The stable manifest ID, start URL, scope, IndexedDB keys, icons and existing UI are retained. The app adds no analytics, advertising, remote workspace storage or paid services. The share inbox is separate from workspace records. A draft is consumed once, and expired inbox entries are pruned on subsequent shares. Existing open dialogs are preserved when a new launch arrives.

## Platform requirements

File and protocol association, Share Target, note entry and launch queues depend on installed browser support. Test associations from Windows File Explorer and the Windows share sheet on a real Windows device. A browser may prompt before registering a protocol or file association.

Microsoft documents PWA widgets for Windows 11 with a supported Edge/Windows environment. Its development procedure calls for Windows App SDK and Windows Developer Mode. See [PWA widgets](https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps-chromium/how-to/widgets) and [widget picker image requirements](https://learn.microsoft.com/en-us/windows/apps/design/widgets/widgets-picker-integration). Widget counts can be visible to anyone viewing the Widgets Board. No titles, contacts, attachments or notes are exposed. Browser scheduling may delay refresh; opening Await refreshes the local summary.

See [Edge sidebar deprecation](https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps-chromium/how-to/sidebar), [file handlers](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/file_handlers), [protocol handlers](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/protocol_handlers), and the [note-taking proposal](https://github.com/WICG/manifest-incubations/blob/gh-pages/note_taking-explainer.md).

## Build and verify

From `await-mobile/` run

```sh
npm ci
npx expo install --check
npx expo-doctor
npm run lint
npm run typecheck
npm test
npm run release:web
npm run pwa:check
node scripts/offline-release-check.cjs
npm run workflow:smoke
node scripts/a11y-audit.cjs
npm run update:check
node scripts/secret-scan.cjs
npm audit --audit-level=high
```

Browser checks require Chrome. Set `CHROME_PATH` if it is installed elsewhere. The PWA check validates assets, scope, handlers and widget assets; exercises simulated OS file launches, duplicate-safe restore, protocol navigation, quick notes and an offline multipart share; and checks widths from 320 to 1920 pixels. The offline test stops the local server, restarts the browser and verifies retained edits. Unit tests cover rejected launch inputs, share validation and widget counts. The web release and native app share source, while browser integrations are guarded to web.

The widget preview can be regenerated with `node scripts/render-widget-preview.cjs`. The existing app screenshots in `pwa-screenshots/` are captured from the app with fictional records.

## Packaging and deployment

The GitHub Actions Pages workflow builds and verifies the release on pushes to `main`, then deploys the public artifact. Verify the live manifest and rerun the PWABuilder report after deployment. PWABuilder's capability checks are heuristic and can differ from actual platform support. Window controls overlay, tabbed display, push and background sync are not required for this app and remain unconfigured.

For Microsoft Store packaging, enter the production URL in PWABuilder and use the identity assigned in Partner Center. Store packaging needs the owner's reserved identity and publisher details. Test the generated package on Windows, including widget installation and offline launch. No Store submission has been made.

## Verification recorded 24 December 2026

Implementation commit [4d013d4](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/4d013d48004470fc139a229630bbe8f7097fc976) was pushed to `main`. [Pages run 116](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/51545796340) completed successfully. The live manifest returned the new fields with the original identity and scope.

PWABuilder analysis `analysis:priyanshusaini980.github.io:900840` completed at 08:31 UTC and reported packaging available. Of the ten requested capabilities, File Handlers, Protocol Handlers, Prefer Related Applications, Share Target, Widgets and Note Taking passed. Related Applications, IARC Rating ID, Edge Side Panel and Scope Extensions remained unconfigured for the reasons above. The analyzer also marked Window Controls Overlay, Tabbed Display, Background Sync and Push Notifications failed. These are intentionally outside the requested functionality. Periodic Sync passed for best-effort widget refresh.

PWABuilder marked Offline Support failed after a browser-target-closed exception. The independent offline check passed with 48 cached files, the server stopped, a restarted browser and a retained offline edit. This does not establish Windows shell or Store package behavior.

Automated checks passed for 34 unit tests, lint, typecheck, Expo dependency compatibility, Expo Doctor (20/20), production web export, Android and iOS JavaScript exports, PWA launch/share tests, workflow smoke, accessibility audit, update handling, secret scan and the high-severity npm audit threshold. The audit still reports six moderate upstream advisories. Windows File Explorer associations, OS sharing and the Widgets Board require physical Windows verification. No Store submission was made.
