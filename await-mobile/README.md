# Await mobile app

Await is a local-first iOS and Android follow-up tracker.

## Standalone releases

Use the EAS preview profile for an installed app that opens without Metro. See [native release instructions](../docs/native-release.md) for signing, costs and update configuration. Expo Go remains a development tool.

## Start

From this folder:

```sh
npm install
npx expo start
```

The app uses Expo Router routes for Home, Calendar, Activity, Insights, and More. Local records and custom categories are stored with Expo SQLite on iOS/Android and browser local storage on web. On supported iOS/Android builds, allow notification permission to schedule local 9:00 AM reminders for upcoming follow-ups; this is not remote push and browser delivery is not verified.

First launch offers **Create account** and **Sign in**. Local registration collects name, phone, email, username, date of birth (`MM/DD/YYYY`), and password, then signs the user in on this device. Login uses the chosen username and password. Profile fields are encrypted before local storage; the password is stored as a bcrypt hash. This account does not sync to other devices and has no password recovery. Email is not verified and no OTP is sent. Follow-up records remain on the device. See [local account behavior](../docs/account-auth-setup.md).

Run `npm test` for the recurrence rule checks and `npm run lint` for linting. Run `npm run release:web` to export the static web bundle and prepare its install manifest and offline cache worker in `dist/`. The app is configured for the GitHub Pages subpath `/await-follow-up-tracker`. The root `../docs/release-readiness.md` tracks device checks and remaining challenge evidence.

**Live web release:** [https://priyanshusaini980.github.io/await-follow-up-tracker/](https://priyanshusaini980.github.io/await-follow-up-tracker/)
The project source is public at [github.com/priyanshusaini980/await-follow-up-tracker](https://github.com/priyanshusaini980/await-follow-up-tracker).

Calendar events use the native calendar editor and require a development build; Expo documents that `expo-calendar` is not supported in Expo Go. AI generation, OCR, encrypted cloud sync, WhatsApp/email synchronization, voice transcription, and live shared trackers need backend services and credentials. Local accounts do not sync and have no password recovery. The current follow-up draft is a local editable template.

See the [Expo project setup guide](https://docs.expo.dev/get-started/create-a-project/) and [Expo Router installation guide](https://docs.expo.dev/router/installation/) for the official SDK workflow.

Challenge stage artifacts live one directory above this app. See `../docs/evidence-pack.md`, `../docs/understand-interview-guide.md`, `../docs/qa-record.md`, `../docs/review.md`, `../docs/automation-record.md`, and `../docs/release-readiness.md`.
