# Await — Codex evidence pack

**Challenge window:** one month from workshop day (workshop date not recorded here)  
**Project started:** 2026-12-09  
**Latest evidence update:** 2026-12-11
**Evidence status:** Local build, web smoke run, desk review, documentation, and private GitHub staging recorded; not submission-ready

## Problem understanding

The project brief describes a common gap: task managers track what the user must do, while people also need to track what someone else owes them or is expected to do. Await explores one place for refunds, applications, repairs, complaints, payments, documents, and replies, with a visible next check-in.

**Current problem hypothesis:** people lose time and mental energy remembering who they are waiting on, when to follow up, and what they have already tried.

**Research still needed:** interview people from the intended audiences; record their actual examples, existing workarounds, and which items are most painful to track. The current examples in the app are sample records, not research findings.

## Lifecycle evidence

The user supplied the complete official sequence on 2026-12-11: **Understand, Plan, Build, Test, Review, Document, Ship, Automate**. These names are recorded here and in [`docs/plan.md`](plan.md). Names are mapped; that does not mean the corresponding work or evidence is complete.

| Stage | Status | Evidence to capture |
| --- | --- | --- |
| 1. Understand | Research pending | [`docs/understand-interview-guide.md`](understand-interview-guide.md) is prepared; conduct and record real interviews before validating the hypothesis. |
| 2. Plan | Drafted (2026-12-11) | [`docs/plan.md`](plan.md): relative 30-day schedule, product scope, success targets, evidence practice, risks, and release gates. |
| 3. Build | Implemented (2026-12-11) | Await core flow is runnable; overdue recurring dates now advance from today. See this date's work log and [`docs/review.md`](review.md). |
| 4. Test | Web smoke passed (2026-12-11) | [`docs/qa-record.md`](qa-record.md): create, resolve, recurring item, search, completed filter, reload persistence; 4 unit tests and lint pass. Participant and native-device checks remain open. |
| 5. Review | Desk review recorded (2026-12-11) | [`docs/review.md`](review.md): product fit, local data, reminder limits, integration copy, and release gates reviewed. Not an accessibility/security audit. |
| 6. Document | Updated (2026-12-11) | Root and app READMEs, interview guide, QA record, automation record, review, release checklist, and this pack updated. Final release URL is open. |
| 7. Ship | Private staging pushed; public ship pending | [`docs/release-readiness.md`](release-readiness.md): private GitHub source and Pages workflow prepared; static bundle and `/more` route loaded from a clean local server. Public visibility and a reachable release URL remain open. |
| 8. Automate | Implemented; device check pending | [`docs/automation-record.md`](automation-record.md): opt-in local reminder schedule/cancel and recurring flow are in code; native notification delivery is unverified. |

## Codex and model record

- **Coding environment:** Codex, working in this repository.
- **Model record:** GPT-6 Codex runtime; exact model variant and reasoning-effort setting are not surfaced in the available session record. Record the full selector values before submission.
- **Implementation tools used:** Expo `create-expo-app`, Expo package installer and CLI, repository editing, Node's built-in test runner, Codex browser UI, and official Expo SDK documentation.
- **Reasoning-effort setting:** not surfaced in the available session record; record it from the session details before submission.
- **Checks performed:** `npm test` passed (4 recurrence cases), `npm run lint` passed, and `npx expo-doctor` reported 20/20 checks passed. Isolated web smoke checks and static export route checks passed; no iOS/Android device run is recorded.

For each future work session, append the date, task, model identifier, reasoning-effort setting, files changed, and the relevant Codex evidence (prompt or plan, code diff, decision, and resulting artifact). The current runtime identifies as GPT-6, but the exact variant and reasoning-effort setting are not surfaced here; enter them from Codex session details before submission. Do not infer a setting.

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
- **Changes:** Replaced the unnamed stage placeholders in the app, mapped all eight stages into the relative 30-day schedule, and updated this evidence table and the README. At that point the later stage work had not yet been done; subsequent entries below record local evidence and remaining gates.
- **Tools/model:** Codex repository editing; GPT-6 agent runtime. The reasoning-effort setting is not exposed in this session.
- **Next evidence needed:** Workshop date, interview findings, dated work/results for Build through Automate, public repository, and runnable release.

