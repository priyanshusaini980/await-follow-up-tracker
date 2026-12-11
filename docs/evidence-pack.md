# Await — Codex evidence pack

**Challenge window:** one month from workshop day (workshop date not recorded here)  
**Project started:** 2026-12-09  
**Latest evidence update:** 2026-12-11
**Evidence status:** Stage 2 Plan drafted; not submission-ready

## Problem understanding

The project brief describes a common gap: task managers track what the user must do, while people also need to track what someone else owes them or is expected to do. Await explores one place for refunds, applications, repairs, complaints, payments, documents, and replies, with a visible next check-in.

**Current problem hypothesis:** people lose time and mental energy remembering who they are waiting on, when to follow up, and what they have already tried.

**Research still needed:** interview people from the intended audiences; record their actual examples, existing workarounds, and which items are most painful to track. The current examples in the app are sample records, not research findings.

## Lifecycle evidence

The user supplied the complete official sequence on 2026-12-11: **Understand, Plan, Build, Test, Review, Document, Ship, Automate**. These names are recorded here and in [`docs/plan.md`](plan.md). Names are mapped; that does not mean the corresponding work or evidence is complete.

| Stage | Status | Evidence to capture |
| --- | --- | --- |
| 1. Understand | Started | Challenge brief and initial problem hypothesis above; add interview notes and revisions. |
| 2. Plan | Drafted (2026-12-11) | [`docs/plan.md`](plan.md): relative 30-day schedule, product scope, success targets, evidence practice, risks, and release gates. |
| 3. Build | Planned | Product code exists; add dated Build-stage decisions, meaningful commits, and a runnable build record. |
| 4. Test | Planned | Record participant tasks, anonymized observations, failures, and resulting fixes. |
| 5. Review | Planned | Record a dated product, privacy, accessibility, and rubric review with follow-up decisions. |
| 6. Document | Planned | Complete setup, usage, release, and evidence documentation; record the dated review. |
| 7. Ship | Planned | Publish and verify a public repository and runnable release URL; record the actual result. |
| 8. Automate | Planned | Record the repeated task, trigger/action, safeguards, platform limits, and observed result. |

## Codex and model record

- **Coding environment:** Codex, working in this repository.
- **Exact model identifier:** not surfaced in the available session record; record it from Codex's model selector or session details before submission.
- **Implementation tools used:** Expo `create-expo-app`, Expo package installer, repository file editing, and official Expo SDK documentation.
- **Reasoning-effort setting:** not surfaced in the available session record; record it from the session details before submission.
- **Checks performed:** `npm run lint` passed; `npx expo-doctor` reported 20/20 checks passed. No app tests or device run recorded yet.

For each future work session, append the date, task, model identifier, reasoning-effort setting, files changed, and the relevant Codex evidence (prompt or plan, code diff, decision, and resulting artifact). Do not claim a model or check that was not actually recorded.

## Build decisions recorded so far

1. Start with a mobile app, as selected in the project brief.
2. Keep the first working version local-first so the core tracker can be explored before account and sync services exist.
3. Show records, dates, status, progress, and history; provide a local editable message template and clearly label the AI connection as pending.
4. Treat Gmail, Outlook, WhatsApp, shared trackers, screenshot OCR, voice input, widgets, and cloud accounts as service integrations that need separate credentials, backend work, or platform setup.
5. Align the visual system with the challenge brief's midnight navy and emerald palette; keep the home screen focused on the follow-up problem and add a transparent challenge progress view.
6. Bundle generated artwork locally so the app remains independent of third-party image hosting.

## Dated work log

### 2026-12-11 — Stage 2 Plan

- **Task:** Plan the one-month Await build against the challenge deliverables and the known product constraints.
- **Stage title:** Plan, supplied by the user on 2026-12-11.
- **Artifact:** [`docs/plan.md`](plan.md), with a relative 30-day sequence, testable success targets, scope boundaries, model/evidence practice, release gates, and risks.
- **Decision:** Use relative day numbers because the workshop date is not recorded. Treat interviews and usability targets as future work, not findings.
- **Tools/model:** Codex repository inspection and editing; GPT-6 agent runtime. The reasoning-effort setting is not exposed in this session.
- **Next evidence needed:** Confirm the workshop date; recruit interview participants; record real findings and dated evidence for each later stage.

### 2026-12-11 — Official lifecycle sequence recorded

- **Task:** Update the project plan, progress view, and evidence checklist with the workshop's full stage sequence.
- **Stage titles:** Understand, Plan, Build, Test, Review, Document, Ship, Automate; supplied by the user on 2026-12-11.
- **Changes:** Replaced the unnamed stage placeholders in the app, mapped all eight stages into the relative 30-day schedule, and updated this evidence table and the README. Later stages remain planned until their work is completed and evidenced.
- **Tools/model:** Codex repository editing; GPT-6 agent runtime. The reasoning-effort setting is not exposed in this session.
- **Next evidence needed:** Workshop date, interview findings, dated work/results for Build through Automate, public repository, and runnable release.

### 2026-12-10 — Visual refinement and challenge coverage

- **Task:** Improve the web/mobile presentation, make the challenge requirements visible in the product, and generate supporting artwork.
- **Model:** Codex GPT-6 agent runtime. The exact reasoning-effort setting is not exposed in this session.
- **Tools:** Codex file editing and Expo tooling; Canva image generation (media `MAHdTyMxcSQ`); Higgsfield image generation was attempted after reconnecting, but the integration rejected generation because the account requires a Basic plan or higher. No Higgsfield image was created.
- **Changes:** Updated `await-mobile/App.js` with a clearer homepage headline, emerald/navy theme, responsive web content width, a locally bundled hero illustration, a challenge lifecycle progress panel, and rubric/submission details. Updated privacy copy so browser storage is described accurately. Updated the root README to describe challenge coverage and pending release work.
- **Checks:** `npm run lint` passed. Opened the running web app in Safari and confirmed the homepage and challenge panel render with the eight stages and judging rubric.
- **Evidence limits:** At the time of this session, lifecycle stage titles beyond Understand were not yet confirmed in chat and remained placeholders. The user later supplied the full sequence on 2026-12-11. This session did not complete user interviews, public GitHub publishing, a release deployment, or platform/device verification.

### 2026-12-11 — Alternate hero artwork

- **Task:** Replace the Figma image-generation route after the user asked to try another tool.
- **Model:** Built-in Codex image generator; model identifier is not surfaced by the tool.
- **Tools:** Codex imagegen skill and built-in image generation. Figma MCP tools were available but Figma OAuth was not connected; no Figma file or image was created. The browser sign-in attempt was stopped at the user's request.
- **Changes:** Generated a 1672 × 941 calendar, message, and checkmark illustration, saved as `await-mobile/assets/await-hero-v2.png`, and switched the homepage hero to that local asset.
- **Checks:** Image dimensions and local file presence checked; `npm run lint` passed; Safari preview confirmed the new artwork is loaded in the homepage hero.

## Release checklist

- [x] Record official lifecycle names supplied by the user on 2026-12-11.
- [ ] Add dated work and result evidence for Build, Test, Review, Document, Ship, and Automate.
- [ ] Add user research and evidence from real use.
- [ ] Record and review meaningful commits in the public GitHub repository.
- [ ] Run the app on iOS and Android and record the results.
- [ ] Build and publish a runnable release; add its URL to the README.
- [ ] Complete the model/reasoning record and attach the final Codex evidence pack.
