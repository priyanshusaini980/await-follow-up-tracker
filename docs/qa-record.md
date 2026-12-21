# Test — dated QA record

**Date:** 2026-12-11  
**Scope:** Isolated web smoke test and focused recurrence unit tests.  
**Environment:** Expo web preview at `http://127.0.0.1:8082/` on an isolated `127.0.0.1` origin, plus the exported static build served from `await-mobile/dist/` at `http://127.0.0.1:8099/`. The isolated origins have separate browser storage from the user's `localhost` app tab.  
**Evidence boundary:** Owner-observed iPhone VoiceOver and Android TalkBack spot checks are recorded below; a formal accessibility audit remains open. No participant usability study, standalone iOS/Android build, or security test was performed. The owner-reported Expo Go reminder delivery is recorded in `native-device-checklist.md`. Open checks are unverified coverage, not confirmed bugs.

## Browser smoke checks

| Check | Result | Observation |
| --- | --- | --- |
| Load sample workspace | Pass | Four visibly generic example items appeared after hydration. |
| Create and save a follow-up | Pass | A disposable QA item appeared in the isolated browser origin and open-item count increased. |
| Open details | Pass | Title, contact, next check-in, repeat interval, context, and activity were visible. |
| Resolve a recurring item | Pass | Original item moved to Resolved; a new open instance seven days later was created. |
| Search | Pass | Searching `QA smoke` retained the matching item. |
| Completed filter | Pass | The resolved QA item remained visible under Completed. |
| Reload persistence | Pass | The isolated QA item and resolved state were still present after browser reload. |
| Responsive presentation | Pass, visual spot check | The 573 px wide browser view showed readable cards and the bottom navigation without horizontal page overflow in the captured viewport. |
| Exported static build | Pass | Clean local server loaded `/` and direct `/more`; the challenge stages and current evidence-qualified statuses rendered. |

The test record was created only on `127.0.0.1`, not in the user's `localhost` app storage.

## Automated checks

- `npm test`: 4 recurrence rule tests passed (future due date, overdue date, due today, and whole-day/zero interval handling).
- `npm run lint`: passed.
- `npx tsc --noEmit`: not applicable; the project contains JavaScript and no `tsconfig.json`, so TypeScript printed its usage rather than type-checking the app.
- `npx expo-doctor`: 20/20 checks passed on 2026-12-11.

## Engineering verification — 2026-12-13

