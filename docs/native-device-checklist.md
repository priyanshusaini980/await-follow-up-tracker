# Native device validation — Await

## 22 December 2026 — physical iPhone

The [iOS verification record](ios-standalone-verification.md) covers a locally signed Release build on an iPhone 15 Pro. The owner reported successful scheduling, rescheduling, reminder toggles, resolution, recurrence, offline reopening and delivery of alerts scheduled for 22 and 23 December. TestFlight requires an enrolled Apple Developer Program team.

## 22 December 2026 — iPhone delivery report

The owner confirmed that the standalone Await app delivered a `QA iOS delivery` alert scheduled for 22 December at 9:00 AM local. The exact arrival timestamp was not separately recorded.

## 23 December 2026 — iPhone delivery report

The owner reported receiving the standalone iPhone alert scheduled for 23 December at 9:00 AM local. The exact arrival timestamp was not independently inspected.

## 22 December 2026 — Android delivery report

The owner reported receiving the Android delivery alert as scheduled. The [physical Android run](#2026-12-21--android-physical-preview) recorded an alarm for 22 December at 9:00 AM local. The report is consistent with that schedule. The exact delivery timestamp and notification identity were not independently inspected. Reboot behavior remains unverified.

## 2026-12-21 — iOS standalone status

The [unsigned simulator build](ios-standalone-verification.md) compiled and its archive was inspected. No compatible simulator was available to launch it, and no signed iPhone build was available. Physical iOS checks and delivery remain pending. Use the per-device run sheet below when a signed build is available.

**Prepared 2026-12-12. Updated 2026-12-23.**
**Status.** The Android and iOS standalone runs passed the reported lifecycle checks. The owner reported delivery of alerts scheduled for 22 December on both devices and 23 December on iPhone. Reboot behavior and TestFlight remain open. Earlier Expo Go observations are recorded below.

## Run prerequisite

The app uses native notifications, SQLite, calendar, and document/photo picker modules. The web release cannot verify native OS behavior. Full Xcode was installed for the 22 December physical iPhone run. Android platform tools were downloaded for the physical run. EAS is signed in as `@1saini1`. The [Android preview APK](native-build-record.md) has finished. Cloud simulator availability reports unavailable on the current account plan.

The project owner signed into EAS, and the project `@1saini1/await-mobile` is linked. Expo Go reminder delivery has already been reported by the owner on both phones. Use the checklist below to complete lifecycle checks in Expo Go. Calendar integration is not available in Expo Go; that feature needs a development build. The app now identifies web reminders as mobile-only. Do not record a device as tested until the installed app and OS versions are written below.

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
5. Turn reminders off. Confirm the pending reminder is removed, then turn reminders on and confirm future open items are scheduled again.
6. Resolve the item. Confirm its pending reminder is canceled.
7. Repeat with a recurring item. Resolve it and confirm the next occurrence is created and scheduled according to the recurrence interval.
8. If permission was denied, record the app message, enable permission in OS settings, and retry only if appropriate.
9. Force-close and reopen the app; confirm an already scheduled notification remains present. Reboot behavior is a separate optional check.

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

### 2026-12-14 — iPhone next-day reminder schedule

- **Environment:** iPhone 15 Pro, owner-reported iOS 27.2.1, Expo Go.
- **Action:** Edited the synthetic open `QA` follow-up from Dec 16 to Dec 15, 2026 using the Tomorrow quick-date control.
- **Observed:** The list showed “Tomorrow”; the app displayed “Device reminder set for 15 Dec 2026 at 9:00 AM.” The item remains open with the next-day reminder requested.
- **Limit:** This confirms app state and a successful scheduling API response. The OS notification queue and actual Dec 15 alert delivery are not yet verified. Cancellation of the prior alert was not independently inspected.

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

### 2026-12-13 — Additional native scenarios still open

- No confirmed failures are recorded for rescheduling, disabling, resolution cancellation, recurrence, or restart persistence; those scenarios have not been observed yet.
- The owner can complete the numbered checks above in Expo Go. Standalone iOS/Android build installation and calendar access require a development build; no such build has been created or installed.

### 2026-12-13 — Attempted follow-up through iPhone Mirroring

- **Environment:** Expo Go session on the owner's iPhone; iOS 27.2.1 was previously reported. The mirrored app showed the New follow-up form with a synthetic title, `qa ios lifecycle test`, and a future check-in date.
- **Result:** The title was entered, but taps on the visible Save follow-up control only moved the pointer; the form stayed open and no saved item was confirmed. No reminder lifecycle result is claimed from this attempt.
- **Automation availability:** Expo's local device automation tool reported that no local expo-mcp tunnel/device target was connected. Expo Simulators availability returned `available: false` for the linked `1saini1` account, so no cloud simulator session was started.
- **Boundary:** This is a test-environment blocker, not a confirmed app defect. Manual VoiceOver and TalkBack behavior was not observed. Continue from step 3 above when a working device-control path is available.

### 2026-12-14 — iPhone save smoke through fresh Expo Go tunnel

- **Environment:** iPhone 15 Pro shown in iPhone Mirroring; owner-reported iOS 27.2.1; Expo Go with a freshly restarted tunnel.
- **Test item:** Generic `Qa lifecycle ios`, check-in Dec 17, 2026; repeat interval 1 day; default reminder time 9:00 AM.
- **Observed:** “Follow-up saved” appeared, open count increased from 6 to 7, and the item appeared in the filtered Home list. This verifies native app launch, form save, and list rendering on iPhone.
- **Not observed:** OS scheduled-notification list/delivery, item detail/edit, reschedule, disable/cancel, resolving a recurring item, restart persistence, VoiceOver, or standalone build behavior. No reminder pass is claimed from the save toast alone.

### 2026-12-14 — iPhone reschedule and recurrence flow

- **Environment:** iPhone 15 Pro in iPhone Mirroring; owner-reported iOS 27.2.1; Await running in Expo Go. This was a development session, not a standalone build.
- **Test item:** Synthetic `Qa lifecycle ios`, initially due Dec 17, 2026, repeating every 1 day, with the 9:00 AM reminder setting.
- **Reschedule:** Changed the check-in to Dec 15 using the Tomorrow control and saved. The app showed “Follow-up updated,” and the detail view showed Dec 15 and the 9:00 AM reminder. No scheduling-error message appeared.
- **Resolve recurring item:** Marked the original resolved. The app showed “Closed; next reminder created”; the closed count increased, and a new open occurrence due Dec 16 appeared with 0% progress.
- **Background/foreground:** Opened iOS App Switcher and returned to Await. The resolved record and Dec 16 occurrence remained visible. The app was not force-closed or rebooted.
- **Boundary:** These observations verify the app's save/edit/recurrence/list flow and background/foreground persistence. The iOS scheduled-notification queue was not inspected, so old-alert cancellation, exactly-one-new-alert scheduling, and delivery at 9:00 AM remain unverified. Reminder disable/re-enable, non-recurring resolve cancellation, force-close/reboot delivery, Android lifecycle, VoiceOver/TalkBack, and standalone builds remain open.

### 2026-12-14 — iPhone VoiceOver spot check

- **Environment:** Owner-operated iPhone 15 Pro with VoiceOver enabled; Await open in Expo Go.
- **Home/navigation:** VoiceOver spoke the home headline, announced the Agenda action as a named button, and spoke the bottom navigation labels as Home, Calendar, Activity, Insight, and More.
- **New follow-up form:** The title field was announced by name and as a text field. The owner reports the date, repeat, notes, and Save controls also had clear names and roles. No record was submitted during this check.
- **Limit:** Owner-reported observations without an audio recording. Android TalkBack and broader screen-reader traversal remain to be checked.

### 2026-12-14 — Android TalkBack spot check

- **Environment:** Owner-operated Android phone with TalkBack enabled; Await open in Expo Go.
- **Observed:** The owner reports that the navigation, new-follow-up form fields, and Save control all had clear spoken names and roles. No data was entered or saved during this check.
- **Limit:** Owner report without an audio recording. This spot check does not cover full focus order, device notification lifecycle, or a formal accessibility audit.

### 2026-12-14 — Android reschedule and resolution check

- **Environment:** Owner-operated Android phone; Await running in Expo Go.
- **Test item:** Generic `QA reminder Android`; the owner reported editing the check-in date to tomorrow and then resolving the item.
- **Observed:** The owner reported “all clear,” with the reschedule and resolution actions completing without an app error.
- **Limit:** No screen recording or OS scheduled-notification queue was inspected. This is app-level evidence only; cancellation, repeat delivery, force-close/restart behavior, and exact alert delivery remain unverified.

### 2026-12-14 — Android app relaunch persistence

- **Environment:** Owner-operated Android phone; Await reopened in Expo Go after the app was closed from Recents.
- **Observed:** The owner confirmed the generic `QA reminder Android` item still appeared resolved after relaunch.
- **Limit:** No notification-queue inspection or post-restart alert delivery was observed. This verifies saved app state only.

### 2026-12-14 — iPhone reminder-date confirmation

- **Environment:** iPhone 15 Pro, owner-reported iOS 27.2.1; Expo Go connected to the refreshed tunnel.
- **Test item:** Synthetic `QA`, waiting status, no recurrence; changed its check-in from Dec 15 to Dec 16, 2026.
- **Observed:** After Save, the row displayed `16 Dec` and Await showed: “Device reminder set for 16 Dec 2026 at 9:00 AM.” This confirms the app's notification scheduling call returned success and the participant-requested date confirmation is visible in the native app.
- **Limit:** The OS scheduled-notification queue was not inspected and the Dec 16 alert has not yet been delivered. Cancellation, reminder disable/re-enable, and delivery after app restart remain unverified. The generic QA item remains open with its Dec 16 local reminder scheduled.

### 2026-12-15 — iPhone alert delivery follow-up

The owner answered “Yes, I saw it” when asked whether the generic iPhone QA reminder scheduled for Dec 15 at 9:00 AM appeared as a notification. This is a device-owner report from the Expo Go test. No OS queue, exact delivery timestamp, or notification history was independently inspected. The Dec 16 alert and post-restart delivery remain unverified.

## 2026-12-15 — Device queue inspection

The native follow-up details now include **Check device reminder**. It reads the OS scheduling API and shows permission and the count of pending notifications for that follow-up only. It does not modify the queue or establish delivery.

For each platform, use a fictional non-recurring follow-up due tomorrow. Check after saving, after editing to one day later, and after resolving. Expected counts are 1, 1, 0 when permission is allowed and the date is in the future. Reopen the resolved item from Trackers → Done to check it. Record actual counts and permission; a count of one does not establish the exact trigger date. The count is a snapshot of the API response.

For a separate recurring check, create a fictional item with a one-day repeat, resolve it, and check the new occurrence. Record its date and pending count. Actual alert delivery and delivery after a device restart require separate observation. The check is available in Expo Go on native platforms and is hidden on web.

### 2026-12-15 — iPhone and Android queue reports

The owner reported counts of 1 after save, 0 immediately after editing, and 0 after resolution on both devices. On a later check after waiting and reopening details, the owner reported 1 after edit on both. Permission and error-toast details were not included in that reply.

The initial zero may have been a read during an in-flight reschedule. The check now waits for the per-item reminder operation to finish before reading the OS queue. An automated test covers this ordering. The cause of the initial zero has not been independently established. The retest confirms the delayed queue read; the new wait logic is covered by an automated test. The exact cause of the initial zero remains unconfirmed.

### 2026-12-15 — Repeat occurrence reports

The owner confirmed that both iPhone and Android showed Dec 17 and one pending reminder for the new waiting occurrence after resolving a fictional item due Dec 16 with a one-day repeat. Permission was reported allowed on both devices. The owner did not provide a separate error log or exact scheduled trigger timestamp. These are Expo Go reports. Alert delivery on Dec 17, after a device restart, and standalone builds remain unverified.

### 2026-12-15 — Relaunch queue follow-up

The owner reported one pending reminder for the new QA repeat occurrence on both iPhone and Android after closing Expo Go from Recents and reopening Await. This confirms the reported queue snapshot after app relaunch. It does not verify delivery after a device reboot or at the scheduled time.

### 2026-12-16 — QA lifecycle alert delivery

The owner reported receiving the QA lifecycle test alert on both iPhone and Android today. Exact delivery times and reboot state were not reported. This does not establish delivery of the separate Dec 17 recurring occurrence.

In a follow-up, the owner confirmed both phones received today's alert after reboot. This is owner-reported delivery in Expo Go. Exact timestamps and notification history were not independently inspected. The Dec 17 recurring occurrence remains unverified.

On Dec 16 the owner clarified that the QA alerts came from Expo Go. The independently installed Home Screen web apps are a separate installation and do not schedule native reminders.

### 2026-12-17 — QA notification follow-up

The owner reports receiving the QA notification again this morning on both iPhone and Android. The reminder was set for 9:00 AM. This is consistent with the previously scheduled Dec 17 recurring occurrence. Exact delivery timestamps and notification identity were not independently verified.

## 2026-12-18 — standalone preview validation

**Android preview built successfully. Physical-device evidence is pending.** The Android internal preview was built from [commit 5584f22](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/5584f22) in the [EAS build dashboard](https://expo.dev/accounts/1saini1/projects/await-mobile/builds/545fb337-2429-49c5-a023-390d655c129b). EAS finished the APK at 08:19 UTC on 18 December. Installation and device results remain pending. The [build record](native-build-record.md) records the build metadata. The development profile requires Metro for development. Use the preview profile for standalone tests.

1. Install the Android preview from the EAS build page, which now shows Finished. The owner also has a local APK in Downloads, identified in the [build record](native-build-record.md). Transfer it to the phone through a trusted method if needed. Allow installation from that source only if trusted, then disable that permission again. Keep Expo Go and the web app installed so their separate data is preserved.
2. Open the installed Await icon. Record the phone model, OS version, app version and build ID. Allow notifications when prompted and record the result. Use fictional data only.
3. Create `QA preview repair` for tomorrow. Open its details and select **Check device reminder**. Record permission and pending count.
4. Edit its check-in to the next day. Wait for the save confirmation, reopen details and check again. Expect one pending reminder. Record the actual count and date.
5. In Settings, turn Local reminders off. Check the item again and record the count. Turn reminders on and recheck. Expect zero then one if permission is allowed.
6. Resolve the item. Check the pending count again. Create a separate item with a one-day repeat, resolve it, and check the new occurrence and its reminder.
7. For delivery, leave a fictional item scheduled for 9:00 AM on a future day. Close the app and record whether the alert appears, its actual time, and whether the device was restarted. Check the next recurring occurrence separately. A pending count alone does not prove delivery.
8. Return anonymous results using the table below. Screenshots may be cropped to the fictional item and permission result. Do not share account details.

| Platform | Device / OS | Build ID / date | Permission | Save / edit | Off / on | Resolve | Repeat | Delivery / reboot |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Android | Pending | Pending | Pending | Pending | Pending | Pending | Pending | Pending |
| iOS | Pending | Pending | Pending | Pending | Pending | Pending | Pending | Pending |

An iOS ad hoc preview needs an Apple Developer team and a registered device. If you already have access, use `npx --yes eas-cli@latest device:create` and complete the Apple signing flow privately. Do not send passwords or signing keys in chat. If no membership is available, keep iOS standalone pending and use the existing Expo Go reports as limited evidence. See [native release setup](native-release.md).

## 2026-12-19 — updated Android preview

Use the [19 December preview](native-build-record.md) from commit edae025 for the new account-free first-run flow. The local APK name and checksum are in the build record. The earlier Expo Go observations remain separate.

On Android, open the installed preview, choose **Open local workspace**, then **Try a sample follow-up**. Save it, open its history, try the draft, and mark it resolved. Samples do not schedule alerts. Delete the sample from its details. Then use a separate fictional real follow-up to run the notification lifecycle steps above. Record actual results in the platform table. No standalone device result has been collected yet.

## 2026-12-21 — Android physical preview

The Redmi Note 7 Pro running Android 10 installed the standalone preview from commit [edae025](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/edae0256edcc57b7bdac1fd738244672b4e982c1). The installed APK matched the downloaded SHA-256 in the [build record](native-build-record.md). The user tapped through the screens while USB inspection checked the app state and Android alarm list.

| Check | Observed result |
| --- | --- |
| First run | Startup, local workspace, sample details, draft and resolution were opened. |
| Save | Permission allowed and one pending reminder for 24 December at 9:00 AM local. Android listed one alarm. |
| Edit | The check-in moved to 28 December. The app reported one pending reminder and Android listed the new alarm. |
| Off and on | Turning reminders off removed the app alarm and the app reported zero. Turning them on restored one alarm and the app reported one. |
| Resolve | The resolved item showed zero pending reminders and no Await alarm remained. |
| Repeat | Resolving a daily repeat created a waiting entry with one pending reminder. The later entry was subsequently edited to 26 December. |
| Force stop and reopen | The saved entry remained. The app reported one pending reminder, but the Android alarm list no longer contained an Await alarm. |

The screenshots show synthetic records only. See [saved](evidence/android-2026-12-21/pending.png), [rescheduled](evidence/android-2026-12-21/rescheduled.png), [resolved](evidence/android-2026-12-21/resolved.png) and [recurring](evidence/android-2026-12-21/recurring.png).

The phone ran Android 10. [Expo's Android notification guidance](https://docs.expo.dev/versions/v58.0.0/sdk/notifications/) explains that exact alarms on Android 12 and later require special access. Await does not currently declare that permission, so the 9:00 AM target may be delayed on newer Android versions. Verify delivery on a modern device.

Commit [5dd71ba](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/5dd71ba) rearms future Android alarms on launch because the notification registry can retain a record after a force stop removes the OS alarm.

The [replacement preview](native-build-record.md) was installed in place and its checksum matched. A force stop removed the Await alarm. Relaunching restored one Android alarm for 26 December at 9:00 AM local. The saved entry remained and the app reported one pending reminder. See [recovery evidence](evidence/android-2026-12-21/recovery.txt) and the [app screen](evidence/android-2026-12-21/recovered.png).

The user then scheduled a synthetic delivery check for 22 December and put the app in the background. Android listed an alarm for 9:00 AM local on 22 December. Actual delivery, reboot behavior and standalone iOS checks remain open.
