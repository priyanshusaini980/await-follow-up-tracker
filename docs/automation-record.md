# Automate — implementation record

**Review date:** 2026-12-21
**Status.** The Android standalone lifecycle and alarm recovery after force stop were checked on a physical phone. Actual standalone delivery remains open. Earlier Expo Go alerts were reported on iPhone and Android, with exact delivery timestamps and notification identity unverified.

## Workflow

- **Repeated task:** Remembering to check back on an open follow-up.
- **Trigger:** The user saves or updates a follow-up with a future check-in date while Local reminders is enabled.
- **Action:** Request OS notification permission when needed and schedule a device-local notification for 9:00 AM on the check-in date.
- **Edit behavior:** Cancel the prior item notification and schedule using the updated item data.
- **Resolution behavior:** Cancel the existing notification when the item is resolved. If recurrence is enabled, create the next follow-up and schedule its reminder.
- **Safeguards:** User can turn reminders off; completed or past-dated items are skipped; notification permission is required; reminders are stored with the app/device notification scheduler.
- **Limitations:** This is not remote push. Browser notifications are unsupported; the web preferences screen now marks reminders as mobile-only, and web code does not invoke the notification scheduler. The owner reports device-local delivery on both phones in Expo Go, including after reboot on Dec 16 and again on Dec 17. Queue counts were reported after save, edit and resolve. Disable/re-enable and standalone-build delivery remain open; exact delivery timestamps and notification identity were not independently inspected.

## Evidence

Code paths are in `await-mobile/App.js` (`scheduleReminder`, `cancelReminder`, `saveRecord`, and `complete`). The web smoke test verified recurring record creation and local persistence, not operating-system notification delivery. Before marking this stage fully verified, exercise enable, schedule, edit/reschedule, disable, resolve/cancel, and recurring reschedule on iOS and Android, recording OS/build and permission outcomes.

The project owner confirmed an iPhone and Android device are available on 2026-12-12. In Expo Go, a generic reminder due 2026-12-13 was saved on each platform, and notifications are allowed. iOS 27.2.1 and Android 17 are recorded; Android permission was already allowed (no fresh prompt). On 2026-12-13, the owner reported that both devices displayed the reminder alert at 9:00 AM as scheduled. This confirms delivery by owner report; it does not establish rescheduling, cancellation, recurrence, or background reliability. EAS is linked to `@1saini1/await-mobile`; no standalone build has yet been produced. The run sheet is in [`native-device-checklist.md`](native-device-checklist.md). Full Xcode and Android SDK tools are still not installed, so calendar integration remains untested.

### 2026-12-14 — Participant feedback on rescheduling

- In a consented anonymous web usability session, T01 expected a reminder to move to the new check-in date and the old reminder to be cancelled.
- The save confirmation now includes the updated check-in date. Native builds show a second confirmation with the scheduled date/time only after the scheduling API succeeds.
- This UI feedback does not replace OS-level verification. Cancellation and delivery on both devices remain open.

### 2026-12-14 — iPhone schedule confirmation observed

- Edited the generic iPhone `QA` item from Dec 15 to Dec 16 in Expo Go.
- The app displayed “Device reminder set for 16 Dec 2026 at 9:00 AM,” confirming that the local scheduling call returned successfully.
- The test item remains open and scheduled. Actual alert delivery, OS queue contents, and cancellation behavior are not yet confirmed.

### 2026-12-14 — iPhone next-day schedule confirmation observed

- Rescheduled the synthetic open `QA` item from Dec 16 to Dec 15, 2026 in Expo Go on iPhone 15 Pro.
- The list changed to “Tomorrow” and the app displayed “Device reminder set for 15 Dec 2026 at 9:00 AM.” The item remains open so the alert can be checked after its scheduled time.
- Actual delivery and cancellation of the prior schedule are pending; the app confirmation reflects scheduling API success only.

### 2026-12-13 — Clarify web reminder support

- **Change:** Preferences now identify 9:00 AM reminders as a mobile-app feature. Browser builds skip native notification handler, permission, scheduling, and cancellation APIs.
- **Reason:** Expo Notifications does not provide those local device alerts on web; the prior shared preference implied otherwise.
- **Verification:** Unit/lint/web-export and deployed-browser smoke checks are recorded in the project history. Native reminder lifecycle coverage remains in [`native-device-checklist.md`](native-device-checklist.md).

### 2026-12-15 — Reminder controller tests

The controller serializes operations per item and stops a replacement when cancellation fails. Five tests using an injected fake scheduler passed for replacement, cancellation, denial/past dates, rapid edits and failure recovery. This verifies application logic only. Physical OS scheduling and delivery remain separate checks. See [criteria review](criteria-review-2026-12-15.md).

### 2026-12-17 — Morning QA alert report

The owner reports receiving the QA notification again this morning on both iPhone and Android, with the reminder set for 9:00 AM. This provides additional owner-reported delivery evidence on both platforms and is consistent with the Dec 17 recurring occurrence. Exact timestamps and notification identity were not independently verified. See the [device checklist](native-device-checklist.md).

## 2026-12-18 — standalone verification plan

An Android internal preview was requested for the composer and backup revision. [The build dashboard](https://expo.dev/accounts/1saini1/projects/await-mobile/builds/545fb337-2429-49c5-a023-390d655c129b) reports the build status. The [device run sheet](native-device-checklist.md#2026-12-18--standalone-preview-validation) covers permission, scheduling, rescheduling, off/on, resolution, recurrence and actual delivery. No standalone device result has been collected yet. Earlier Expo Go reports remain owner-reported evidence.

The [Android preview](native-build-record.md) finished with an APK on 18 December. Notification behavior on that standalone build remains untested on a physical phone. The owner has been asked to run the device checklist.

## 2026-12-21 — Android physical lifecycle

The [device run](native-device-checklist.md#2026-12-21--android-physical-preview) verified save, reschedule, off/on, resolution and recurrence on the standalone preview. After a force stop and reopen, the app reported one pending reminder while the Android alarm list was empty. The launch path now rearms future Android alarms in commit [5dd71ba](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/5dd71ba). The replacement restored one Android alarm after force stop and relaunch. Actual delivery remains open.