- `npx expo install --fix` aligned Expo SDK 58 packages after Expo Doctor found version drift: `expo` `~58.1.3`, `expo-router` `~58.1.0`, and `expo-sqlite` `~58.0.19`.
- `npx expo install --check`: dependencies up to date.
- `npx expo-doctor`: 20/20 checks passed.
- `npm test`: all 4 recurrence cases passed; `npm run lint` passed; `npx expo export --platform web` completed.
- Added `npx expo install --check` to the Pages workflow so CI catches future SDK package drift.
- `npm audit` reports 3 moderate findings through Expo's build tooling dependency tree (`@expo/fingerprint` / `minimatch`). Expo's [SDK 58 advisory investigation](https://github.com/expo/expo/issues/52735) says the affected tooling is not included in the production app bundle and does not constitute an app runtime vulnerability. No broad override was added because it risks breaking Expo or lint tooling; recheck after upstream SDK package updates.
- Static control audit found missing button roles/names on voice information, agenda opening, calendar/admin/privacy information, sample reset, and attachment removal controls. Added explicit button roles and accessible labels; the attachment removal target is now at least 44 × 44 px. Source scan now finds no `Pressable` without a button role in `App.js`, `WelcomeScreen.js`, or `AuthFlow.js`.

## Engineering verification — 2026-12-13

- Core web flow has an isolated browser smoke record and a deployed keyboard spot check. Automated unit coverage remains narrow (four recurrence cases); participant Test sessions are still pending.
- Responsive browser layout was checked at 320×740, 768×900, and 1440×900: document width matched viewport width at all three sizes and the screens remained readable. This is a spot check, not full device/browser coverage.
- A browser accessibility-tree spot check confirmed named controls and modal fields. This is not a VoiceOver, TalkBack, or formal accessibility review.
- A source-level accessibility audit now finds explicit roles and names on all `Pressable` and `Switch` controls in the three app UI files; form fields have explicit labels or receive one through `FormField`. Labels were added for the welcome continuation, auth actions, agenda action, theme switch, and reminder switch hint. This source audit is not a native screen-reader pass.
- Standalone iOS/Android builds and reminder rescheduling, disabling, cancellation on resolve, recurrence, and restart persistence remain unverified. Expo Go delivery at 9 AM is owner-reported, not a standalone build result. These open checks have not produced a known failure.
- On 2026-12-13, an iPhone Mirroring attempt showed the new-item form and accepted a synthetic title, but taps did not activate Save. Expo local device automation had no connected device target, and Expo Simulators was unavailable on the linked account plan. No item save or reminder lifecycle pass is inferred from that attempt.
- `npm test` (4/4), `npm run lint`, `npx expo install --check`, and `npx expo-doctor` (20/20) were rerun on 2026-12-13 and passed. These code and dependency checks do not replace native device or screen-reader testing.
- On 2026-12-14, the iPhone 15 Pro Expo Go run saved `Qa lifecycle ios` (Dec 17 check-in, one-day repeat). The “Follow-up saved” message appeared, the open count increased from 6 to 7, and the item rendered in the filtered list. This is a native launch/save smoke only; reminder scheduling, detail/edit, recurrence completion, and screen-reader behavior remain unverified.
- The web preferences screen now labels reminders “Mobile only” and states that 9:00 AM device alerts are supported in the iOS and Android app. Web code skips notification scheduling APIs, avoiding unsupported browser calls.

## Remaining test work

- Keyboard navigation spot check on the deployed web build passed on 2026-12-12 after the modal close control received an accessible name. Owner-reported VoiceOver and TalkBack spot checks are recorded on 2026-12-14; broader focus-order review and formal accessibility audit remain open.
- Run the same core tasks with 3–5 participants and log anonymous observations in the Understand/Test records.
- Verify local notification cancellation, disable/re-enable, and delivery after force-close/restart on devices. The owner reports synthetic reminders delivered at 9:00 AM on both phones in Expo Go on 2026-12-13; iPhone app-level reschedule/repeat and Android reschedule/resolve flows were also checked on 2026-12-14. iOS 27.2.1 and Android 17 are recorded. Standalone builds, native document/photo selection, and calendar editing remain separate development-build checks.
- This workstation selects Xcode Command Line Tools, not full Xcode; `simctl`, Android `adb`, and emulator tools are unavailable. EAS is authenticated, but no builds exist and cloud simulator availability is false on the current plan. Calendar testing needs a development build. See [`native-device-checklist.md`](native-device-checklist.md).
- The physical-device screen-reader spot checks have owner-reported results; continue broader traversal if time allows and record actual outcomes rather than treating any untested area as a defect.

## iOS native lifecycle smoke — 2026-12-14

- **Platform:** iPhone 15 Pro in iPhone Mirroring; iOS 27.2.1 reported by the owner; Expo Go, not a standalone build.
- **Reschedule:** Changed the synthetic daily `Qa lifecycle ios` follow-up from Dec 17 to Dec 15. “Follow-up updated” appeared, and the item detail showed Dec 15 with the 9:00 AM reminder setting.
- **Resolve/repeat:** Marked it resolved. The closed count increased, “Closed; next reminder created” appeared, and a fresh occurrence due Dec 16 was visible.
- **Background/foreground:** The two records remained visible after opening iOS App Switcher and returning to Await. The app was not force-closed.
- **Limit:** This verifies the app's edit and recurrence UI flow, not the OS notification queue, cancellation, exact delivery, force-close/reboot, or Android lifecycle. VoiceOver/TalkBack and participant sessions remain open.
- **Web account smoke:** A synthetic registration on the isolated local web origin entered the Await workspace. Username/password re-login and direct encrypted-storage inspection were not completed.
- **Automated checks:** `npm test` passed 4/4 recurrence cases, `npm run lint` passed, `npx expo install --check` reported dependencies up to date, `npx expo-doctor` passed 20/20 checks, and Expo web export completed.

## 2026-12-14 — Published release verification

- GitHub Actions Pages workflow [49245714980](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49245714980) completed successfully for commit `e18643e`.
- The deployed root `https://priyanshusaini980.github.io/await-follow-up-tracker/` returned HTTP 200 after the deployment.
- The current runnable web release and repository evidence pack are available publicly. This does not close the physical-device, screen-reader, or participant review items in `docs/release-readiness.md`.

## 2026-12-14 — Reminder lifecycle implementation review

- Reviewed `await-mobile/App.js`: scheduling first cancels existing scheduled alerts for the same item, then checks the local-reminder preference, resolved status, and due date before requesting permission and scheduling the 9:00 AM alert. Resolving or deleting an item calls cancellation; resolving a repeating item also schedules the next occurrence. Turning reminders off cancels alerts for open and closed records; turning them on reschedules open records.
- No missing app-level branch was found in this source review. The Expo notification queue and operating-system delivery were not inspected; the iPhone and Android runtime checks listed in `docs/native-device-checklist.md` remain open.

## 2026-12-14 — iPhone VoiceOver spot check

- **Environment:** Owner-operated iPhone 15 Pro with VoiceOver enabled; Await open in Expo Go.
- **Observed announcements:** The home headline was spoken. The Agenda action was announced by name as a button. The bottom navigation labels were reported as Home, Calendar, Activity, Insight, and More. The new-follow-up title input had its field name and was identified as a text field. The remaining date, repeat, notes, and Save controls were reported to have clear names and roles.
- **Limit:** Results were reported by the owner while operating the phone; no audio recording was captured. Android TalkBack, focus order beyond this path, and formal accessibility review remain open.

## 2026-12-14 — Android TalkBack spot check

- **Environment:** Owner-operated Android phone with TalkBack enabled; Await open in Expo Go.
- **Observed:** The owner reports that the navigation controls, follow-up form fields, and Save control were all announced with clear names and roles. No record was submitted during this check.
- **Limit:** Owner report without an audio recording. Focus-order coverage beyond the traversed path and formal accessibility review remain open.

## 2026-12-14 — Android app-state relaunch check

- After closing Expo Go from Recents and reopening Await, the owner confirmed the generic `QA reminder Android` item remained resolved.
- This verifies persisted app state, not scheduled-notification retention or delivery after restart; those OS-level results remain unverified.

## 2026-12-14 — T01 observed web usability session

- **Consent/environment:** T01 consented to anonymous notes and used the public web release with fictional data. The participant's exact device and browser were not recorded.
- **Tasks:** Correctly described Await's purpose; created a fictional refund follow-up due Dec 16; found that check-in date; changed it to Dec 17 and resolved the item. T01 confirmed creation, finding, editing, and resolution were completed without UI help.
- **Feedback:** No confusing task step was reported. T01 expected the reminder to move to Dec 17 and the old reminder to be cancelled; a date-specific confirmation would be clearer and more reassuring.
- **Decision/change:** The save toast now includes the updated check-in date. On native platforms, a second confirmation reports the reminder date only after scheduling succeeds.
- **Verification:** Four unit tests passed, lint passed, and Expo web export completed. Pages workflow [49282140433](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49282140433) succeeded; the live root returned HTTP 200. On iPhone Expo Go, the date-specific native confirmation was observed on 2026-12-14; a participant retest of the web message remains open.
- **Limit:** One session is an initial signal only. It does not meet the planned 3–5 session sample or the 4-of-5 success target. Native confirmation was observed separately on iPhone; participant retesting of the web copy remains open.

## 2026-12-14 — T02 participant-reported web usability session

- **Consent/environment:** T02 agreed to anonymous notes and reported using the public web app with fictional data. Exact device/browser and direct observation were not established.
- **Tasks:** T02 reported completing all four core tasks (understand, create, find, edit and resolve); the report identifies Dec 14 as the original check-in and Dec 15 as the edited date. Assistance level and individual task outcomes were not captured.
- **Confirmation:** T02's sentence about the updated date and rescheduled reminder was a paraphrase. The current web toast is “Follow-up updated · next check-in [date]”; the public web app does not schedule device-local reminders.
- **Limit:** This is participant-reported completion, not independently observed task performance. Combined evidence is three sessions; the 4-of-5 success target is not established.

## 2026-12-14 — T03 live-web usability session (participant report)

- T03 agreed to anonymous notes. After first being unable to locate the app, they opened the public link and confirmed using the live web interface with fictional data.
- T03 reported, without assistance, understanding Await, creating an application follow-up due Dec 17, finding its date, changing it to Dec 18, and resolving it. No app error was reported.
- T03 suggested the wording “Check-in date successfully updated to December 18, 2026.” They did not confirm that this was the exact toast displayed. The live web toast is “Follow-up updated · next check-in Dec 18, 2026.”
- This is participant-reported rather than directly observed. Do not treat the suggested text as a verbatim observation.

## 2026-12-14 — iPhone local reminder confirmation

- In Expo Go on iPhone 15 Pro, edited the generic open `QA` item's check-in from Dec 15 to Dec 16, 2026.
- The item row updated to `16 Dec`; the app displayed “Device reminder set for 16 Dec 2026 at 9:00 AM.” The scheduling API call returned success.
- The OS notification queue and delivery were not inspected. The test item remains open with a local alert scheduled for Dec 16 at 9:00 AM.

## 2026-12-14 — iPhone next-day reminder schedule

- Edited the generic open `QA` follow-up from Dec 16 to Dec 15, 2026 in Expo Go on iPhone 15 Pro (owner-reported iOS 27.2.1).
- The item now shows “Tomorrow”; toast: “Device reminder set for 15 Dec 2026 at 9:00 AM.” It remains open for delivery verification.
- This verifies the date edit and a successful local scheduling API response, not OS queue contents, previous-alert cancellation, or actual delivery.

## 2026-12-14 — Expo Go tunnel recovery

- The prior Expo tunnel process had logged “Tunnel connection has been closed”; the old QR consequently returned HTTP 502 with no server connected.
- Restarted Expo with `npx expo start --tunnel --port 8085`. The new tunnel endpoint returned HTTP 200, and a QR generated for that address opened Await in Expo Go on iPhone.
- The fresh Metro bundle contained the reminder-date confirmation update, and the native confirmation was observed after editing the synthetic QA item. This was a development-tunnel outage, not a deployed-app failure.

## 2026-12-17 — Native QA notification follow-up

- **Owner-reported pass:** The morning QA notification arrived on both iPhone and Android. The reminder was set for 9:00 AM. Earlier reports covered queue counts after save, edit and resolve, and the next daily occurrence on both phones.
- **Scope:** Expo Go. The report is consistent with the Dec 17 recurring alert. Exact timestamps and notification identity were not independently inspected.
- **Remaining:** Verify disable/re-enable and delivery in standalone native builds when those builds are available.

## 2026-12-18 — composer, backup and web workflow

- [Unit tests](../await-mobile/tests) passed 28/28, including calendar boundaries, message generation, restore collisions, legacy contact text and retained sample labels. [TypeScript configuration](../await-mobile/tsconfig.json) checks the three pure JavaScript modules listed there.
- Lint, Expo SDK dependency check and Expo Doctor passed, with 20/20 Doctor checks. Android and iOS JavaScript exports passed. These exports do not establish signed native builds.
- [Browser smoke](../await-mobile/scripts/workflow-smoke.cjs) passed creation, explicit date selection, draft history and clipboard, sent logging, resolution, JSON download and merge, reload and delete confirmation. It used fictional data in an isolated browser profile.
- [Offline restart check](../await-mobile/scripts/offline-release-check.cjs) passed IndexedDB migration, server shutdown, browser restart and offline edits.
- [Accessibility audit](../await-mobile/scripts/a11y-audit.cjs) reported no selected axe violations on registration, dashboard, form, details, contact log, composer, settings and dark dashboard. Keyboard focus and activation of Settings passed. The 640px viewport at 200% CSS zoom had no horizontal overflow.
- The dependency audit reported six moderate entries and no high or critical entries. [Secret scan](../await-mobile/scripts/secret-scan.cjs) checks tracked text for a limited set of high-confidence formats. Neither check is a penetration test.

## 2026-12-18 — deployment update notice

[Pages run 50252068240](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/50252068240) passed for commit 5584f22. The [live app](https://priyanshusaini980.github.io/await-follow-up-tracker/) showed the new backup controls after a browser refresh. The already-open tab retained its older JavaScript until reload.

The [update check](../await-mobile/scripts/update-release-check.cjs) passed a simulated service-worker update, dismissal and voluntary reload. First installation stays quiet. The notice never automatically reloads an editing session. The offline restart check passed again.

[Pages run 50253419100](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/50253419100) passed for commit 86c98d5. The live browser showed Backup and restore, the live page returned HTTP 200, and the deployed worker matched the local export by SHA-256. The [Android preview](native-build-record.md) completed as an APK. Physical-device tests remain pending.

The [Android development build](native-build-record.md) also finished as an APK on 18 December. The native packages were built successfully. Device execution remains unverified.

## 2026-12-19 — first-run and judge experience

- [28 unit tests](../await-mobile/tests), lint, scoped TypeScript check, SDK compatibility and Expo Doctor passed. Doctor reported 20 of 20 checks.
- The [browser workflow](../await-mobile/scripts/workflow-smoke.cjs) passed the opt-in sample walkthrough, existing-account gate, normal create/find, composer, resolve, JSON merge, reload and delete checks. The existing-account check uses a synthetic stored profile and does not verify real credential entry.
- The [accessibility scan](../await-mobile/scripts/a11y-audit.cjs) found no selected axe violations on the tested web screens, including welcome, sample form and challenge evidence. Keyboard activation of the local workspace passed. The 640px and 200% CSS zoom check passed.
- [Offline restart](../await-mobile/scripts/offline-release-check.cjs) passed legacy migration and offline editing after browser restart. The [update check](../await-mobile/scripts/update-release-check.cjs) passed dismissal and voluntary reload.
- The high-severity dependency audit and limited secret scan passed. Six moderate advisories remained. Full security and accessibility certification were not performed.
- Screenshots in [the README](../README.md#screens) were captured from the exported app with fictional data. Physical native checks remain pending.

[Pages run 50485444319](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/50485444319) passed for [commit edae025](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/edae0256edcc57b7bdac1fd738244672b4e982c1). A fresh isolated browser opened the [live app](https://priyanshusaini980.github.io/await-follow-up-tracker/) with HTTP 200, completed the sample, draft and resolve flow, and verified the challenge submission status. No page errors were reported.

The [updated Android preview](native-build-record.md) finished from edae025. The downloaded APK passed ZIP integrity checking. Physical installation, notification delivery and native file handling remain pending.

## 2026-12-21 — Android physical check

The [physical run](native-device-checklist.md#2026-12-21--android-physical-preview) on a Redmi Note 7 Pro verified the standalone APK checksum, first run and the reminder lifecycle through recurrence. Force stop removed the Android alarm even though the app still reported a pending notification after reopening. Commit [5dd71ba](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/5dd71ba) adds launch recovery. Nine reminder controller tests passed. The replacement restored an Android alarm after a force stop and relaunch on the phone. Actual delivery remains open.
