# Native device validation — Await

**Prepared:** 2026-12-12  
**Status:** In Expo Go, the owner confirms the scheduled 9:00 AM reminder alerted on both iPhone and Android on 2026-12-13. Reschedule, cancellation, recurrence, and broader native checks remain open.

## Run prerequisite

The app uses native notifications, SQLite, calendar, and document/photo picker modules. The web release cannot verify native OS behavior. This workstation has Xcode Command Line Tools but not full Xcode or `simctl`; Android `adb`/emulator tooling is absent; and EAS CLI currently reports `Not logged in`.

The project owner has now signed into EAS, and the project `@1saini1/await-mobile` is linked. A development server is running from `await-mobile/` on an Expo tunnel. The project uses Expo SDK 58; the current [Expo Notifications guide](https://docs.expo.dev/versions/v58.0.0/sdk/notifications/) says local notifications remain available in Expo Go. Use the running Expo Go session for the reminder checks below. Calendar integration is not available in Expo Go; that feature requires a development build. If Expo Go reports an SDK mismatch, use the current SDK-compatible device build path in the official [Expo development build guide](https://docs.expo.dev/develop/development-builds/introduction/) and [EAS Build guide](https://docs.expo.dev/build/introduction/). Do not record a device as tested until the installed app and OS versions are written below.

To start a fresh Expo Go session later, run from `await-mobile/`:

```sh
npx expo start --tunnel --port 8085
```

## Test data and safety

- Use generic synthetic records only, such as `QA reminder — repair update`.
- Do not enter real account numbers, private messages, receipts, or contact details.
- Set a check-in far enough in the future to test the scheduled 9:00 AM reminder without waiting all day. For delivery, either schedule a test record for today before 9:00 AM or temporarily use an approved test build with an immediate test-only trigger; never change production behavior solely to manufacture a pass.
- Keep app permission and OS notification settings visible in the notes. Denying permission is a valid result to record.

## Per-device run

Record platform, OS version, app build identifier, and date, then perform these steps with a fresh synthetic item:

1. Open **More → Preferences → Local reminders**. Turn reminders off and confirm existing scheduled test reminders are canceled.
2. Turn reminders on. Record the OS permission prompt and the selected allow/deny result.
3. Add a synthetic follow-up with a future check-in date. Confirm the item saves and inspect OS scheduled notifications if the platform exposes them.
4. Change the follow-up date. Confirm the old reminder is replaced by one reminder at 9:00 AM on the new date; check the app’s scheduled-notification list or OS notification settings where available.
5. Resolve the item. Confirm its pending reminder is canceled.
6. Repeat with a recurring item. Resolve it and confirm the next occurrence is created and scheduled according to the recurrence interval.
7. If permission was denied, record the app behavior, enable permission in OS settings, and retry only if appropriate.

## Results template

```text
Platform / device (generic model only):
OS version:
App build / commit:
Date:
Permission initial state and choice:
Reminder scheduling result:
Observed delivery time and app state (if delivery was observed):
Reschedule result:
Cancel on resolve result:
Recurring next reminder result:
Unexpected behavior / exact error:
Evidence file name (redacted; no personal notifications):
```

Run this on iOS and Android separately. Do not claim delivery, exact timing, or background behavior if only scheduling APIs were inspected. Notifications are device-local; they are not remote push.

## Observed results

### 2026-12-12 — iPhone permission and save

- **Environment:** Expo Go, iOS 27.2.1; device model not yet recorded. The app bundle was served from the SDK 58 tunnel.
- **Permission:** The OS notification prompt appeared and the owner selected **Allow**.
- **Test item:** Generic `QA reminder iOS`, check-in set for 2026-12-13 at 9:00 AM local time.
- **Save:** Owner confirmed the item was saved.
- **Delivery:** On 2026-12-13, the owner reported an active alert at 9:00 AM as scheduled. No scheduled-notification list or screenshot was inspected.
- **Next:** Check edit/reschedule and resolve/cancel behavior; test recurrence and record results.

### 2026-12-12 — Android permission and save

- **Environment:** Expo Go, Android 17; device model not yet recorded. The Android bundle loaded from the SDK 58 tunnel.
- **Permission:** The owner confirmed notification permission was already allowed; no fresh prompt was shown during this run.
- **Test item:** Generic `QA reminder Android`, check-in set for 2026-12-13 at 9:00 AM local time.
- **Save:** Owner confirmed the item was saved.
- **Delivery:** On 2026-12-13, the owner reported an active alert at 9:00 AM as scheduled. No scheduled-notification list or screenshot was inspected.
- **Next:** Check edit/reschedule and resolve/cancel behavior; test recurrence and record results.

### 2026-12-13 — Reminder delivery on both phones

- **iPhone:** The owner reports that `QA reminder iOS` displayed an active alert at 9:00 AM as scheduled. OS version recorded earlier: iOS 27.2.1.
- **Android:** The owner reports that `QA reminder Android` displayed an active alert at 9:00 AM as scheduled. OS version recorded earlier: Android 17.
- **Environment:** Expo Go; notifications were allowed on both. No screenshot or notification-center inspection was provided.
- **Status:** Basic scheduled delivery passed by owner report. Reschedule, cancellation on resolve, recurrence, and reliability across app restart/reboot remain untested.
