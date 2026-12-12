# Await mobile app

Await is a local-first iOS and Android follow-up tracker.

## Start

From this folder:

```sh
npm install
npx expo start
```

The app uses Expo Router routes for Home, Calendar, Activity, Insights, and More. Local records and custom categories are stored with Expo SQLite on iOS/Android and browser local storage on web. On supported iOS/Android builds, allow notification permission to schedule local 9:00 AM reminders for upcoming follow-ups; this is not remote push and browser delivery is not verified.

First launch shows a minimal welcome screen with Create account and Sign in entry points. These are transparent preview stubs: authentication and cloud sync are not connected. Continue on this device opens the local workspace without asking for a password or collecting account details. The welcome and home screens use locally bundled artwork and short entrance transitions.

Run `npm test` for the recurrence rule checks and `npm run lint` for linting. Run `npx expo export --platform web` to produce a local static web bundle in `dist/`. The app is configured for the GitHub Pages subpath `/await-follow-up-tracker`. The root `../docs/release-readiness.md` tracks device checks and remaining challenge evidence.

**Live web release:** [https://priyanshusaini980.github.io/await-follow-up-tracker/](https://priyanshusaini980.github.io/await-follow-up-tracker/)
The project source is public at [github.com/priyanshusaini980/await-follow-up-tracker](https://github.com/priyanshusaini980/await-follow-up-tracker).

Calendar events use the native calendar editor and require a development build; Expo documents that `expo-calendar` is not supported in Expo Go. AI generation, OCR, accounts, cloud sync, WhatsApp/email synchronization, voice transcription, and live shared trackers need backend services and credentials. The current follow-up draft is a local editable template.

See the [Expo project setup guide](https://docs.expo.dev/get-started/create-a-project/) and [Expo Router installation guide](https://docs.expo.dev/router/installation/) for the official SDK workflow.

Challenge stage artifacts live one directory above this app. See `../docs/evidence-pack.md`, `../docs/understand-interview-guide.md`, `../docs/qa-record.md`, `../docs/review.md`, `../docs/automation-record.md`, and `../docs/release-readiness.md`.