### 2026-12-11 — Build, Test, Review, Document, Ship preparation, Automate

- **Build:** Fixed overdue recurrence so a completed recurring item creates its next check-in from today rather than from an expired date. Added shared `src/lib/recurrence.js` rule and four Node built-in tests.
- **Test:** Used Codex browser control on the isolated `127.0.0.1:8082` origin to create, inspect, resolve, search, filter, and reload a disposable QA follow-up. Confirmed the recurring instance and resolved state persist. See [`docs/qa-record.md`](qa-record.md). This did not alter the user's `localhost` origin.
- **Review:** Recorded the desk review and accepted limitations in [`docs/review.md`](review.md). Fixed the recurrence issue found in that review.
- **Document:** Added the interview guide, test record, review, automation record, and release gate; updated both READMEs and this evidence pack.
- **Ship preparation:** `npx expo export --platform web --output-dir dist` completed and the static export rendered at `/` and `/more` from a clean local server. The checkout has no configured Git remote; public repository and hosted URL remain blocked on a destination and final publishing approval.
- **Automate:** Reviewed the existing 9:00 AM device-local reminder schedule/cancel path and recurring creation. The web smoke verified the record workflow only; native notification delivery still needs iOS/Android testing.
- **Tools/model:** Codex file editing, Node `node:test`, Expo CLI/lint, and Codex browser UI automation; GPT-6 runtime, exact model variant/effort setting not surfaced.
- **Check results:** Four recurrence tests passed; `npm run lint` passed. `npx tsc --noEmit` could not type-check because this JavaScript project has no `tsconfig.json` (the command printed compiler usage). Do not treat this as a TypeScript pass.
- **Export:** `npx expo export --platform web --output-dir dist` completed successfully; the 2.9 MB static bundle in `await-mobile/dist/` loaded from a clean local server at `/` and `/more`. The export is not hosted.

### 2026-12-11 — Private GitHub staging and Pages release preparation

- **Task:** Locate the source repository, stage the current challenge project, and prepare a runnable hosted release path.
- **Changes:** Created and pushed to the private repository [`priyanshusaini980/await-follow-up-tracker`](https://github.com/priyanshusaini980/await-follow-up-tracker); configured Expo's GitHub Pages base path; added a GitHub Actions workflow that builds/tests on pushes and deploys only when the repository is public.
- **CI result:** GitHub Actions run `48821230364` completed the install, recurrence tests, lint, Expo web export, fallback page, and Pages artifact upload successfully. The deploy job was skipped because the repo is private.
- **Privacy gate:** The repository remains private. Public visibility and publication were not changed; user confirmation is required before exposing the source and release to the public.
- **Tools/model:** GitHub CLI and Git, repository editing, Expo documentation, and Codex; GPT-6 Codex runtime, exact model variant/effort not surfaced.
- **Next evidence needed:** Verify the pushed workflow commit, obtain approval for public visibility/deployment, run a clean hosted-browser check, record the release URL, and complete interview/native-device evidence.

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
- [x] Add dated local build, web test, desk review, documentation, export, and automation implementation evidence.
- [ ] Add real interview research and participant usability evidence; the interview guide is prepared, but no interviews have been conducted.
- [x] Record meaningful commits in the private GitHub staging repository; public history remains gated on approval.
- [ ] Run the app on iOS and Android and record the results. This machine has command-line tools but no full Xcode/simulator and no Android `adb`/emulator setup; use a configured device or development-build environment.
- [ ] Publish the web release after approval, then add and verify its reachable URL in the README. The checked local export is not a public release.
- [ ] Complete the model/reasoning record and attach the final Codex evidence pack.
