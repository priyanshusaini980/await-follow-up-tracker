# Lifecycle coverage and depth

**Evidence review:** 2026-12-17

**Rubric weight:** 30 points

**Status:** Evidence complete for the documented eight-stage scope. This status describes the evidence record. Judging and points remain with the organizer.

The workshop began on Dec 8, 2026. The [30-day plan](plan.md) records the intended sequence and exit conditions. Work progressed earlier than some planned windows. The [dated evidence pack](evidence-pack.md) preserves decisions and results in order.

## 1. Understand

**Question:** How do people keep track of what someone else owes them and when to check again?

**Work and result:** A project-owner account and five adult external short-form interviews covered repairs, payments, applications and meeting coordination. The external accounts met the numeric interview target. Manual checks across messages, notes and calendars exposed uncertainty and planning costs. A later outside-network comparison supplied one additional workflow example.

**Decision:** Focus on a waiting item, its next check-in and contact history. Keep the hypothesis provisional. The five interviewees came through the owner's network, and the outside-network comparison used an estimated baseline.

**Evidence:** [Interview synthesis](understand-synthesis.md), [problem fit and comparison](problem-fit.md).

## 2. Plan

**Question:** What is the smallest useful flow, and how will its success be measured?

**Work and result:** The plan anchors the workshop date, scope, risks, stage exit conditions and the target of four out of five people creating and finding a check-in unaided. Two anonymous reviewers supplied brief feedback. V01 reported no concerns. V02 identified inconsistent web and mobile reminders.

**Decision:** Prioritize capture, next check-in, finding, updating and resolution. Keep integrations deferred and label reminders as mobile-only on web. The full review walkthrough and detailed assistance levels were not captured.

**Flow:** Capture a waiting item → set the next check-in → find the item → update or resolve it → create the next occurrence when repeating.

**Evidence:** [Plan](plan.md), [review and usability notes](field-validation-pack.md), [criteria review](criteria-review-2026-12-15.md).

## 3. Build

**Question:** Can the core flow work locally across the intended platforms?

**Work and result:** The Expo app implements creation, search, filtering, editing, contact history, resolution and recurrence. Native storage uses SQLite-backed storage. The installable web release uses IndexedDB, migrates earlier browser storage and caches the app shell for offline reopening. Local account profiles are encrypted; follow-up records remain unencrypted.

**Decision:** Keep the working local-first flow and clearly identify unavailable cloud and integration features. The overdue recurrence rule advances from today when the prior date has passed.

**Evidence:** [App source](../await-mobile/App.js), [recurrence rule](../await-mobile/src/lib/recurrence.js), [web storage](../await-mobile/src/lib/storage.web.js), [offline release script](../await-mobile/scripts/prepare-web-release.cjs).

## 4. Test

**Question:** Can people complete the core flow and can saved work survive a restart?

**Work and result:** Five of five usability participants confirmed unaided creation and date finding. T01 was observed and T02–T05 were self-reported. Twenty automated tests, lint and the exported-web offline restart check passed in the Dec 17 update. Native Expo Go flows and queue snapshots were reported on both phones.

**Decision:** Retain the core flow and make rescheduling confirmations date-specific. Browser tests and mocked scheduler tests cover their stated scopes; they do not establish signed native-build behavior.

**Evidence:** [QA record](qa-record.md), [field validation](field-validation-pack.md), [offline check](../await-mobile/scripts/offline-release-check.cjs), [native checklist](native-device-checklist.md).

## 5. Review

**Question:** What changed after feedback and which risks remain?

**Work and result:** Desk review, keyboard and automated accessibility checks, owner-reported VoiceOver and TalkBack spot checks, and participant feedback informed the product. T01 expected the reminder to move after a date edit. V02 flagged platform inconsistency. A public listing comparison found similar products, limiting originality claims.

**Decision:** Show the updated check-in date, clarify native reminder support, improve labels and contrast, and retain the local-first scope. Formal accessibility certification, a security audit and broader market validation remain open.

