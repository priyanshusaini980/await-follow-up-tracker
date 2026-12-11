# Await — Codex evidence pack

**Challenge window:** one month from workshop day (workshop date not recorded here)  
**Project started:** 2026-12-09  
**Latest evidence update:** 2026-12-10  
**Evidence status:** initial build; not submission-ready

## Problem understanding

The project brief describes a common gap: task managers track what the user must do, while people also need to track what someone else owes them or is expected to do. Await explores one place for refunds, applications, repairs, complaints, payments, documents, and replies, with a visible next check-in.

**Current problem hypothesis:** people lose time and mental energy remembering who they are waiting on, when to follow up, and what they have already tried.

**Research still needed:** interview people from the intended audiences; record their actual examples, existing workarounds, and which items are most painful to track. The current examples in the app are sample records, not research findings.

## Lifecycle evidence

The challenge brief names eight lifecycle stages from **Understand** through **Automate**, but the attached challenge image does not show the names of the six middle stages. Keep the workshop's exact stage names when adding evidence; do not invent names for the submission.

| Stage | Status | Evidence to capture |
| --- | --- | --- |
| 1. Understand | Started | Challenge brief and initial problem hypothesis above; add interview notes and revisions. |
| 2. [Workshop stage name] | Pending | Add the workshop stage name, decision, artifact, and date. |
| 3. [Workshop stage name] | Pending | Add the workshop stage name, decision, artifact, and date. |
| 4. [Workshop stage name] | Pending | Add the workshop stage name, decision, artifact, and date. |
| 5. [Workshop stage name] | Pending | Add the workshop stage name, decision, artifact, and date. |
| 6. [Workshop stage name] | Pending | Add the workshop stage name, decision, artifact, and date. |
| 7. [Workshop stage name] | Pending | Add the workshop stage name, decision, artifact, and date. |
| 8. Automate | Pending | Record the repeated task selected for automation, the trigger/action, safeguards, and observed result. |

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

### 2026-12-10 — Visual refinement and challenge coverage

- **Task:** Improve the web/mobile presentation, make the challenge requirements visible in the product, and generate supporting artwork.
- **Model:** Codex GPT-6 agent runtime. The exact reasoning-effort setting is not exposed in this session.
- **Tools:** Codex file editing and Expo tooling; Canva image generation (media `MAHdTyMxcSQ`); Higgsfield image generation was attempted after reconnecting, but the integration rejected generation because the account requires a Basic plan or higher. No Higgsfield image was created.
- **Changes:** Updated `await-mobile/App.js` with a clearer homepage headline, emerald/navy theme, responsive web content width, a locally bundled hero illustration, a challenge lifecycle progress panel, and rubric/submission details. Updated privacy copy so browser storage is described accurately. Updated the root README to describe challenge coverage and pending release work.
- **Checks:** `npm run lint` passed. Opened the running web app in Safari and confirmed the homepage and challenge panel render with the eight stages and judging rubric.
- **Evidence limits:** The attached challenge image does not name lifecycle stages 2–7; they remain placeholders. This session did not complete user interviews, public GitHub publishing, a release deployment, or platform/device verification.

### 2026-12-11 — Alternate hero artwork

- **Task:** Replace the Figma image-generation route after the user asked to try another tool.
- **Model:** Built-in Codex image generator; model identifier is not surfaced by the tool.
- **Tools:** Codex imagegen skill and built-in image generation. Figma MCP tools were available but Figma OAuth was not connected; no Figma file or image was created. The browser sign-in attempt was stopped at the user's request.
- **Changes:** Generated a 1672 × 941 calendar, message, and checkmark illustration, saved as `await-mobile/assets/await-hero-v2.png`, and switched the homepage hero to that local asset.
- **Checks:** Image dimensions and local file presence checked; `npm run lint` passed; Safari preview confirmed the new artwork is loaded in the homepage hero.

## Release checklist

- [ ] Fill the six middle lifecycle stages using the workshop's official names.
- [ ] Add user research and evidence from real use.
- [ ] Record and review meaningful commits in the public GitHub repository.
- [ ] Run the app on iOS and Android and record the results.
- [ ] Build and publish a runnable release; add its URL to the README.
- [ ] Complete the model/reasoning record and attach the final Codex evidence pack.
