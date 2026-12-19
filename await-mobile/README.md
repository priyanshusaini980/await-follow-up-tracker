# Await mobile and web app

Await is a local-first follow-up tracker. The Expo project exports an installable web app and supports native development on iOS and Android.

## Start

Use Node.js 22. From this directory:

```sh
npm ci
npx expo start
```

Expo Go opens a development session while Metro is available. Use a development build for native features unsupported in Expo Go, including calendar integration. See [native release instructions](../docs/native-release.md) for optional standalone builds.

The startup screen displays **My Financial Records**. Tap anywhere once the screen is ready to open the existing workspace. First-time users can open a local workspace without creating an account. Existing local accounts can sign in on the device where they were created.

## Web installation

Open [Await](https://priyanshusaini980.github.io/await-follow-up-tracker/) or scan the [web QR](../docs/assets/await-offline-web-qr.png). On iPhone, use Safari → Share → Add to Home Screen. On Android, use Chrome → Install app. Open the installed icon while online and wait for **Offline app files are ready on this device**. The cached app can then reopen offline without a computer or running app server.

The web app uses IndexedDB and migrates older browser local storage after a successful write. It stores new attachment copies with the follow-up for offline download. Each browser or app installation has its own data. Clearing storage can erase it. Settings → Backup and restore exports and merges local JSON backups. There is no cloud sync or password recovery. Backups are unencrypted and exclude account credentials.

## Accounts and reminders

New workspaces need no registration. Existing local profiles contain the name, phone, email, username and date of birth collected by earlier versions. Profile fields are encrypted and passwords are hashed. Follow-up records and attachment copies are not encrypted by Await. See [local account behavior](../docs/account-auth-setup.md) and the [privacy policy](https://priyanshusaini980.github.io/await-follow-up-tracker/privacy.html).

Native reminders schedule a local 9:00 AM alert for a future check-in with permission. Editing, resolving and repeating a follow-up update the relevant reminder. The web app does not schedule native alerts. The owner reported QA delivery on iPhone and Android in Expo Go. See the [device checklist](../docs/native-device-checklist.md) for verification boundaries.

## Checks and export

```sh
npx expo install --check
npm test
npm run lint
npm run release:web
npm run offline:check
```

The offline check requires Chrome and accepts `CHROME_PATH`. It stops the local server, restarts an isolated browser offline, and verifies saved data and edits. `release:web` exports the app and prepares its manifest, icons and service worker in `dist/`. GitHub Actions publishes this output from `main`.

To capture the local rubric evidence after exporting, run `node scripts/capture-rubric-evidence.cjs`. It uses a disposable browser profile.

The app uses Expo Router for Home, Trackers, Calendar, Activity, Insights and Settings. See the [documentation evidence](../docs/documentation-completion.md), [lifecycle review](../docs/lifecycle-coverage.md) and [QA record](../docs/qa-record.md) for results and limits.

AI generation, OCR, cloud sync, messaging and shared trackers require additional services. The follow-up composer uses local editable templates and logs sent messages with a next check-in.

The empty dashboard offers a fictional sample walkthrough. Save it, open its history, try a draft and mark it resolved. Delete the sample from its details when finished. Samples do not schedule device alerts.