**Evidence:** [Review findings](review.md), [criteria review](criteria-review-2026-12-15.md), [problem fit](problem-fit.md).

## 6. Document

**Question:** Can another person inspect the work and reproduce the checks?

**Work and result:** The repository includes setup instructions, the eight-stage plan, QA and automation records, privacy boundaries, release instructions, model and effort attribution limits, and dated Codex work logs. The evidence pack links to supporting artifacts.

**Decision:** Separate observed results, participant reports, automated checks and unverified cases. Keep personal information and private attachments out of the repository.

**Evidence:** [Documentation completion](documentation-completion.md), [README](../README.md), [evidence pack](evidence-pack.md), [model and effort record](model-and-effort-discipline.md), [capability map](codex-capability-fit.md).

## 7. Ship

**Question:** Can the app be opened independently of the development computer?

**Work and result:** The public repository contains the source and commit history. GitHub Pages hosts the installable web release. A clean browser verified the published app; an offline restart retained a saved record and attachment. The owner also reported home-screen use on both phones.

**Decision:** Use a static, installable web release for the runnable deliverable. Initial installation requires internet access. Browser data can be cleared by the device, and there is no cloud backup or sync. The web release is independent of the [Android preview APK](native-build-record.md). Standalone device verification remains pending.

**Evidence:** [Live Await](https://priyanshusaini980.github.io/await-follow-up-tracker/), [public source](https://github.com/priyanshusaini980/await-follow-up-tracker), [release readiness](release-readiness.md).

## 8. Automate

**Question:** Can a future check-in produce a useful local reminder and handle changes safely?

**Work and result:** With permission, native code schedules a 9:00 AM local alert for a future check-in. Edits replace the matching reminder, and resolution cancels it. Resolving a repeating item creates the next occurrence. Both phones reportedly showed queue counts after save, edit and resolution and a pending next occurrence. The owner reported QA alerts after reboot on Dec 16 and again on the morning of Dec 17 in Expo Go.

**Decision:** Keep reminders opt-in and platform-specific. Exact alert timestamps and identity were not independently inspected. Disable/re-enable on physical devices and standalone-build delivery remain optional follow-up checks. The web app does not schedule native alerts.

**Evidence:** [Automation record](automation-record.md), [native checklist](native-device-checklist.md), [reminder controller](../await-mobile/src/lib/reminder-controller.js).

## Coverage decision

All eight stages have a dated plan, work or result, a decision and linked evidence. The strongest end-to-end evidence is the runnable web release and the recorded create/find and offline checks. Human research remains a small convenience sample and native alert results are owner-reported. The evidence supports complete documentation of lifecycle coverage for this scope. It does not establish a judge's score or completion of every optional validation.

## 2026-12-18 — improvement evidence

The [study kit](outside-network-study.md) prepares new outside-network interviews and observed usability sessions. Results remain pending. Existing interview and usability totals above retain their original scope.

Build now includes an [editable local composer and merge-only JSON backup](product-improvement-2026-12-18.md). Test and Review include [28 unit tests, browser workflow, offline restart and accessibility checks](qa-record.md) and the [dated interaction findings](review.md). The web date input and update notice were added after browser checks exposed their respective problems.

Ship has a [verified Pages run](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/50252068240) and a refreshed live-browser check. An [Android internal preview APK](native-build-record.md) finished. Automate still needs standalone device observations, as described in the [run sheet](native-device-checklist.md). The previous Expo Go reports remain separate.

## 2026-12-19 — judge-first update

The [README](../README.md) now leads with the rubric and current app captures. The [first-run flow](../await-mobile/src/components/WelcomeScreen.js) opens a new local workspace without registration. The opt-in sample guides visitors through history, drafting and resolution. [QA](qa-record.md) records the passing local and live checks. Independent interviews and standalone device observations remain pending.
