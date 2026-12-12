# Automate — implementation record

**Review date:** 2026-12-12
**Status:** Local reminder workflow is implemented in the app; native delivery validation remains open.

## Workflow

- **Repeated task:** Remembering to check back on an open follow-up.
- **Trigger:** The user saves or updates a follow-up with a future check-in date while Local reminders is enabled.
- **Action:** Request OS notification permission when needed and schedule a device-local notification for 9:00 AM on the check-in date.
- **Edit behavior:** Cancel the prior item notification and schedule using the updated item data.
- **Resolution behavior:** Cancel the existing notification when the item is resolved. If recurrence is enabled, create the next follow-up and schedule its reminder.
- **Safeguards:** User can turn reminders off; completed or past-dated items are skipped; notification permission is required; reminders are stored with the app/device notification scheduler.
- **Limitations:** This is not remote push. Browser/web delivery and native delivery on iOS/Android were not validated in this QA run. Native notification APIs require supported builds and OS permission.

## Evidence

Code paths are in `await-mobile/App.js` (`scheduleReminder`, `cancelReminder`, `saveRecord`, and `complete`). The web smoke test verified recurring record creation and local persistence, not operating-system notification delivery. Before marking this stage fully verified, exercise enable, schedule, edit/reschedule, disable, resolve/cancel, and recurring reschedule on iOS and Android, recording OS/build and permission outcomes.

The project owner confirmed an iPhone and Android device are available on 2026-12-12. In Expo Go, a generic reminder due 2026-12-13 was saved on each platform, and notifications are allowed. iOS 27.2.1 is recorded. Android permission was already allowed (no fresh prompt); Android version remains unknown. Delivery and actual scheduling are not yet independently confirmed; keep both items open and record delivery when observed. EAS is linked to `@1saini1/await-mobile`; Expo Go can test local reminders on the current SDK. The run sheet is in [`native-device-checklist.md`](native-device-checklist.md). Full Xcode and Android SDK tools are still not installed, so calendar integration remains untested.
