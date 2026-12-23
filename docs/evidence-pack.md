# Await — Codex evidence pack

**Workshop date:** 2026-12-08

**Challenge window:** one month from workshop day; calendar-month anniversary 2027-01-08 (organizer cutoff time/time zone not provided)
**Project started:** 2026-12-09  
**Latest evidence update:** 2026-12-21
**Evidence status:** All eight lifecycle stages have documented evidence. The web release is live, the usability target was met on mixed observed and reported evidence, and native QA delivery was reported on both phones. Research and native-build limitations remain documented.

## Problem understanding

The project brief describes a common gap: task managers track what the user must do, while people also need to track what someone else owes them or is expected to do. Await explores one place for refunds, applications, repairs, complaints, payments, documents, and replies, with a visible next check-in.

**Current problem hypothesis:** people lose time and mental energy remembering who they are waiting on, when to follow up, and what they have already tried.

**Research status** Five external short-form interviews in [the synthesis](understand-synthesis.md) came through the owner's network. [N01–N05](outside-network-study-results.md) supplied consented independent accounts and self-reported usability results. The owner confirmed N02–N05 were independent interviews. N02's original notes did not separately record professional ties. App examples are sample records.

## Lifecycle evidence

The user supplied the complete official sequence on 2026-12-11: **Understand, Plan, Build, Test, Review, Document, Ship, Automate**. These names are recorded here and in [`docs/plan.md`](plan.md). Names are mapped; that does not mean the corresponding work or evidence is complete.

