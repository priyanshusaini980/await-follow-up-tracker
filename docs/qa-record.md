# Test — dated QA record

**Date:** 2026-12-11  
**Scope:** Isolated web smoke test and focused recurrence unit tests.  
**Environment:** Expo web preview at `http://127.0.0.1:8082/` on an isolated `127.0.0.1` origin, plus the exported static build served from `await-mobile/dist/` at `http://127.0.0.1:8099/`. The isolated origins have separate browser storage from the user's `localhost` app tab.  
**Evidence boundary:** No participant usability study, agent-run standalone iOS/Android build, notification delivery test, screen-reader review, formal accessibility audit, or security test was performed. Owner-reported Expo Go device sessions are recorded in `native-device-checklist.md`.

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

## Remaining test work

- Keyboard navigation spot check on the deployed web build passed on 2026-12-12 after the modal close control received an accessible name. Screen-reader review, focus containment, and small/large viewport keyboard checks remain open.
- Run the same core tasks with 3–5 participants and log anonymous observations in the Understand/Test records.
- Verify iOS and Android builds, permissions, local notification delivery/cancellation, native document/photo selection, and calendar editing on devices or development builds. The owner has both an iPhone and an Android device available (confirmed 2026-12-12). On both, notifications are allowed and a synthetic item due 2026-12-13 was saved in Expo Go; delivery and scheduling still need confirmation. iOS 27.2.1 and Android 17 were recorded; Android permission was already allowed before this run.
- This workstation currently selects the Xcode Command Line Tools, not full Xcode (`xcodebuild` requires Xcode and `simctl` is unavailable); Android `adb` and emulator tools are not installed. Expo Go can be used for the local-notification checks with the running SDK 58 tunnel; calendar testing still needs a development build. See [`native-device-checklist.md`](native-device-checklist.md).
- Repeat layout checks at representative small and large viewports.
