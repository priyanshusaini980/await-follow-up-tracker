# Await — submission summary

**Build challenge:** 1-Month Build Challenge  
**Workshop date:** December 8, 2026  
**Runnable release:** [Open Await](https://priyanshusaini980.github.io/await-follow-up-tracker/)  
**Public source:** [GitHub repository](https://github.com/priyanshusaini980/await-follow-up-tracker)  
**Evidence:** [Eight-stage evidence pack](evidence-pack.md)

## The problem and build

People often wait on refunds, repairs, applications, payments, documents, or replies, then spend time remembering when to check in and what they have already tried. Await is a local-first follow-up tracker that puts the expected date, status, progress, and contact history in one place. On iOS and Android it can schedule opt-in 9:00 AM device-local reminders; it does not send remote push notifications. A responsive web release is available for review.

## Lifecycle evidence

| Stage | Evidence and status |
| --- | --- |
| Understand | Five adult short-form interviews meet the numeric target. Participants came through the owner's network, so this is exploratory convenience-sample evidence, not independent market validation. |
| Plan | A dated 30-day plan and success measures are recorded. Two reviewers supplied plan feedback. |
| Build | Expo app, local persistence, follow-up workflow, history, categories, reminders, and public web release are implemented. External integrations require setup and are labeled accordingly. |
| Test | Recurrence unit tests, lint, SDK checks, Expo Doctor, web export, and isolated browser flows passed. Five usability sessions are logged. T01 was observed unaided; T02, T03 and T04 confirmed unaided create/find by self-report. T05 also confirmed unaided create/find by self-report. The target is met at 5/5 on this evidence. Additional native notification checks are optional follow-up work. |
| Review | Desk review, source-level accessibility checks, and owner-reported VoiceOver/TalkBack spot checks are recorded. T01 feedback led to date-specific confirmation; T03 suggested alternative wording. Two plan reviews and an automated five-screen axe scan are recorded. Full accessibility compliance remains unverified. |
| Document | README, AGENTS.md, release readiness, QA records, and this dated evidence pack are in the public repository. |
| Ship | Public GitHub source and live GitHub Pages web release are available at the links above; latest workflow run [49313712410](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49313712410) succeeded. Standalone mobile store builds were not produced. |
| Automate | Local reminder scheduling is implemented. The owner reports 9:00 AM alerts on both Expo Go phones; an iPhone scheduling confirmation and Android reschedule/resolve/relaunch state were observed or reported. OS queue cancellation, disable/re-enable, new-alert delivery, and repeat/restart delivery remain unverified. |

## Codex and model record

Codex was used for repository inspection, implementation, debugging, tests, browser smoke checks, accessibility source review, visual assets, and evidence writing. The current project-thread metadata reports **gpt-6-luna** with **high** reasoning effort. This is thread-level metadata, not a per-message execution log; historical selector changes and image-generation model identifiers are unavailable. Limits and artifact mapping are documented in [Codex capability fit](codex-capability-fit.md) and [Model and effort discipline](model-and-effort-discipline.md).

## Submission boundaries

Await is a local-first prototype. It supports device-local account registration and username/password login; email verification and remote account recovery are not provided. Profile fields are encrypted at rest with AES-GCM, and the password is stored as a bcrypt hash. Accounts do not sync between devices, and follow-up records remain unencrypted on-device. Calendar integration requires a development build. Owner-reported VoiceOver/TalkBack spot checks are not a formal accessibility audit. Standalone iOS/Android builds and several OS notification lifecycle cases remain unverified; these are recorded as open checks, not assumed passes.

## Current criteria review — 2026-12-15

See the [dated criteria review](criteria-review-2026-12-15.md) and [problem-fit analysis](problem-fit.md) for the latest reviewer feedback, contact logging, 16 passing tests and verification boundaries. Two reviewers responded. Five of five usability sessions have confirmed unaided create/find outcomes, one observed and four self-reported. Standalone builds and additional native delivery checks are optional and are outside the web submission scope.