| Stage | Status | Evidence |
| --- | --- | --- |
| 1. Understand | Five independent interviews recorded | [Synthesis](understand-synthesis.md) records five adult short-form interviews from the owner's network. [Outside-network results](outside-network-study-results.md) record five additional accounts. The owner confirmed N02–N05 were independent interviews. |
| 2. Plan | Dated plan and feedback logged | [Plan](plan.md) defines scope, risks and targets. [Two reviewer responses](field-validation-pack.md) informed the mobile-only reminder explanation. Full walkthrough details were not captured. |
| 3. Build | Core flow implemented | [App source](../await-mobile/App.js) implements local follow-ups, contact history and recurrence. [Web storage](../await-mobile/src/lib/storage.web.js) and the release worker support offline use. |
| 4. Test | Automated and user checks recorded | [QA](qa-record.md) and [field validation](field-validation-pack.md) record 5/5 unaided create/find results, one observed and four reported. [N01–N05](outside-network-study-results.md) separately reported completing tasks. |
| 5. Review | Findings and decisions recorded | [Review](review.md) and [criteria review](criteria-review-2026-12-15.md) link feedback to date confirmations, platform labels and accessibility improvements. Formal audits remain open. |
| 6. Document | Evidence complete | [Documentation completion](documentation-completion.md) maps the latest changes, setup, offline installation, privacy and verification. [README](../README.md), this pack and the [release checklist](release-readiness.md) link the supporting records. |
| 7. Ship | Live web release | [Public source](https://github.com/priyanshusaini980/await-follow-up-tracker) and [installed web release](https://priyanshusaini980.github.io/await-follow-up-tracker/) are available. Signed native builds are not claimed. |
| 8. Automate | Android standalone lifecycle checked | [Automation record](automation-record.md) and [native checklist](native-device-checklist.md) document scheduling, rescheduling, off/on, resolution and recurrence on Android. The replacement restored the Android alarm after force stop and relaunch. Actual standalone delivery remains open. Earlier Expo Go delivery was owner reported on both phones. |

The [lifecycle coverage review](lifecycle-coverage.md) maps each stage to its question, work, decision, evidence and limits. The in-app rubric marks the evidence record complete for this scope. The organizer awards any points.

## Codex and model record

The [work evidence ledger](codex-work-evidence-ledger.md) records selected work turns, timestamps, model settings, token usage and observed capabilities from local Codex logs. Personal exchanges and participant replies are excluded. The detailed work-only transcript is kept outside the public repository.

**Model/effort discipline record:** [`model-and-effort-discipline.md`](model-and-effort-discipline.md) documents the confirmed thread-level selector, the historical and image-model attribution limits, and the logging practice for future sessions.

**Capability-fit summary:** [Codex capability use and fit](codex-capability-fit.md) maps Codex use to concrete artifacts across research, planning, implementation, testing, visual work, and shipping. It distinguishes participant-provided evidence from model output and records capability limits.

- **Coding environment:** Codex, working in this repository.
- **Codex thread selector (retrieved 2026-12-13):** model `gpt-6-luna`; reasoning effort `high`. These values came from Codex thread metadata for this project conversation.
- **Implementation tools used:** Expo `create-expo-app`, Expo package installer and CLI, repository editing, Node's built-in test runner, Codex browser UI, and official Expo SDK documentation.
- **Scope and limits:** The metadata is thread-level, not a per-message execution log; it cannot reveal whether selectors changed during earlier turns. Image-generation tool outputs do not expose their underlying model identifiers.
- **Checks performed:** `npm test` passed (4 recurrence cases), `npm run lint` passed, and `npx expo-doctor` reported 20/20 checks passed. Isolated web smoke checks and static export route checks passed. The owner reports Expo Go sessions on iOS and Android; no standalone native build has been run here.

For each future work session, append the date, task, exact model identifier, reasoning-effort setting, files changed, and the relevant Codex evidence (prompt or plan, code diff, decision, and resulting artifact). Do not infer values when the session metadata does not expose them.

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

### 2026-12-11 — Public release deployed

- **Task:** Publish the approved challenge source and runnable web release.
- **Changes:** Made `priyanshusaini980/await-follow-up-tracker` public; enabled Pages with GitHub Actions as its source; deployed the Expo web build to [https://priyanshusaini980.github.io/await-follow-up-tracker/](https://priyanshusaini980.github.io/await-follow-up-tracker/); added the release URL to both READMEs.
- **Privacy and verification:** Scanned tracked project files for common secret/private-key patterns (no matches). Rewrote all six commit author/committer emails from the machine-local address to the GitHub no-reply address before public visibility. The live home page and `/more` challenge panel rendered in a clean browser; the latter showed Ship as `Live web` and the unverified stages as pending.
- **CI evidence:** GitHub Actions run [48823831154](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/48823831154) passed the build, recurrence tests, lint, web export, Pages artifact upload, and deployment. GitHub emitted a non-blocking Node 20 deprecation warning for some pinned actions; deployment succeeded.
- **Tools/model:** GitHub CLI, Git, GitHub Actions, Expo CLI, Codex browser UI, and official Expo/GitHub documentation; GPT-6 Codex runtime, exact model variant/effort not surfaced.
- **Next evidence needed:** Plan-review notes, real interview and participant-test findings, iOS/Android device and local-reminder checks, and any remaining model details not exposed in the session.

### 2026-12-11 — Workshop date and field-validation preparation

- **Task:** Anchor the challenge plan and prepare the remaining human validation sessions.
- **User-provided date:** Workshop began 2026-12-08; the calendar-month anniversary is 2027-01-08. The organizer's exact cutoff time/time zone is not available.
- **Changes:** Converted the 30-day plan to dated ranges and created [`docs/field-validation-pack.md`](field-validation-pack.md) with a two-person plan walkthrough, anonymized interview/usability note templates, usability tasks, and native reminder evidence fields.
- **Evidence boundary:** At this point no plan review, external interview, participant test, or native device session had been conducted. The new guides are preparation only; the separate owner account below is preliminary.
- **Tools/model:** Codex repository inspection and editing; GPT-6 runtime, exact model variant/reasoning effort not exposed.
- **Next evidence needed:** Two plan reviews; confirm R01's adult eligibility and complete 2–4 more eligible interviews; 3–5 usability sessions; post-feedback review; remaining iOS/Android reminder lifecycle checks; exact model/reasoning selector if available.

### 2026-12-11 — Preliminary owner account

- **Task:** Record the project owner's relevant recent waiting experience as an initial, clearly qualified signal.
- **Evidence:** One short-form response described a delayed refund after an online purchase return, manual status checks across email/app, repeated support contact with inconsistent dates, and effort remembering the next follow-up. See [`docs/understand-synthesis.md`](understand-synthesis.md).
- **Privacy:** Stored only as an anonymous paraphrase; no platform name, order number, email, receipt, or private attachment was added.
- **Limit:** This is one project-owner account, not a structured external interview or proof of a broader market need. External participants remain necessary.
- **Tools/model:** ChatGPT conversation and Codex evidence editing; exact model variant and reasoning-effort setting are not exposed.

### 2026-12-11 — Accessibility code review

- **Task:** Review form and navigation names against mobile accessibility basics and close obvious code gaps.
- **Changes:** Shared actions, follow-up cards, search, form inputs, category filters, tabs, and date choices now expose descriptive screen-reader labels/roles and selected state where applicable.
- **Checks:** `npm run lint` passed. Palette contrast calculations for selected light/dark text/accent pairs ranged from 4.95:1 to 16.00:1. Shared actions and chips are at least 44 px high; tab controls are 53 px high.
- **Limit:** This was a source review and contrast estimate, not a manual keyboard, screen-reader, browser zoom, visual contrast, or formal accessibility audit. Those checks remain open.
- **Tools/model:** Codex source review and local contrast calculation; GPT-6 runtime, exact model/effort not surfaced.

### 2026-12-12 — Owner account clarification

- **Task:** Clarify the timing and concrete impact of the previously recorded anonymous refund experience.
- **Evidence:** The project owner said the refund happened about one month earlier (within the guide's three-month window), arrived roughly two weeks beyond the expected period, and involved an estimated 1–2 hours of repeated status checks and support contacts. The participant also described temporarily losing access to the refund amount and repeating the issue to different representatives.
- **Change:** Updated [`docs/understand-synthesis.md`](understand-synthesis.md). P01 remains explicitly identified as the project owner and is not counted as an independent interview or broad validation.
- **Privacy:** Kept the record anonymous and omitted the retailer, transaction identifiers, and private correspondence.
- **Tools/model:** ChatGPT conversation and Codex evidence editing; exact model variant and reasoning-effort setting are not exposed.
- **Next evidence:** Conduct 3–5 independent interviews before treating the product hypothesis as validated.

### 2026-12-12 — Native device test preparation

- **Task:** Check the current native test prerequisites and prepare a repeatable iOS/Android reminder run sheet.
- **Findings:** The project uses Expo SDK 58. The machine selects Xcode Command Line Tools, so `xcodebuild` and `simctl` are unavailable; Android `adb` is not installed. The project owner confirmed an iPhone and Android device are available, but neither has been tested yet. Expo Go supports local notifications on this SDK; calendar functionality still needs a development build.
- **Changes:** Signed into EAS, created `@1saini1/await-mobile`, linked its project ID, added EAS build profiles, and disabled the image-picker microphone permission because the app only selects screenshots.
- **Artifact:** [`docs/native-device-checklist.md`](native-device-checklist.md), with per-platform steps for permission, schedule, reschedule, resolve/cancel, recurrence, and observed delivery. Started Expo Go tunnel on port 8085 for device testing.
- **Evidence boundary:** This is preparation only; no native build, permission prompt, OS notification, or delivery result has been observed.
- **Tools/model:** Codex shell inspection and official Expo SDK 58 documentation; GPT-6 runtime, exact variant and reasoning-effort setting not surfaced.
- **Next evidence:** Scan the Expo Go QR or open the tunnel URL on each device, run the checklist, and record real outcomes separately per platform.

### 2026-12-12 — iPhone reminder permission and save

- **Task:** Start the native reminder check on the owner's iPhone using Expo Go.
- **Observed:** On iOS 27.2.1, the OS notification permission prompt appeared; the owner allowed notifications. The owner saved the generic item `QA reminder iOS` with a 2026-12-13 check-in.
- **Evidence boundary:** The app's save action was confirmed, but the notification schedule is not visible in the UI and delivery has not yet been observed. Do not mark delivery successful until the owner reports receiving it. Device model remains to be recorded.
- **Artifact:** [`docs/native-device-checklist.md`](native-device-checklist.md).
- **Next evidence:** Observe 9:00 AM delivery tomorrow, record the iOS version, then run Android permission and scheduling checks.

### 2026-12-12 — Android reminder permission and save

- **Task:** Start the native reminder check on the owner's Android phone using Expo Go.
- **Observed:** On Android 17, the app bundle loaded from the SDK 58 tunnel. Notification permission was already allowed; no fresh prompt was shown. The owner saved the generic item `QA reminder Android` with a 2026-12-13 check-in.
- **Evidence boundary:** The app's save action was confirmed, but the notification schedule is not visible in the UI and delivery has not yet been observed. Do not mark delivery successful until the owner reports receiving it. Device model remains to be recorded.
- **Artifact:** [`docs/native-device-checklist.md`](native-device-checklist.md).
- **Next evidence:** Record Android version, observe 9:00 AM delivery tomorrow on both devices, then test reschedule and cancellation.

### 2026-12-12 — Welcome flow and visual refinement

- **Stage:** Build (Stage 3), informed by Review (Stage 5).
- **Task:** Make the app's first screen and inner dashboard feel calmer and more polished while retaining honest local-first behavior.
- **Changes:** Added a first-launch welcome with Create account and Sign in preview actions, a transparent explanation that auth/sync are not connected, and a Continue on this device path that preserves local records. Refined typography, spacing, palette, rounded cards, bundled hero art, and short fade/slide entrances; added a width-based breakpoint so the welcome stacks at phone widths and becomes editorial two-column on wide screens.
- **Decision:** Do not request passwords or suggest real account security until authentication and cloud services exist. No additional tracking or external image host was added.
- **Preview:** Checked at a 604 px browser width; verified account explanation and continuation path, then inspected the local dashboard. `npm run lint` passes. No test suite was run for this visual change.
- **Tools/model:** Codex editing and local Expo web preview; GPT-6 runtime, exact model variant and reasoning-effort setting not surfaced.
- **Next evidence:** Inspect the updated native screen on both devices and gather real participant reactions to the new entry flow.

### 2026-12-12 — Refined welcome release shipped

- **Stage:** Ship (Stage 7), follow-up to the welcome and visual refinement build.
- **Change:** Pushed commit `2bb832f` to the public repository; GitHub Actions run [48951196502](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/48951196502) completed successfully.
- **Verification:** GitHub Pages returned HTTP 200, and the deployed web bundle contains the updated Create account, Sign in, Continue on this device, and revised home headline strings. Local 604 px browser preview was also inspected.
- **Release:** [Await live web app](https://priyanshusaini980.github.io/await-follow-up-tracker/).
- **Evidence boundary:** This is deployment verification, not participant usability feedback. Real account authentication remains unimplemented and is stated clearly in the UI.
- **Tools/model:** GitHub Actions, public Pages asset check, Codex browser preview; exact model variant and reasoning-effort setting are not surfaced.

### 2026-12-10 — Visual refinement and challenge coverage

- **Task:** Improve the web/mobile presentation, make the challenge requirements visible in the product, and generate supporting artwork.
- **Model:** Codex GPT-6 agent runtime. The exact reasoning-effort setting is not exposed in this session.
- **Tools:** Codex file editing and Expo tooling; Canva image generation (media `MAHdTyMxcSQ`); Higgsfield image generation was attempted after reconnecting, but the integration rejected generation because the account requires a Basic plan or higher. No Higgsfield image was created.
- **Changes:** Updated `await-mobile/App.js` with a clearer homepage headline, emerald/navy theme, responsive web content width, a locally bundled hero illustration, a challenge lifecycle progress panel, and rubric/submission details. Updated privacy copy so browser storage is described accurately. Updated the root README to describe challenge coverage and pending release work.
- **Checks:** `npm run lint` passed. Opened the running web app in Safari and confirmed the homepage and challenge panel render with the eight stages and judging rubric.
- **Evidence limits:** At the time of this session, lifecycle stage titles beyond Understand were not yet confirmed in chat and remained placeholders. The user later supplied the full sequence on 2026-12-11. This session did not complete user interviews, public GitHub publishing, a release deployment, or platform/device verification.

## 2026-12-12 — Account entry flow

- **Stage:** Build / Document
- **Request:** Replace account preview actions with customer signup and login screens.
- **Changes:** Added labeled profile fields (name, email, phone, state, city, address), password and confirmation fields, OTP entry/resend, email/password login, and a Supabase Auth adapter with persistent session storage. Added configuration instructions and GitHub Pages build variables.
- **Privacy boundary:** Passwords are submitted directly to Supabase Auth and are not stored in Await's local follow-up data. Profile fields are sent as Supabase Auth user metadata. Follow-up records remain local and do not sync.
- **Verification boundary:** No Supabase project URL/publishable key or email template is configured here. The UI reports auth unavailable and explicitly says no email was sent. Real signup, OTP delivery, and login remain unverified until the owner configures the provider and tests a mailbox.
- **Build checks:** `npm run lint` passed; `npx expo export --platform web` completed successfully for Expo SDK 58. No live authentication test was run because no auth project is configured.
- **Tools/models:** Codex with GPT-6; Expo SDK 58 docs; Supabase Auth docs; `@supabase/supabase-js`.

## 2026-12-12 — Supabase email provider inspection

- **Stage:** Build / Ship
- **Finding:** The owner's Supabase project exists; email auth and email confirmation are enabled. Custom SMTP is disabled, and the email template page requires custom SMTP before templates can be edited.
- **Delivery limit:** Supabase's built-in sender only delivers to project team addresses and is limited to 2 emails per hour. It is not suitable for customer signup. The project's app publishable key and URL have not been placed in local or GitHub build environment.
- **Provider setup:** Resend account signup was completed and the mailbox verified. No sending domain is configured yet; no API key was generated or shared.
- **Next dependency:** None in the current submission scope. The documented setup steps remain available only if the owner later reopens authentication work.
- **Status:** Email OTP delivery setup and verification were terminated at the user's request on 2026-12-14. No sender domain or email credentials were configured. The later local-account implementation below replaces the planned auth flow; OTP remains disabled.
- **Sources:** [Supabase custom SMTP guide](https://supabase.com/docs/guides/auth/auth-smtp), [Supabase Auth email rate limits](https://supabase.com/docs/guides/auth/rate-limits).

### 2026-12-11 — Alternate hero artwork

- **Task:** Replace the Figma image-generation route after the user asked to try another tool.
- **Model:** Built-in Codex image generator; model identifier is not surfaced by the tool.
- **Tools:** Codex imagegen skill and built-in image generation. Figma MCP tools were available but Figma OAuth was not connected; no Figma file or image was created. The browser sign-in attempt was stopped at the user's request.
- **Changes:** Generated a 1672 × 941 calendar, message, and checkmark illustration, saved as `await-mobile/assets/await-hero-v2.png`, and switched the homepage hero to that local asset.
- **Checks:** Image dimensions and local file presence checked; `npm run lint` passed; Safari preview confirmed the new artwork is loaded in the homepage hero.

### 2026-12-12 — Await launcher icon

- **Stage:** Build / Document
- **Decision:** Use the selected 3D stack of follow-up cards with an emerald status bead as Await's app mark; use an icon-only adaptation for launcher surfaces so the wordmark stays legible in the app itself.
- **Changes:** Added the icon master at `await-mobile/assets/await-app-icon.png`, configured Expo's iOS and Android launcher artwork, and updated the web favicon.
- **Tools/models:** Canva image generation and Codex image generation. The connected image tools did not expose exact model identifiers.
- **Device note:** The new launcher icon appears in a rebuilt native app; Expo Go retains its own icon.
- **Publication:** Commits `c76121c` and `ac2b1fe` were pushed to `main`; workflow [48993375241](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/48993375241) completed successfully, and the GitHub Pages root returned HTTP 200.

### 2026-12-12 — Keyboard accessibility spot check

- **Stage:** Test / Review
- **Method:** On the deployed GitHub Pages build, used Tab and Enter from the first-run screen to open the local workspace and the new-follow-up dialog. Keyboard focus reached account entry, local continuation, Add, the labeled title field, categories, check-in date, and Save. No test record was saved.
- **Finding and fix:** The close × received focus but was exposed as a generic unnamed container. Added `accessibilityRole="button"` and `accessibilityLabel="Close dialog"` to the shared modal header; the updated deployed AX tree now reports `button Close dialog`.
- **Checks:** Four recurrence tests passed; lint passed; GitHub Actions workflow [48994089691](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/48994089691) completed successfully.
- **Boundary:** This is a keyboard smoke check, not screen-reader testing, focus-trap verification, or a formal accessibility audit.

### 2026-12-13 — Local reminder delivery

- **Stage:** Test / Automate
- **Evidence:** The owner reports active 9:00 AM alerts on both phones for the synthetic `QA reminder iOS` and `QA reminder Android` items created in Expo Go.
- **Device details:** iOS 27.2.1 and Android 17; notifications were allowed on both.
- **Tools/models:** Expo Go and device-local notifications; observation supplied by the owner. Exact model identifiers are not applicable to the device event.
- **Boundary:** Delivery is confirmed by owner report. No screenshot, notification-center inspection, reschedule, resolve/cancel, recurrence, or reboot test was supplied.

### 2026-12-13 — External repair interview R01

- **Stage:** Understand
- **Method:** Five-prompt short-form chat interview about a repair wait from approximately one month earlier. The full 15-minute guide was not used; adult eligibility was not collected.
- **Evidence:** A provider promised a technician in 48 hours; the visit took five days. The participant contacted support three times, updated a phone reminder when new dates were given, rearranged their schedule after missed visits, and repeated the issue to different representatives. The repair was completed on the visit day.
- **Decision:** Add changing service promises and schedule disruption to the problem hypothesis. Do not infer that the participant wants an app or that Await can prevent missed appointments.
- **Privacy boundary:** Coded R01; only an anonymous paraphrase is stored. No provider, name, address, contact details, or private messages are included.
- **Tools/models:** Codex chat interview and evidence editing; exact model variant and reasoning setting were not exposed.

### 2026-12-13 — External payment interview R02

- **Stage:** Understand
- **Method:** Seven-prompt short-form chat interview about a work-payment delay approximately two months earlier. Participant confirmed age 18+ and consented to an anonymous paraphrase in public project notes; the full guide was not used.
- **Evidence:** Payment for completed work was expected within 15 days and arrived after approximately one month. The participant used a phone note, emails/messages, and manually updated reminders; the organization first cited internal approval, then gave a 5–7 working-day estimate that was missed. Budget adjustments and postponed purchases resulted; follow-ups took an estimated 1–2 hours.
- **Decision:** Add work-payment uncertainty and expense planning to the problem hypothesis. Record the participant's stated interest in a tracker as preference after concept exposure, not adoption or usability evidence.
- **Privacy boundary:** Coded R02; no organization, name, amount, account details, contact details, or private messages are included.
- **Tools/models:** Codex chat interview and evidence editing; exact model variant and reasoning setting were not exposed.

### 2026-12-13 — R01 adult eligibility confirmed

- **Stage:** Understand
- **Evidence:** The project owner confirmed that R01 is 18 or older. No exact age is recorded.
- **Decision:** Count R01 and R02 as two eligible adult interviews; recruit 1–3 more to reach the guide's 3–5 target.
- **Privacy boundary:** Eligibility only; no identifying details or exact age recorded.
- **Tools/models:** Owner-provided confirmation in Codex; exact model variant and reasoning setting were not exposed.

### 2026-12-13 — External application interview R03

- **Stage:** Understand
- **Method:** Eight-prompt chat interview adapted from the guide about an application submitted approximately one month earlier. The participant confirmed age 18+ and agreed to anonymous public notes; this was not a full 15-minute session using every guide prompt.
- **Evidence:** Review estimated at 7–10 working days took about three weeks. The organization first gave an under-review status without a date, then a 3–5 working-day estimate that was missed. The participant tracked dates in a notebook, followed up multiple times, and eventually received approval and next steps. The delay postponed dependent activities; status checks and follow-ups took an estimated 1–2 hours.
- **Decision:** Add application decisions and blocked next steps to the problem hypothesis. Record stated interest in Await as preference after concept exposure, not adoption or usability evidence.
- **Privacy boundary:** Coded R03; no name, organization, application identifier, or private correspondence is included.
- **Tools/models:** Codex chat interview and evidence editing; exact model variant and reasoning setting were not exposed.

### 2026-12-13 — Stage 1 threshold and challenge status update

- **Stage:** Understand / Document
- **Task:** Reconcile challenge status after three adult short-form interviews were recorded.
- **Decision:** Mark the numeric minimum of three interviews as met while keeping the hypothesis provisional; update the in-app challenge view to say “Minimum met” and identify the remaining broader-research and other lifecycle gates.
- **Artifacts:** `await-mobile/App.js`, [`docs/plan.md`](plan.md), this evidence pack, README, review, field-validation pack, interview guide, and release readiness.
- **Release evidence:** GitHub Actions workflow [49084469401](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49084469401) passed its build, tests, lint, and web export; Pages deployment succeeded and the live root returned HTTP 200.
- **Tools/models:** Codex repository inspection and editing; GPT-6 runtime, exact model variant and reasoning-effort setting not exposed.

### 2026-12-13 — External payment interview R04

- **Stage:** Understand
- **Method:** Nine-prompt short-form chat interview about a client payment delay approximately two months earlier. The participant confirmed age 18+ and agreed to anonymous public notes; the full 15-minute guide was not used.
- **Evidence:** The agreed 7–10 day payment window stretched to about three weeks. The participant tracked commitments in phone notes/calendar and prior messages; received an initial “processing” status and a missed 3–5 working-day revised estimate; sent additional reminders; and verified receipt in bank history. They reported postponed commitments and 1–2 hours spent checking and following up.
- **Decision:** The account reinforces cash-flow and follow-up-history friction. Record the stated preference for a dedicated tracker as interest after concept exposure, not use or adoption evidence.
- **Sampling/privacy boundary:** R04 came through the project owner's existing network; classify the set as convenience sampling, not independent market validation. No name, client name, amount, account details, or private messages are stored; the participant consented to anonymous notes.
- **Release verification:** Workflow [49086013063](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49086013063) passed automated tests, lint, web export, and Pages deployment; live root returned HTTP 200.
- **Tools/models:** Codex chat interview and evidence editing; exact model variant and reasoning setting were not exposed.

### 2026-12-13 — External meeting-confirmation interview R05

- **Stage:** Understand
- **Method:** Seven-prompt short-form chat interview about a meeting confirmation wait approximately two weeks earlier. The participant confirmed age 18+ and agreed to anonymous public notes; the full 15-minute guide was not used.
- **Evidence:** The participant expected a response within a day but waited 3–4 days despite follow-ups. They used WhatsApp history and a phone reminder, kept time slots open, postponed other plans, and spent an estimated 30–45 minutes checking and following up. The meeting eventually occurred but had to be rescheduled.
- **Decision:** Add personal coordination and schedule churn as another context. Record stated preference for a dedicated app as interest after concept exposure, not actual use or adoption.
- **Sampling/privacy boundary:** R05 came through the project owner's existing network; the combined five-person sample is convenience sampling, not independent market validation. No names, meeting details, or private message contents are included; the participant consented to anonymous notes.
- **Release verification:** Workflow [49089927865](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49089927865) passed automated tests, lint, web export, and Pages deployment; live root returned HTTP 200.
- **Tools/models:** Codex chat interview and evidence editing; exact model variant and reasoning setting were not exposed.

### 2026-12-13 — Codex capability use and fit record

- **Stage:** Document
- **Task:** Make the actual Codex capabilities and their fit to Await easy to audit against the judging rubric.
- **Artifact:** [`docs/codex-capability-fit.md`](codex-capability-fit.md), linked from the README and this pack.
- **Decision:** Map only capabilities supported by existing artifacts and logged activity; summarize representative task instructions as paraphrases, distinguish human interview evidence from model output, and leave unavailable model/effort values unspecified.
- **Tools/models:** Codex repository search and editing; session metadata lookup reported `gpt-6-luna` with reasoning effort `high` for this project thread. Image-generation tool model IDs remain unavailable.

### 2026-12-13 — Codex model and reasoning-effort metadata recorded

- **Stage:** Document
- **Task:** Retrieve the exact Codex selector values from the desktop thread metadata rather than infer them.
- **Evidence:** `list_threads` recent metadata for the active project thread reports model `gpt-6-luna` and `reasoningEffort: high`.
- **Scope:** Thread-level selector state; no per-turn historical selector changes are provided. Image-generation backends still do not expose exact model IDs.
- **Decision:** Record the confirmed Codex values and keep unavailable image-model IDs explicitly unknown.
- **Tools/models:** Codex desktop `list_threads` metadata; model `gpt-6-luna`, reasoning effort `high`.

### 2026-12-13 — Model and reasoning-effort evidence audit

- **Stage:** Document
- **Task:** Resolve the weak Model and Reasoning-Effort Discipline evidence without inventing unavailable historical settings.
- **Confirmed:** Active project-thread metadata reports `gpt-6-luna` and `high`. The `read_thread` output includes turn content but does not expose a per-turn model/effort history.
- **Other tools:** Codex image-generation and Canva image-generation outputs used for project artwork do not expose the backend model identifiers.
- **Decision:** Add a model/effort evidence ledger and a future-session logging practice. Mark the rubric “Evidence complete” for the documented evidence record, while retaining the unavailable historic per-turn and image-model details as explicit limitations. The label is not a score claim.
- **Artifacts:** [`model-and-effort-discipline.md`](model-and-effort-discipline.md), this evidence pack, `await-mobile/App.js`.
- **Tools/models:** Codex desktop `list_threads` and `read_thread`; current thread metadata `gpt-6-luna`, reasoning effort `high`. Exact historical per-turn settings and image-generation model IDs remain not exposed.

### 2026-12-13 — Model and reasoning-effort rubric marked complete

- **Stage:** Document
- **Change:** The in-app Model and reasoning-effort discipline row now displays “Evidence complete.”
- **Basis:** The available thread-level selector, source scope, model/tool attribution limits, and a repeatable logging practice are documented in [`model-and-effort-discipline.md`](model-and-effort-discipline.md).
- **Boundary:** “Complete” applies to the evidence record and transparent disclosure. It does not claim unavailable historic per-turn settings were recovered or imply an awarded judging score.
- **Artifacts:** `await-mobile/App.js`, [`model-and-effort-discipline.md`](model-and-effort-discipline.md), this evidence pack.
- **Tools/models:** Codex repository editing; active project-thread metadata `gpt-6-luna`, reasoning effort `high`.

### 2026-12-13 — Engineering health and release checks

- **Stages:** Build / Test / Ship / Document
- **Finding and fix:** Expo Doctor found three Expo SDK package version mismatches. Updated `expo`, `expo-router`, and `expo-sqlite` to the SDK-compatible versions; added `npx expo install --check` to the Pages CI workflow.
- **Verification:** Expo Doctor 20/20; SDK package check passed; four recurrence tests passed; lint passed; web export completed. GitHub Pages workflow will run the dependency check before build/deploy.
- **Known audit result:** `npm audit` reports three moderate findings in Expo build tooling through `@expo/fingerprint` / `minimatch`. Expo's [SDK 58 advisory investigation](https://github.com/expo/expo/issues/52735) states the affected code is not shipped in the app; no potentially breaking override was applied. Revisit when upstream package updates are available.
- **Accessibility craft fix:** Added missing button roles and accessible names to voice/calendar/admin/privacy/reset/agenda controls and attachment removal; increased the remove target to 44 × 44 px. A source audit reports no `Pressable` without a button role across the app's three UI files.
- **Open craft evidence:** Participant Test sessions, standalone native builds, full native notification lifecycle tests, screen-reader checks, and very-small/large viewport checks remain pending. See [`qa-record.md`](qa-record.md).
- **Tools/models:** Expo SDK 58 CLI and Expo Doctor, npm, GitHub Actions; model/effort details are in [`model-and-effort-discipline.md`](model-and-effort-discipline.md).

### 2026-12-13 — Clarify reminder support and close web layout checks

- **Finding:** The Preferences screen exposed a Local reminders switch on web although the browser build cannot schedule device-local notifications.
- **Change:** Web now shows a “Mobile only” label and explains 9:00 AM device alerts are available in the iOS and Android app. Web skips notification handler, permission, scheduling, and cancellation calls. Native permission denial and scheduling errors now produce specific feedback.
- **Verification:** Four recurrence unit tests, lint, Expo SDK package check, Expo Doctor (20/20), and web export passed. Browser viewport spot checks at 320×740, 768×900, and 1440×900 found no horizontal overflow. The accessibility tree exposed named controls and form labels; no VoiceOver/TalkBack session was run.
- **Boundary:** No failure is known for native rescheduling, disable/cancel, resolve/cancel, recurrence, or restart persistence; these checks have not been completed. Standalone native builds were not created because this workstation has no full Xcode/Android SDK tools and cloud simulator availability is false on the current EAS plan. Owner-reported Expo Go delivery on both phones remains the only native notification delivery evidence.
- **Artifacts:** `await-mobile/App.js`, [`qa-record.md`](qa-record.md), [`native-device-checklist.md`](native-device-checklist.md), [`automation-record.md`](automation-record.md), [`review.md`](review.md).
- **Tools/models:** Codex shell and browser inspection; npm, Expo CLI, Expo Doctor. Active thread metadata records `gpt-6-luna` / `high`.

### 2026-12-13 — Native accessibility source audit and device attempt

- **Change:** Added explicit accessible names to the welcome continue action, auth buttons, agenda action, and theme switch; added a hint to the local-reminder switch. All `Pressable` and `Switch` controls in the app's three UI files now have explicit accessibility roles/names. Form fields either declare their names directly or receive labels through `FormField`.
- **Verification:** Babel JSX source audit found no unlabeled `Pressable` or `Switch`; unit tests, lint, Expo compatibility check, Expo Doctor (20/20), and web export passed.
- **Device attempt:** An iPhone Mirroring session showed the new-follow-up form and accepted a generic title, but taps did not activate Save. The Expo local device automation bridge had no connected target; Expo Simulators availability was false for the linked account, so no cloud session was started. The item was not saved in this attempt.
- **Still required:** Actual VoiceOver/TalkBack traversal and native reminder reschedule/disable/resolve/recur/restart checks remain pending. This access limitation is not evidence of an app defect; no pass is claimed.
- **Artifacts:** `await-mobile/App.js`, `await-mobile/src/components/AuthFlow.js`, `await-mobile/src/components/WelcomeScreen.js`, [`qa-record.md`](qa-record.md), [`review.md`](review.md).
- **Tools/models:** Codex shell, Babel parser, npm, Expo CLI; active thread metadata records `gpt-6-luna` / `high`.

### 2026-12-14 — iPhone Expo Go save smoke

- **Stages:** Test / Automate
- **Environment:** iPhone 15 Pro shown in iPhone Mirroring; iOS 27.2.1 was reported by the owner earlier. Fresh Expo Go tunnel; not a standalone build.
- **Task and result:** Saved the generic `Qa lifecycle ios` follow-up with a Dec 17, 2026 check-in, default 9:00 AM reminder, and one-day repeat setting. The app displayed “Follow-up saved,” the open-item count changed from 6 to 7, and the item appeared in the filtered home list.
- **Boundary:** This confirms form save and list rendering on iPhone. The system notification schedule/list, delivery, editing/rescheduling, resolve/cancel, recurrence completion, and screen-reader output were not verified. A tap on the visible record did not open details through Mirroring; no product defect is inferred from that automation limitation.
- **Release:** The public GitHub Pages URL returned HTTP 200 on 2026-12-14.
- **Tools/models:** Expo Go, iPhone Mirroring, GitHub Pages HTTP check; thread metadata reports `gpt-6-luna`, reasoning effort `high`.

## Release checklist

- [x] Record official lifecycle names supplied by the user on 2026-12-11.
- [x] Add dated local build, web test, desk review, documentation, export, and automation implementation evidence.
- [ ] Review the plan and core flow with at least two people; log decisions in the field validation pack.
- [ ] Complete remaining Understand work and participant usability evidence; five confirmed eligible external short-form interviews (R01–R05) meet the numeric target, but all came through the project owner's existing network. Recruit outside that network before calling it independent validation. Three usability sessions are logged (one observed, two participant-reported); only two have confirmed unaided create/find results, so continue until the planned 4-of-5 success target is measured.
- [x] Complete web keyboard/accessibility spot checks and owner-reported VoiceOver/TalkBack spot checks; formal audit remains open. Two brief plan-review responses are recorded.
- [x] Record meaningful commits in the public GitHub repository; commit email was changed to the GitHub no-reply address before publication.
- [x] Run the app on iOS and Android through Expo Go and record owner-observed outcomes. Standalone native builds were not created; additional OS notification lifecycle checks remain open.
- [x] Record native permission, scheduling, rescheduling, resolution queue checks, recurring occurrence creation, and owner-reported QA alert delivery on iPhone and Android in Expo Go.
- [ ] Verify reminder disable/re-enable and standalone-build delivery on native devices as optional follow-up checks.
- [x] Publish and verify the web release at the URL recorded in both READMEs.
- [x] Maintain the dated Codex evidence pack and record the active project thread's model `gpt-6-luna` and reasoning effort `high` from Codex metadata.
- [x] Record the exact Codex model variant and reasoning-effort setting from session details; note that the metadata is thread-level, not per-turn.

### 2026-12-13 — Codex capability rubric status shown in app

- **Stage:** Document
- **Task:** Reflect the completed Codex capability evidence record in the in-app challenge rubric.
- **Change:** The “Codex capability use and fit” row now displays “Evidence complete” beside its 25-point rubric weight.
- **Boundary:** This marks completion of the supporting evidence entry, not a judge award or a claimed score. The separately listed model and reasoning-effort criterion remains distinct.
- **Artifacts:** `await-mobile/App.js`, [`docs/codex-capability-fit.md`](codex-capability-fit.md), this evidence pack.
- **Tools/models:** Codex repository editing; thread metadata records `gpt-6-luna`, reasoning effort `high`.

### 2026-12-14 — Replace OTP signup with local accounts

- **Stage:** Build / Document
- **Request:** Simplify sign-up to name, phone, email, username, date of birth (`MM/DD/YY`), and password; sign in with username and password.
- **Change:** Replaced email OTP screens with one-screen registration and username/password login. Registration enters Await immediately. Profile fields are encrypted with AES-GCM before local storage; native keys use SecureStore, while web uses a non-extractable CryptoKey in IndexedDB. Passwords are stored as bcrypt hashes.
- **Boundary:** No remote auth provider or email delivery is used. One account is supported per device/browser profile; data does not sync, and password recovery is not available. The browser key is not hardware-backed, and follow-up records remain unencrypted. `npm run lint` and `npx expo export --platform web` passed after the encryption change. Pages workflow run #50 succeeded; the live URL returned HTTP 200 and its bundle contained the new account fields. A synthetic local browser registration entered the workspace; username/password re-login and direct ciphertext readback remain unverified.
- **Artifacts:** `await-mobile/src/components/AuthFlow.js`, `await-mobile/src/lib/auth.js`, `await-mobile/src/components/WelcomeScreen.js`, `await-mobile/App.js`, [`account-auth-setup.md`](account-auth-setup.md), and both READMEs.
- **Tools/models:** Codex editing, Expo SDK 58 CLI for `expo-crypto` and `expo-secure-store`, npm for `bcryptjs` and removal of unused Supabase auth packages; thread metadata reports `gpt-6-luna`, reasoning effort `high`.

### 2026-12-14 — iPhone reschedule, resolve, and repeat smoke

- **Stages:** Test / Automate
- **Environment:** iPhone 15 Pro, owner-reported iOS 27.2.1, active Expo Go project tunnel.
- **Observed:** Edited synthetic `Qa lifecycle ios` from Dec 17 to Dec 15 and saw “Follow-up updated”; marked the daily recurring item resolved and saw “Closed; next reminder created”; the next open occurrence due Dec 16 appeared. Returning from iOS App Switcher retained both records.
- **Boundary:** App-level edit, recurrence, and background/foreground persistence passed. This did not inspect the iOS notification queue or prove cancellation/delivery; force-close/reboot, Android lifecycle, screen-reader, and participant checks remain open.
- **Tools/models:** iPhone Mirroring, Expo Go, Codex; thread metadata reports `gpt-6-luna`, reasoning effort `high`.

### 2026-12-14 — iPhone next-day schedule confirmation

- **Stages:** Test / Automate / Document
- **Action:** Edited the synthetic iPhone `QA` follow-up from Dec 16 to Dec 15, 2026 in Expo Go.
- **Observed:** The item showed “Tomorrow” and the app confirmed “Device reminder set for 15 Dec 2026 at 9:00 AM.” The item remains open for a delivery check.
- **Boundary:** Scheduling API success was observed; OS queue contents, replacement/cancellation of the previous notification, and actual alert delivery remain unverified.
- **Tools/models:** iPhone Mirroring, Expo Go, Codex; thread metadata reports `gpt-6-luna`, reasoning effort `high`.

### 2026-12-14 — T02 usability report and evidence reconciliation

- **Stage:** Test / Review / Document
- **Evidence:** T02 consented to anonymous notes and reported completing all four core tasks on the public web app with fictional data. The report named Dec 14 as the old date and Dec 15 as the new date. Exact device/browser, direct observation, and assistance level were not captured. T02 clarified the date-update sentence was a paraphrase, not a verbatim quote.
- **Decision:** Record T02 as participant-reported completion; retain T01 as the only detailed unaided task record. The public web app's current toast says “Follow-up updated · next check-in [date]”; it does not schedule device notifications. Do not count T02 as a separately observed confirmation of the rendered toast.
- **Changes:** Updated README, submission summary, QA record, field validation pack, release readiness, and this evidence pack to consistently report two sessions and the remaining sample/review limitations.
- **Tools/models:** Codex repository editing, Git diff review, Git commit/push; thread metadata records `gpt-6-luna`, reasoning effort `high`.

### 2026-12-14 — T03 live-web usability report

- **Stage:** Test / Review / Document
- **Evidence:** After receiving a direct public link, T03 confirmed using the live Await web interface with fictional data. They reported completing all four tasks unaided: understood Await, created an application follow-up due Dec 17, found the date, changed it to Dec 18, and resolved it. No app error was reported. Exact device/browser and direct observation were not captured.
- **Feedback:** T03 suggested date-specific copy (“Check-in date successfully updated to December 18, 2026.”), but did not report that as a verbatim toast. The deployed toast already states “Follow-up updated · next check-in Dec 18, 2026.” No code change was required from this suggestion.
- **Measurement:** Three sessions are logged. T01 and T03 reported unaided create/find; T02's assistance level is unknown. The planned 4-of-5 success target remains unproven.
- **Tools/models:** Public web release and Codex conversation; thread metadata records `gpt-6-luna`, reasoning effort `high`.

### 2026-12-15 — Stable installable web release

- **Stages:** Build / Test / Ship / Document
- **Problem:** Expo Go's development tunnel can disconnect after the server stops, producing HTTP 502 on reopening.
- **Change:** The Pages export now includes an install manifest, home-screen icons, and a service worker that caches only static app files for offline opening after the first online visit. The worker is scoped to the Await site. Native notifications remain mobile-build features; web storage is separate from Expo Go.
- **Verification:** Expo web export and lint passed locally. The project is JavaScript without a `tsconfig.json`; `tsc --noEmit` printed usage and did not type-check the app. Deployment verification is recorded in release readiness.
- **Tools/models:** Codex repository editing, Expo CLI, GitHub Actions; the current session did not expose an exact model identifier.


### 2026-12-15 — Standalone launch and update configuration

- **Stages:** Build / Test / Document / Ship
- **Decision:** Configure embedded native release bundles and EAS Update channels so installed previews can launch without Metro. Keep local accounts and records unchanged.
- **Change:** Installed SDK-compatible `expo-updates`, configured EAS Update with the CLI, and added a physical-device iOS preview profile. Startup now blocks writes if local data cannot be read and offers a retry. The web service worker opens its cached shell immediately.
- **Verification:** Seven unit tests, lint, Expo Doctor (20/20), iOS and Android production exports, and a local iOS prebuild passed. The final web release reopened in the browser after its local server stopped. EAS archive inspection passed. EAS pre-build inspection reported a failure without a detailed cause.
- **Boundary:** No signed native build or physical offline cold launch was verified. The EAS project had no builds and the device lookup found no Apple team. Apple signing and a registered iPhone are required for an ad hoc preview. No paid service was started. The Expo Go QR still requires a running development server.
- **Tools/models:** Codex repository editing, Expo SDK 58 CLI, EAS CLI and browser verification. The current session did not expose an exact model identifier.
- **Artifacts:** [Native release guide](native-release.md), `await-mobile/eas.json`, `await-mobile/app.json`, `await-mobile/src/lib/startup-storage.js`, `await-mobile/tests/startup-storage.test.cjs`.

### 2026-12-15 — Editorial interface redesign

- **Stages:** Build / Test / Document
- **Change:** Matched the supplied screenshots with a charcoal palette, warm accents, serif headings, a summary panel, dashed empty states, and Dashboard, Trackers, Agenda and Insights navigation. Restyled the welcome and account screens. Settings and activity remain available through the profile control.
- **Verification:** A temporary local preview with onboarding bypassed for testing showed the new screens. A fictional follow-up was created and resolved, the Done filter worked, and Agenda and Insights opened. Web, iOS and Android exports, lint, seven unit tests and Expo Doctor passed.
- **Boundary:** The redesigned native app has not been installed on a physical device. The app version was raised to 1.1.0 for the new native font and SVG dependencies. The public web deployment has not been updated.
- **Tools/models:** Codex repository editing, Expo CLI, local browser preview. Exact model identifier was unavailable in this session.

### 2026-12-15 — Clean dashboard

- Removed the dashboard’s next-follow-ups list and the option to restore demo records. New spaces start empty.
- Existing untouched legacy examples are removed on load using their original fields and event history. Edited examples and user-created records are retained in Trackers.
- Nine unit tests and lint passed. The migration tests cover changed dates, notes, attachments and history.

### 2026-12-15 — Criteria review and contact history

- **Stages:** Understand / Plan / Build / Test / Review / Document / Ship / Automate.
- **Evidence:** Two anonymous reviewers responded. V01 reported no concerns; V02 identified inconsistent web/mobile reminders. Task assistance levels remain unknown. [Criteria review](criteria-review-2026-12-15.md) records the actual results and open targets.
- **Decision:** Explain platform-specific reminder behavior, add a dated contact log, and serialize reminder changes per item. Failed cancellation stops replacement to avoid duplicates.
- **Verification:** Sixteen Node tests, lint, SDK dependency check and iOS/Android/web exports passed. An isolated web preview with onboarding bypassed verified fictional create, contact logging, resolve and persistence after reload. The production export retains normal onboarding.
- **Tools/model:** Codex repository editing, Expo CLI, Node test runner and isolated browser UI. Exact model and reasoning-effort settings were not exposed for this session.
- **Limits:** Native notification delivery and signed builds remain unverified. No additional independent market interviews were conducted. The 4-of-5 unaided target remains open.

### 2026-12-15 — Usability follow-up and automated accessibility checks

T02 and T04 explicitly confirmed unaided creation and date finding. With observed T01 and self-reported T03, the target was met at 4/5. T05 subsequently confirmed both tasks without help, bringing the result to 5/5. These are owner-network participants and do not establish independent market validation.

Codex used the local web export, Playwright Core, Chrome and axe-core to scan registration, dashboard, new follow-up, details and contact log. Initial findings prompted contrast and accessible-name fixes. The final scan reported zero violations for the selected WCAG tags on those five screens. Run `npm run a11y:audit` in `await-mobile` with Chrome installed, or set `CHROME_PATH`. This automated scan cannot establish full accessibility compliance. Native OS notification delivery and standalone builds remain unverified.

### 2026-12-15 — T05 follow-up

T05 selected “Both without help” when asked whether they created the follow-up and found its check-in date in their live test. This retrospective self-report brings unaided create/find to 5/5, with T01 observed and T02–T05 self-reported. It does not verify other task details or independent market validation.

### 2026-12-15 — Offline restart and native delivery follow-up

- **Web verification:** `npm run offline:check` exports the app, installs its service worker in an isolated Chrome profile, creates a fictional account and follow-up, stops the local server, closes the browser, and launches the same profile offline. The saved follow-up opened successfully from the cached shell. The cache contained 37 static files. This covers the local export in desktop Chrome.
- **Native verification:** The owner reported seeing the generic iPhone QA alert scheduled for Dec 15 at 9:00 AM. The notification queue and exact delivery timestamp were not independently inspected. See the [device checklist](native-device-checklist.md).
- **Engineering checks:** 16 Node tests, lint, SDK dependency validation, Expo Doctor (20/20), and iOS/Android JavaScript exports passed. Native binaries were not signed or installed for these checks.
- **Tools and models:** Codex, Node, Playwright Core, Chrome, Expo CLI and Expo Doctor. Per-turn model and reasoning settings were not exposed for these checks.
- **Remaining limits:** Physical installed-web offline launch, native OS cancellation and recurrence delivery, signed standalone builds, and outside-network market validation remain unverified.

### 2026-12-15 — Native queue inspection and public market context

- **Change:** Added an opt-in native details control that reads permission and the pending count for the selected follow-up. It exposes no other records and does not change scheduling.
- **Verification:** 17 Node tests, lint, SDK checks, iOS/Android JavaScript exports and the five-screen web axe scan passed. The new unit test covers filtering a synthetic queue. Physical queue observations are pending.
- **Research:** [Public market comparison](problem-fit.md) records overlap with two App Store listings. This is secondary research. A consenting outside-network participant was invited to compare a fictional case with their usual method; detailed results are pending.
- **Build boundary:** The owner chose to keep native builds on hold. No signed build was started. Expo Go remains a temporary development session.
- **Tools:** Codex, Expo CLI, Node tests, Playwright Core, axe-core and public App Store listings. Per-turn model settings were not exposed.

### 2026-12-15 — Device queue follow-up

Both devices initially reported 1, 0, 0 pending reminders after save, edit and resolve. A later check after waiting and reopening details reported 1 after edit on both. The diagnostic now waits for in-flight reminder operations before reading the queue. A unit test verifies the ordering. The original zero's cause remains uncertain. A later read showed 1 after edit on both devices; permission was reported allowed. Both devices were reported to show Dec 17 and 1 pending reminder for the new daily occurrence.

An outside-network participant consented to anonymous notes and described using WhatsApp and phone notes. They estimated 3–5 minutes for the usual method and reported 7 seconds for the Await task. The exact timed scope, assistance and preference were not yet confirmed. This is one reported comparison, with an estimated baseline, and cannot establish a general time saving.

### 2026-12-15 — Participant and recurrence follow-up

- The consenting outside-network participant confirmed finding both dates in live Await without help in 7 seconds. They preferred Await’s centralized information and reminders. Their 3–5 minute WhatsApp/notes baseline was estimated. This single self-reported comparison does not establish a general time saving.
- The owner confirmed the new daily occurrence showed Dec 17 and one pending reminder on both iPhone and Android. Delivery of that alert, delivery after restart, and signed native builds remain unverified. The owner chose to hold builds.
- The staged release passed 18 Node tests, lint, web axe checks and an offline browser restart check. The reminder check waits for in-flight scheduling before reading the queue.

### 2026-12-16 — QA lifecycle delivery

The owner reported receiving the QA lifecycle test alert on both iPhone and Android. Exact times and reboot state were not reported. The Dec 17 recurring alert and post-reboot delivery remain unverified.

The owner subsequently confirmed today's alert arrived on both phones after reboot. This is a self-report; exact times and notification history were not inspected. Dec 17 recurring delivery remains unverified.

The owner clarified the alerts came from Expo Go. Separately, they report installing the hosted Await web app to both phones’ Home Screens and using it offline to save work without a computer or Expo Go. This is owner-reported physical-device offline usability; web does not schedule native reminders.


### 2026-12-16 — Submission scope review

Codex reviewed the supplied challenge image against the repository, evidence pack and live-release record. The required deliverables are the public repository with AGENTS.md and history, this evidence pack, and a live URL or runnable release. The web release fulfills the latter. Native store builds, formal accessibility certification, additional research and further native alert checks are optional follow-up work.

The challenge panel and release checklist now distinguish submission evidence from optional checks. Existing verification boundaries remain recorded. Codex ran lint, 18 unit tests and the web export successfully after the change. The current turn did not expose a separate model or reasoning-effort selector; see the existing model record for available thread metadata.

### 2026-12-17 — QA notification follow-up

The owner reported receiving the QA notification again in the morning on both iPhone and Android, with the reminder set to 9:00 AM. This is owner-reported delivery evidence on both platforms, consistent with the scheduled recurring occurrence. Exact timestamps and notification identity were not independently verified. See the [device checklist](native-device-checklist.md).

### 2026-12-17 — Lifecycle coverage and depth review

- **Task:** Reconcile the eight lifecycle stages with the current evidence and complete the rubric's evidence record.
- **Decision:** Added [lifecycle coverage](lifecycle-coverage.md) with each stage's question, result, decision, evidence and limits. Updated the in-app rubric to “Evidence complete” and refreshed Plan and Test statuses. The label does not claim a judging score.
- **Checks:** SDK compatibility, lint, 20 Node tests, web export, offline restart and a browser check of the rubric passed. TypeScript could not run because the JavaScript project has no tsconfig.
- **Remaining limits:** The interviews are a convenience sample, plan reviews were brief, and native alerts were owner-reported in Expo Go. Standalone native builds and formal audits remain open.
- **Tools/model:** Codex repository editing, Node, Expo CLI and Playwright. The current turn's exact model and reasoning setting were not exposed.

### 2026-12-17 — Documentation completion

- **Task:** Bring the GitHub documentation up to date with the branded startup, offline web installation, IndexedDB, QR, QA reports and lifecycle rubric.
- **Evidence:** [Documentation completion](documentation-completion.md) links the changes, setup, privacy boundaries, verification results and [rubric screenshot](assets/lifecycle-rubric.png). The [web QR](assets/await-offline-web-qr.png) was decoded to the public Await URL.
- **Decision:** Mark the in-app Document stage “Evidence complete.” Remaining native and research checks stay open.
- **Tools:** Codex repository editing, Expo CLI, Node and Playwright. The current turn's exact model and reasoning setting were not exposed.

### 2026-12-18 — improvement session

- **Task and stages:** Prepared outside-network research, added a local follow-up composer and merge-only backups, reviewed web interactions and accessibility, strengthened CI, and refreshed positioning and judge evidence.
- **Artifacts:** [Study kit](outside-network-study.md), [product changes](product-improvement-2026-12-18.md), [QA](qa-record.md), [review](review.md), [problem fit](problem-fit.md), [judge summary](submission-summary.md), and [improvement checklist](improvement-checklist.md).
- **Result:** [Commit 5584f22](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/5584f22) passed [Pages run 50252068240](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/50252068240). A live browser showed the new controls after refresh. The [update notice check](../await-mobile/scripts/update-release-check.cjs) verified a voluntary reload after a worker update.
- **Native:** An Android internal preview was requested on the free plan. [EAS build](https://expo.dev/accounts/1saini1/projects/await-mobile/builds/545fb337-2429-49c5-a023-390d655c129b) and [device run sheet](native-device-checklist.md) record the remaining checks.
- **Model and effort:** Thread metadata reports `gpt-6-luna` and `high`. Per-call token totals, cost and selector changes were not exposed for this session. [Effort discipline](model-and-effort-discipline.md) describes future use and historical limits.
- **Capabilities:** Repository inspection and editing, official-source research, browser testing, automated checks, GitHub Actions and EAS build setup. [Capability map](codex-capability-fit.md) links outcomes. No new participant or device results were invented.

### 2026-12-18 — release and native build follow-up

[Pages run 50253419100](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/50253419100) passed for [commit 86c98d5](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/86c98d5). The live browser showed the current settings, HTTP returned 200, and the deployed worker matched the local export by SHA-256. The simulated update test passed.

The [Android preview](native-build-record.md) finished as an internal APK. The Android development build was in progress at the last check. The EAS device lookup found no Apple teams, so iOS signing remains blocked. [Physical-device results](native-device-checklist.md) and new outside-network research remain pending.

### 2026-12-18 — Android development build and preview retention

The [Android development build](https://expo.dev/accounts/1saini1/projects/await-mobile/builds/5b2c7506-ef43-4552-9678-25aae09420b6) finished at 08:25 UTC from [commit 86c98d5](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/86c98d5). EAS produced an internal APK. The development client uses Metro.

The preview APK was downloaded from EAS into the owner's Downloads folder because its EAS artifact expires on 1 January. ZIP integrity and SHA-256 were checked. The [build record](native-build-record.md) contains the checksum and file name. Physical installation, notification delivery and native file handling remain pending in the [device run sheet](native-device-checklist.md). No device result is claimed.

### 2026-12-19 — judge-first repository and live experience

The organizer confirmed the original submitted pack is locked. The project was submitted on 17 December. The public repository and live app are the current improvement surfaces. This repository pack is supporting material.

The [README](../README.md) now opens with the rubric, eight stages, model scope, limitations and current app captures. The [first-run flow](../await-mobile/src/components/WelcomeScreen.js) opens a new local workspace without registration. Existing local accounts retain a device sign-in path. The [sample walkthrough](../await-mobile/App.js) is opt-in, labelled, removable and does not schedule alerts.

The [browser workflow](../await-mobile/scripts/workflow-smoke.cjs) passed the sample create, history, draft, resolve and delete path, existing-account guard, normal creation, composer, backup and reload. [QA](qa-record.md) records the 28 unit tests, accessibility and offline checks. [Review](review.md) records the web interaction check. Independent interviews and standalone device observations remain pending.

Thread metadata reported `gpt-6-luna` and `high` on 19 December. The selector was unchanged for this work. Related checks were batched. Per-call tokens and cost were not exposed. [Model discipline](model-and-effort-discipline.md) records the task fit.

The [judge-first commit](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/edae0256edcc57b7bdac1fd738244672b4e982c1) passed [Pages run 50485444319](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/50485444319). A fresh browser verified the live sample, draft, resolution and challenge status with no page errors. [QA](qa-record.md) records the result.

The [updated Android preview](native-build-record.md) finished at 12:26 UTC from edae025. Its APK was retained locally with an integrity check and SHA-256. The linked EAS project returned no iOS builds or submissions. App Store Connect status could not be checked without an API key. Physical notification testing remains pending.

### 2026-12-19 — physical validation access check

The workstation reported no connected physical mobile-device candidates. Android debugging tools and full Xcode device tools were unavailable. The [device run sheet](native-device-checklist.md) and [outside-network study kit](outside-network-study.md) define the work that needs a physical phone and consenting participants. No new device or interview result was obtained.

### 2026-12-21 — Android recovery and outside-network evidence

USB inspection verified the installed preview on a Redmi Note 7 Pro running Android 10. The [device run](native-device-checklist.md) records save, reschedule, off/on, resolution and recurrence. Force stop removed an Android alarm while the app still listed a pending reminder. [Commit 5dd71ba](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/5dd71ba) rearms future Android alarms on launch. Nine controller tests passed. The [replacement preview](native-build-record.md) restored the alarm after force stop and relaunch on the phone.

The user scheduled a synthetic delivery check for 22 December at 9:00 AM local. The Android alarm was present. Delivery remains unobserved. Standalone iOS and reboot checks remain open.

[N01](outside-network-study-results.md) consented to anonymous public notes and reported a successful usability session. The participant's account is self-reported.

N02 provided consented anonymous notes and reported completing the core tasks without assistance. The volunteer reported no prior personal connection to the researcher. The owner later confirmed the interview was independent. The original notes did not separately record professional ties.

N03 provided consented anonymous notes about a delayed refund and reported completing the follow-up, reminder and resolution tasks. They reported no prior personal or professional connection to the researcher.

N04 provided consented anonymous notes about a delayed complaint response. They reported completing creation, editing, reminder scheduling and resolution without assistance. They suggested customizable reminder intervals.

N05 provided consented anonymous notes about a delayed internship response. They reported creating and editing a request, configuring a reminder and updating its status independently. They suggested categories. The app already provides category controls, so discoverability merits review.

The owner confirmed N02–N05 were independent interviews. Together with N01, the five accounts meet the planned independent interview sample size. All usability outcomes remain self-reported.

The work used USB device inspection, shell commands, source editing, focused tests, Expo build tools, Git and official documentation. Per-call token counts and reasoning effort were not exposed. The record excludes personal chat exchanges.

### 2026-12-21 — iOS standalone verification

The linked Expo project had no iOS builds and the device lookup reported no Apple teams. Full Xcode was unavailable and Expo Simulators reported unavailable. The owner confirmed there was no standalone iOS build or Apple Developer team yet.

The iOS JavaScript export, isolated Expo prebuild, TypeScript check and 31 Node tests passed. An unsigned simulator QA profile was added in [commit aba3fba](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/aba3fba). The [EAS build](https://expo.dev/accounts/1saini1/projects/await-mobile/builds/3fc0e90e-e4b4-4a77-b455-09ef565b142c) ran from 16:06:46 to 16:15:55 UTC. Its downloaded archive contained the expected bundle ID, simulator executable and embedded JavaScript. [Verification details](ios-standalone-verification.md) include the SHA-256 and limits.

The simulator app could not be launched here. Physical iPhone installation, offline relaunch, notification delivery and TestFlight processing remain unverified. No signing credentials were changed or store submission made.

The work used the Expo app stores and simulator skills, Expo build tools, shell and repository inspection, tests, Git and official documentation. Per-call token counts and reasoning effort were unavailable for this turn.

### 2026-12-22 — Physical iPhone verification

A locally signed Release build of commit `da7c40b` was installed on an iPhone 15 Pro running iOS 27.2.1. Signature verification passed and the provisioning profile included the device. The owner confirmed the app opened.

The owner reported one pending reminder after saving and rescheduling, zero then one after disabling and enabling reminders, zero after resolving, and one for the next recurring occurrence. Offline reopening preserved the QA entries. The [iOS verification record](ios-standalone-verification.md) documents the build and the limits of these observations.

The owner scheduled a 9:00 AM local delivery check for 23 December and backgrounded Await. Delivery remains pending. The owner chose to continue with the free Personal Team. TestFlight requires an enrolled Apple Developer Program team and remains pending.

The work used Xcode, CocoaPods, device tools and signature inspection. Physical interaction results were reported by the owner. Per-call token counts and reasoning effort were unavailable.

### 2026-12-22 — Android delivery report

The owner reported receiving the Android delivery alert as scheduled. The standalone Android run recorded an alarm for 22 December at 9:00 AM local. The exact delivery timestamp and notification identity were not independently inspected. See the [device record](native-device-checklist.md#22-december-2026--android-delivery-report). Reboot behavior remains unverified.

### 2026-12-22 — iPhone delivery report

The owner confirmed receiving a `QA iOS delivery` alert from the standalone Await app. Its scheduled time was 22 December at 9:00 AM local. The exact arrival timestamp was not separately recorded. The separate occurrence scheduled for 23 December remains pending. See the [iOS verification record](ios-standalone-verification.md).

### 2026-12-23 — iPhone delivery confirmation

The owner reported receiving the standalone Await alert scheduled for 23 December at 9:00 AM local. The exact arrival timestamp was not independently inspected. The [iOS verification record](ios-standalone-verification.md) contains the physical build and lifecycle evidence. TestFlight and reboot behavior remain open.
