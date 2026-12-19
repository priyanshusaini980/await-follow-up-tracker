# Await

**Task managers track what I must do. Await tracks what someone else owes me.**

Keep a refund, repair, application, payment or reply in view with its next check-in, contact history and editable follow-up draft.

**[Open the live app](https://priyanshusaini980.github.io/await-follow-up-tracker/) · [Codex Evidence Pack](Await-Codex-Evidence-Pack.md) · [Judge details](docs/submission-summary.md)**

Await is a local-first web and mobile follow-up tracker. It supports recurring check-ins, contact logs, polite/firm/final drafts, copy/share, and merge-only JSON backups. [Product behavior](docs/product-improvement-2026-12-18.md)

**Submission status** The project was submitted on 17 December 2026. The organizer confirmed the original submitted evidence pack is locked. This repository and the live app have been improved since submission. The pack here is supporting material. [Release record](docs/release-readiness.md)

## Judge summary

| Rubric | Weight | Strongest evidence |
| --- | ---: | --- |
| Lifecycle coverage and depth | 30 | [Eight-stage review](docs/lifecycle-coverage.md) and [study kit](docs/outside-network-study.md) |
| Codex capability use and fit | 25 | [Capability outcomes](docs/codex-capability-fit.md) |
| Model and reasoning-effort discipline | 20 | [Model record](docs/model-and-effort-discipline.md) and [work ledger](docs/codex-work-evidence-ledger.md) |
| Working result and engineering craft | 15 | [QA record](docs/qa-record.md), [workflow test](await-mobile/scripts/workflow-smoke.cjs) and [CI](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/50257123220) |
| Problem worth solving and originality | 10 | [Problem fit and sourced comparisons](docs/problem-fit.md) |

| Lifecycle | Evidence |
| --- | --- |
| Understand | Five owner-network interviews and one reported outside-network comparison. [Synthesis](docs/understand-synthesis.md) |
| Plan | Dated roadmap, scope and two brief reviews. [Plan](docs/plan.md) |
| Build | Local tracking, history, composer and backup. [Product](docs/product-improvement-2026-12-18.md) |
| Test | 28 unit tests plus web workflow and offline checks. [QA](docs/qa-record.md) |
| Review | Keyboard, accessibility and interaction findings. [Review](docs/review.md) |
| Document | Setup, privacy and release evidence. [Release checklist](docs/release-readiness.md) |
| Ship | Public Pages release and CI. [Live app](https://priyanshusaini980.github.io/await-follow-up-tracker/) |
| Automate | Opt-in local reminders and queue checks. Expo Go delivery was owner-reported. [Automation record](docs/automation-record.md) |

The historical record reports 134 selected turns, 3,092 calls and about 441M tokens, with 113 high-effort and 21 low-effort turns. Thread metadata reports `gpt-6-luna` and `high`. Per-turn rationale and unavailable token details cannot be inferred. Small edits and routine checks suit low effort. Architecture, debugging and release decisions warrant deeper review. [Effort discipline](docs/model-and-effort-discipline.md)

The five interviews came through the owner's network. One create/find session was observed and four were participant-reported. New independent sessions and standalone device checks remain pending. Android APKs were built. iOS signing needs an Apple team. Local data does not sync, and records and backups are unencrypted. Rubric weights are not awarded scores. [Native build record](docs/native-build-record.md)

## Screens

Actual exported web app screens with fictional data, captured by the [browser workflow test](await-mobile/scripts/workflow-smoke.cjs). [First-run screen](docs/assets/await-first-run.png) · [Animated screen walkthrough](docs/assets/await-walkthrough.gif)

| Dashboard | Create a follow-up |
| --- | --- |
| [![Await dashboard](docs/assets/await-dashboard.png)](docs/assets/await-dashboard.png) | [![Create follow-up](docs/assets/await-create.png)](docs/assets/await-create.png) |
| **Detail and history** | **Message composer** |
| [![Follow-up detail](docs/assets/await-detail.png)](docs/assets/await-detail.png) | [![Message composer](docs/assets/await-composer.png)](docs/assets/await-composer.png) |
| **Challenge evidence** | |
| [![Challenge evidence view](docs/assets/await-challenge.png)](docs/assets/await-challenge.png) | |

## Try it

[Open the live app](https://priyanshusaini980.github.io/await-follow-up-tracker/) or scan the [web QR](docs/assets/await-offline-web-qr.png). Open the local workspace, choose **Try a sample follow-up**, save it, open its details and mark it resolved. The fictional sample can be deleted from its details. Choose **Add your first follow-up** for your own item.

Open any follow-up to log contact or draft a message. Copy or share the draft, then log it as sent and set the next date. Settings exports and merges JSON backups. Existing local accounts remain supported on the device where they were created.

On iPhone use Safari → Share → Add to Home Screen. On Android use Chrome → Install app. Open the installed icon online once and wait for **Offline app files are ready on this device**. It can then reopen offline. Native reminders require permission and an installed mobile app. Web dates do not trigger native alerts. [Privacy notice](await-mobile/public-pages/privacy.html)

## Run and verify

Use Node.js 22.

```sh
cd await-mobile
npm ci
npx expo start
```

Expo Go needs a running development server. To verify the static release with Chrome installed

```sh
npx expo install --check
npx expo-doctor
npm run typecheck
npm test
npm run lint
npm run release:web
npm run workflow:smoke
node scripts/a11y-audit.cjs
npm run update:check
npm run offline:check
```

The type check covers the pure JavaScript modules listed in `tsconfig.json`. Set `CHROME_PATH` if Chrome is installed elsewhere. [App guide](await-mobile/README.md) and [native release guide](docs/native-release.md) cover setup and signing. [QA record](docs/qa-record.md) records the checks and their limits.

## Publishing

[GitHub Actions](.github/workflows/pages.yml) checks and deploys the web export from `main`. The public repository contains [AGENTS.md](AGENTS.md) and the commit history. Local templates work without an AI service. Cloud sync, OCR and external messaging integrations are not connected.
