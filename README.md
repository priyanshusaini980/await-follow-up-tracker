# Await

Await is a local-first follow-up tracker for refunds, applications, repairs, payments, documents and replies. Capture what you are waiting on, set the next check-in, log contact and close or repeat the follow-up.

## Open Await

[Launch the public web app](https://priyanshusaini980.github.io/await-follow-up-tracker/)

Scan the [web QR code](docs/assets/await-offline-web-qr.png) or open the link on your phone. On iPhone, use Safari → Share → Add to Home Screen. On Android, use Chrome → Install app. Open the installed icon while online and wait for **Offline app files are ready on this device**. It can then reopen offline without your computer. The QR opens the web app, not Expo Go.

## What is included

- A branded cream startup screen with a tap-to-open action, a forest-green welcome, and a white-and-green workspace.
- Follow-ups with categories, search, status, progress, check-in dates, contact history, recurrence, agenda and insights.
- Local accounts with encrypted profile fields and a hashed password. Follow-up records are stored locally without app-level encryption.
- SQLite-backed storage on native devices and IndexedDB on web. The web app migrates older browser storage and saves new attachment copies for offline download.
- Device-local 9:00 AM reminders on supported native installations with permission. Web does not schedule native notifications.
- A challenge evidence view in **Settings → Build challenge evidence**.

Each installation has separate data. There is no cloud sync, backup or password recovery. Clearing app or browser storage can erase records. Avoid storing highly sensitive information.

## Run and verify locally

Use Node.js 22. From the repository root:

```sh
cd await-mobile
npm ci
npx expo start
```

Expo Go needs a running development server or tunnel. For a static web export and checks:

```sh
npx expo install --check
npm test
npm run lint
npm run release:web
npm run offline:check
```

The offline check requires Chrome. Set `CHROME_PATH` if needed. See the [app guide](await-mobile/README.md) for installation, storage and release details.

## Challenge evidence

The workshop began December 8, 2026. The calendar-month anniversary is January 8, 2027. The organizer's exact cutoff time was not provided.

- [Documentation completion and verification](docs/documentation-completion.md)
- [Lifecycle coverage and depth](docs/lifecycle-coverage.md)
- [Dated Codex evidence pack](docs/evidence-pack.md)
- [Criteria review](docs/criteria-review-2026-12-15.md), [problem fit](docs/problem-fit.md) and [submission checklist](docs/release-readiness.md)
- [QA record](docs/qa-record.md), [native device checklist](docs/native-device-checklist.md) and [automation record](docs/automation-record.md)

Five adult short-form interviews met the numeric target and came from the owner's network. Two reviewers gave brief plan feedback. Five of five usability participants confirmed unaided create/find, with one observed and four self-reported sessions. Native QA alerts were reported on both phones in Expo Go. Signed native builds, formal audits and broader independent research remain open.

## Publishing

The [GitHub Pages workflow](.github/workflows/pages.yml) checks, exports and deploys the web app on pushes to `main`. The [public source](https://github.com/priyanshusaini980/await-follow-up-tracker) contains the commit history and evidence. See [native release instructions](docs/native-release.md) for optional signed builds.

AI generation, OCR, cloud sync, shared trackers and messaging integrations need additional services. The current message draft is a local template. Calendar integration requires a development build.
