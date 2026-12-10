# Await mobile app

Await is a local-first iOS and Android follow-up tracker.

## Start

From this folder:

```sh
npm install
npx expo start
```

The app uses Expo Router routes for Home, Calendar, Activity, Insights, and More. Local records and custom categories are stored with Expo SQLite on iOS/Android and browser local storage on web. Allow notification permission to schedule local 9:00 AM reminders for upcoming follow-ups.

Calendar events use the native calendar editor and require a development build; Expo documents that `expo-calendar` is not supported in Expo Go. AI generation, OCR, accounts, cloud sync, WhatsApp/email synchronization, voice transcription, and live shared trackers need backend services and credentials. The current follow-up draft is a local editable template.

See the [Expo project setup guide](https://docs.expo.dev/get-started/create-a-project/) and [Expo Router installation guide](https://docs.expo.dev/router/installation/) for the official SDK workflow.
