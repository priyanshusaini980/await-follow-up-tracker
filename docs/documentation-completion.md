# Documentation completion

**Reviewed:** 2026-12-17

**Status:** Evidence complete for the current web release and documented Expo Go checks. The repository contains the setup, usage, storage, privacy, release and QA records listed below. The status covers documentation. The organizer determines rubric scores.

## Changes documented

| Change | Result and evidence |
| --- | --- |
| Branded startup and interface | The cream startup screen shows “My Financial Records” and opens when tapped once ready. The welcome screen uses cream and forest green; the workspace uses white and green surfaces. The welcome card spacing was adjusted. See [startup screen](../await-mobile/src/components/StartupScreen.js), [theme](../await-mobile/src/theme.js), [welcome](../await-mobile/src/components/WelcomeScreen.js) and [design changes](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/b99c645). |
| Installable web app | The public web release has a manifest, home-screen icons and a service worker that caches the static app. The web version opens offline after a successful online load. See [release preparation](../await-mobile/scripts/prepare-web-release.cjs), [installation steps](../await-mobile/README.md#install-the-offline-web-app) and the [offline storage change](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/d24e01c). |
| Local data and attachments | Web records and accounts use IndexedDB. Older browser storage migrates after a successful database write. New web attachments are stored with the record and can be downloaded offline. Native storage uses Expo SQLite; native attachment references may be temporary. See [web storage](../await-mobile/src/lib/storage.web.js), [attachment handling](../await-mobile/src/lib/attachments.web.js) and [account behavior](account-auth-setup.md). |
| Web QR and installation | The [QR image](assets/await-offline-web-qr.png) opens the [public Await website](https://priyanshusaini980.github.io/await-follow-up-tracker/). Open it in Safari or Chrome, add or install it, then open the home-screen icon online until offline files are ready. This QR does not open Expo Go. |
| QA and reminders | The owner reported morning QA alerts on iPhone and Android in Expo Go, scheduled for 9:00 AM. Queue checks and the next recurring occurrence were reported on both. Exact alert identity and timestamps were not independently checked. See the [native checklist](native-device-checklist.md) and [automation record](automation-record.md). |
| Lifecycle rubric | Settings → Build challenge evidence now shows “Evidence complete” for Lifecycle coverage and depth. The [eight-stage review](lifecycle-coverage.md) links decisions, outcomes and limits. See [rubric change](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/e4fe36a). |
| Publishing | GitHub Actions builds and publishes the static web release from `main`. Expo patch versions were aligned after the compatibility check caught newer expected versions. See [dependency change](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/1c96505) and [successful Pages run](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49996632133). |

## Data and privacy

- Web follow-ups and preferences live in the browser's `await-workspace` IndexedDB database. The separate `await-private-keys` database holds the web profile encryption key. Native account keys use the device secure store.
- Profile fields are encrypted and passwords are hashed with bcrypt. Follow-up records and web attachment copies are **not encrypted by Await**. Avoid highly sensitive information.
- Accounts and records do not sync between devices or between Expo Go and the installed web app. There is no cloud backup or password recovery. Clearing browser/app data or device storage cleanup can erase local data.
- The web release does not schedule native notifications. Native local reminders require permission and OS scheduling. No remote push, email OTP, AI service or cloud account is connected.

See the [privacy policy](https://priyanshusaini980.github.io/await-follow-up-tracker/privacy.html) and [local account behavior](account-auth-setup.md).

## Reproduce the checks

From `await-mobile/` with Node.js 22:

```sh
npm ci
npx expo install --check
npm test
npm run lint
npm run release:web
npm run offline:check
```

The offline check requires Chrome. Set `CHROME_PATH` if the default executable is unavailable. It stops the local server, restarts an isolated browser profile offline, and checks saved records and edits. The release command exports the app and prepares the manifest and service worker. To reproduce the [rubric screenshot](assets/lifecycle-rubric.png) from the local export, run `node scripts/capture-rubric-evidence.cjs`. It opens an isolated test profile with no personal records.

The Dec 17 checks passed 20 Node tests, lint, SDK compatibility, static export and offline restart. A clean browser also verified the published rubric and its evidence link. The JavaScript project has no TypeScript configuration, so `tsc --noEmit` did not perform a type check.

A Dec 17 `npm audit --omit=dev` reported six moderate dependency entries and no high or critical entries. The suggested fixes included major-version changes. No forced downgrade was applied. Review the advisories before a production release.

## GitHub and release evidence

- [Public repository](https://github.com/priyanshusaini980/await-follow-up-tracker)
- [Dated evidence pack](evidence-pack.md) and [lifecycle review](lifecycle-coverage.md)
- [QA record](qa-record.md) and [release checklist](release-readiness.md)
- [Live Await](https://priyanshusaini980.github.io/await-follow-up-tracker/)
- [Rubric screenshot](assets/lifecycle-rubric.png) from an isolated local export, using an empty test workspace
- [Web QR image](assets/await-offline-web-qr.png)

## Remaining work

Signed native builds, standalone notification delivery, physical-device disable/re-enable checks, formal accessibility/security audits and broader independent research remain open. The web release and Expo Go have separate storage and different notification capabilities.
