# Await — 30-day build plan

**Lifecycle stage:** 2. Plan  
**Plan drafted:** 2026-12-11  
**Official stage names recorded:** 2026-12-11, supplied by the user  
**Workshop date:** 2026-12-08 (supplied by the user on 2026-12-11).
**Challenge window:** One month from the workshop date; the calendar-month anniversary is 2027-01-08. The organizer's exact cutoff time/time zone was not provided. The 30-day work sequence below uses workshop day as Day 1.

## Objective

Build and validate a focused, local-first version of Await: a place to capture what someone is waiting on, the context, and when to follow up. Five external adult short-form interviews are now recorded, meeting the 3–5 numeric target; all came through the project owner's existing network, so the product hypothesis remains provisional and independent market validation is still needed.

## Decisions and constraints

- Use the confirmed lifecycle sequence: Understand, Plan, Build, Test, Review, Document, Ship, Automate.
- Keep the first release useful for personal, work, study, and service follow-ups.
- Preserve on-device storage and device reminders. Do not add tracking, credentials, or external data collection.
- Keep examples generic and resettable. Do not treat sample records as user research.
- Explain that message drafts use a local template, and that local reminders are not remote push notifications.
- Prioritize a working vertical slice and real user feedback over adding integrations.

## Product scope

### Core release

- Capture an item with a short title, category, contact, context, and next check-in date.
- Review, search, filter, update, and resolve waiting items.
- Keep records on the device and make sample data easy to restore.
- Offer optional local reminders for a check-in date, with permission and clear controls.
- Keep the web view responsive, readable, keyboard usable, and accessible with strong contrast.

### Defer until research supports the need

Accounts, shared trackers, cloud sync, email/WhatsApp integrations, AI-generated messages, screenshot OCR, voice transcription, widgets, and remote notifications. Keep their current “setup needed” explanations accurate.

## 30-day sequence

**Schedule check (2026-12-13 update):** The planned Understand window (Dec 8–10) elapsed before interviews were gathered. By Dec 13, five adults had completed short-form chat interviews about a repair delay, two payment delays, an application delay, and meeting coordination. This meets the numeric target; the sessions were not full 15-minute guide interviews and all participants came through the project owner's existing network, so independent market validation remains open. Continue plan review and participant testing; do not imply validation beyond the evidence. The calendar-month anniversary is Jan 8, 2027, but the organizer's exact cutoff is unknown.

| Stage | Relative days | Work | Evidence / exit condition |
| --- | --- | --- | --- |
| 1. Understand | 1–3 (Dec 8–10, 2026) | Interview up to five people who recently waited on a refund, application, repair, payment, document, or reply. Ask about a specific recent event, their workaround, and what went wrong. | Anonymized notes and a short synthesis. If fewer than three people describe a recent example with a meaningful workaround or cost, narrow or revisit the problem before expanding the product. |
| 2. Plan | 4–5 (Dec 11–12, 2026) | Shape the smallest useful flow: capture a waiting item, set the next check-in, find it later, and close the loop. | This plan; a written v1 scope; one clickable or paper flow reviewed with at least two people. Record changes prompted by feedback. Two brief reviewer responses were logged on Dec 15; see [field validation](field-validation-pack.md). |
| 3. Build | 6–15 (Dec 13–22, 2026) | Implement the prioritized vertical slice. Fix data loss, confusing states, accessibility, and mobile/web layout before optional integrations. | Dated implementation decisions, small commits, and a runnable build. Keep an explicit list of deferred features. |
| 4. Test | 16–19 (Dec 23–26, 2026) | Put the core flow in front of up to five people from the target situations. Observe task completion without coaching; capture failures and revise the highest-impact friction. | Anonymized observations and a change log. Target: at least four of five can create an item and find its next check-in without help; this is a target, not a result. |
| 5. Review | 20–22 (Dec 27–29, 2026) | Review the product against the research, privacy constraints, accessibility basics, challenge rubric, and known platform limitations. | Dated review notes, prioritized fixes, and a record of accepted risks. Do not imply unverified platform behavior works. |
| 6. Document | 23–25 (Dec 30, 2026–Jan 1, 2027) | Finish setup and usage guidance, architecture and privacy notes, release instructions, and the dated Codex evidence pack. | README and evidence pack are current, reproducible, and do not contain secrets or personal research details. |
| 7. Ship | 26–28 (Jan 2–4, 2027) | Prepare a public repository and runnable release; verify the release URL and a clean setup path. | Public GitHub repo with meaningful commit history and `AGENTS.md`, plus a real runnable release URL recorded in the README. **Completed 2026-12-11:** public repository and web release verified. |
| 8. Automate | 29–30 (Jan 5–6, 2027) | Select and verify one safe repeated task. Candidate: schedule a device-local reminder when an item has a future check-in and reminders are enabled; cancel or reschedule after edits or resolution. | Record trigger, action, opt-in and permission behavior, cancellation behavior, limitations, and observed result. Do not call this remote push. Recheck the shipped build after the automation work. Expo Go delivery was reported on both phones; standalone builds remain unverified. |

## Evidence and model discipline

- For each lifecycle session, record the date, official stage name, question, decision, artifact, and next evidence needed in `docs/evidence-pack.md`.
- Keep participant notes anonymous and record only what is needed to understand the workflow; do not add personal details or private attachments to the repo.
- Record the exact model and reasoning-effort setting for Codex sessions when visible, with whether the evidence is thread-level or turn-level and why the effort fit the task. Use lighter effort for routine edits and documentation, and reserve higher effort for architecture or difficult tradeoffs. Never infer a model identifier or setting that the session does not expose. See [`model-and-effort-discipline.md`](model-and-effort-discipline.md) for the current limits and logging format.
- Keep changes small and commit them with clear messages. Run checks when requested or required by the project workflow and record their actual results.

## Risks and responses

| Risk | Response |
| --- | --- |
| The problem hypothesis is based on assumptions | Interview people about specific past examples before expanding features. |
| Exact challenge cutoff is not stated | Anchor the plan to the supplied workshop date and the one-month anniversary; confirm the organizer's exact cutoff time if needed. |
| Integrations consume the month before core value is proven | Keep external services deferred; validate the local-first core first. |
| Reminder expectations are misunderstood | State that reminders are device-local and require permission; document platform limitations. |
| Submission artifacts are left until the last day | Update evidence and commits throughout; reserve the final days for release and completeness review. |

## Stage 2 completion record

**Status:** Plan drafted and date-anchored on 2026-12-11. Two brief reviewer responses were recorded on 2026-12-15. V01 reported no concerns; V02 flagged inconsistent web/mobile reminders. The app labels reminders as mobile-only on web. Full walkthrough details were not captured.

**Artifacts:** This plan, the [field validation pack](field-validation-pack.md) and [lifecycle coverage review](lifecycle-coverage.md).

**Remaining limits:** The five interviews came through the owner's network. One outside-network comparison is recorded. Five usability participants confirmed unaided create/find through one observation and four reports. Standalone native-build checks and broader independent research remain open. Historical per-turn Codex selector details and exact image-generation model IDs are unavailable; see [model and effort discipline](model-and-effort-discipline.md).
