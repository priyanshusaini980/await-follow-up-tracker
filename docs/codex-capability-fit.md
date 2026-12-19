# Codex capability use and fit

**Updated:** 2026-12-13  
**Project:** Await, a local-first Expo app for tracking follow-ups  
**Purpose:** Make the Codex work auditable against the challenge's “Codex Capability Use and Fit” criterion. This record describes capabilities actually used and links to their artifacts; it does not claim a score.

## Capability-to-outcome map

| Codex capability | How it fit this project | Evidence |
| --- | --- | --- |
| Conversation and structured research | Turned the workshop brief into neutral, sequential interview questions; adapted follow-ups to participant answers; captured consent and adult eligibility; synthesized paraphrased evidence while separating observation from interpretation. Participants supplied the experiences themselves. | [`understand-interview-guide.md`](understand-interview-guide.md), [`understand-synthesis.md`](understand-synthesis.md) |
| Repository inspection and planning | Inspected the existing Expo app and challenge requirements, then converted the eight official stages and workshop date into a scoped, dated plan with exit conditions and open gates. | [`plan.md`](plan.md), [`evidence-pack.md`](evidence-pack.md) |
| Code editing and debugging | Updated the React Native/Expo application in small patches. A recurrence edge case was isolated into a reusable rule and fixed so overdue recurring items advance from today; the product remains local-first. | [`await-mobile/src/lib/recurrence.js`](../await-mobile/src/lib/recurrence.js), [`await-mobile/tests/recurrence.test.cjs`](../await-mobile/tests/recurrence.test.cjs), [`review.md`](review.md) |
| Test creation and execution | Used focused recurrence tests, lint, Expo Doctor, browser smoke checks, and the repository's GitHub Actions workflow to catch regressions and verify exported web output. Test results are recorded with their scope and limits. | [`qa-record.md`](qa-record.md), [workflow 49089927865](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49089927865) |
| Browser and UI interaction | Exercised the app on isolated local browser origins to create, inspect, resolve, search, filter, and reload a disposable record. Separately checked deployed keyboard access and the challenge progress panel. | [`qa-record.md`](qa-record.md), [`review.md`](review.md) |
| Visual generation and refinement | Used Codex image generation for locally bundled product artwork and the launcher mark, then refined the Expo screens to match the challenge palette and keep the evidence/status panel readable. Assets are bundled with the app rather than fetched from a third-party host. | [`await-mobile/assets/await-hero-v2.png`](../await-mobile/assets/await-hero-v2.png), [`await-mobile/assets/await-app-icon.png`](../await-mobile/assets/await-app-icon.png), [`evidence-pack.md`](evidence-pack.md) |
| Git, GitHub, and release workflow | Kept changes in reviewable commits, pushed to the public repository, used GitHub Actions for test/build/deploy checks, and recorded the live URL and results. | [Public repository](https://github.com/priyanshusaini980/await-follow-up-tracker), [`release-readiness.md`](release-readiness.md), [latest Pages workflow](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49089927865) |
| Evidence and status reconciliation | Compared current project evidence with the challenge checklist, corrected stale status in the app and documents, and retained explicit “pending” states where evidence is incomplete. | [`evidence-pack.md`](evidence-pack.md), [`release-readiness.md`](release-readiness.md) |

## Representative task prompts

These are short summaries of task instructions used during the work, not verbatim transcripts:

- Translate the supplied one-month challenge and official eight-stage sequence into a dated, runnable plan with clear evidence and release gates.
- Build Await around the follow-up problem while preserving local-first storage, generic resettable samples, readable mobile forms, and accurate integration limits.
- Investigate and fix the overdue recurrence behavior, then capture focused automated checks and isolated browser results.
- Ask participants about recent real waiting experiences without suggesting answers, then record anonymous paraphrases and separate stated preferences from actual product use.
- Reconcile the app's challenge panel with dated evidence, mark only supported milestones met, and keep unresolved lifecycle work visible.

## Fit and evidence boundaries

- Codex was used where it directly supported this solo build: repository-aware planning, targeted implementation, debugging, visual assets, test/QA work, evidence writing, and release verification.
- Human participants—not Codex—provided interview answers. Their answers were not generated, embellished, or presented as representative research.
- Owner-network interviews meet the numeric 3–5 interview target but are a convenience sample, not independent market validation. Participant usability sessions and some lifecycle checks remain open.
- Device reminder delivery on iPhone and Android is owner-reported. Codex did not independently observe the notification alerts.
- AI message generation, cloud sync, email/WhatsApp integrations, and remote push are not connected in the app; no claim is made that they work.

## Model record

Codex thread metadata retrieved on 2026-12-13 reports model **`gpt-6-luna`** and reasoning effort **`high`** for this project conversation. This is thread-level selector state; the available history does not show per-turn changes. Image-generation tools still do not expose their underlying model identifiers. See the [evidence pack model record](evidence-pack.md#codex-and-model-record).

## 2026-12-18 — capability outcomes

| Capability | Outcome and evidence |
| --- | --- |
| Research | Official product documentation informed the [positioning comparison](problem-fit.md). [Study kit](outside-network-study.md) prepares human research without inventing findings. |
| Browser testing | The [smoke test](../await-mobile/scripts/workflow-smoke.cjs) exposed a web date picker that rendered nothing. The browser date input and inline validation now work. [QA](qa-record.md) records the checks. |
| Code and review | [Composer](../await-mobile/src/components/MessageComposer.js) and [backup rules](../await-mobile/src/lib/workspace-backup.js) add a local workflow and preserve conflicting records. [Review](review.md) records the accessibility fixes. |
| Visual generation and capture | Earlier generated artwork is bundled locally, as recorded above. The [current screen captures](../README.md#screens) come from the actual exported app using fictional data. |
| Security checks | The [secret scan](../await-mobile/scripts/secret-scan.cjs) and npm audit cover limited patterns and known dependency advisories. Six moderate advisories remain. No formal security audit is claimed. |
| GitHub and CI | The [workflow](../.github/workflows/pages.yml) runs SDK checks, tests, lint, scoped type checking, security checks, web export and browser smoke before deploying. |
| Native release planning | [Native checklist](native-device-checklist.md) and [release guide](native-release.md) distinguish JavaScript exports, signed builds and device observations. |

Independent agent exploration was not used. The checks were batched in one workspace and their outputs reviewed directly.

The live browser check caught an already-open tab showing the previous interface after deployment. Refreshing revealed the new backup controls. A [web update notice](../await-mobile/scripts/web-update-notice.js) and [service-worker update test](../await-mobile/scripts/update-release-check.cjs) now provide a voluntary reload path for future updates.

The [Android preview](native-build-record.md) completed in EAS. The build logs showed Gradle compilation and the artifact metadata identified an APK. The account's Apple team lookup found no teams, so iOS signing remains pending. The [latest Pages run](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/50253419100) passed and the live settings were checked.

The [Android development build](native-build-record.md) also finished in EAS. The preview APK was downloaded and its archive integrity and SHA-256 checked for retention after the EAS download expires.

## 2026-12-19 — judge-facing update

Repository inspection identified the registration barrier and stale challenge copy. The [welcome screen](../await-mobile/src/components/WelcomeScreen.js) and [sample flow](../await-mobile/App.js) remove that barrier for new workspaces and preserve existing local accounts. The [browser workflow](../await-mobile/scripts/workflow-smoke.cjs) verified the path and captured the [current screens](../README.md#screens). [QA](qa-record.md) records accessibility, offline and security-check limits.
