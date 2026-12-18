# Await

**Track what someone else owes you.** Await keeps the next check-in, contact history and an editable follow-up message together for refunds, repairs, applications, payments and replies. [Open the live app](https://priyanshusaini980.github.io/await-follow-up-tracker/).

[Judge summary](docs/submission-summary.md) · [Codex Evidence Pack](Await-Codex-Evidence-Pack.md) · [Lifecycle review](docs/lifecycle-coverage.md) · [Release checklist](docs/release-readiness.md)

## Try it

Open the [live web app](https://priyanshusaini980.github.io/await-follow-up-tracker/) or scan the [web QR](docs/assets/await-offline-web-qr.png). On iPhone use Safari → Share → Add to Home Screen. On Android use Chrome → Install app. Open the installed icon online once and wait for **Offline app files are ready on this device**. It can then reopen offline.

Create a local account, add a follow-up and set its next check-in. Open a record to log contact or draft a polite, firm or final-escalation message. Copy or share the draft, then log it as sent and set the next date. Settings exports and merges JSON backups. [Product behavior and limits](docs/product-improvement-2026-12-18.md)

Each installation has separate local data. Cloud sync and password recovery are unavailable. Follow-up records and JSON backups are unencrypted. Keep backups private and avoid clearing storage. Native reminders require permission and an installed mobile app. Web dates do not trigger native alerts. [Privacy notice](await-mobile/public-pages/privacy.html)

## Screens

Actual exported web app screens, captured with fictional data by the [browser workflow test](await-mobile/scripts/workflow-smoke.cjs). [Animated screen walkthrough](docs/assets/await-walkthrough.gif)

| Dashboard | Create a follow-up |
| --- | --- |
| [![Await dashboard](docs/assets/await-dashboard.png)](docs/assets/await-dashboard.png) | [![Create follow-up](docs/assets/await-create.png)](docs/assets/await-create.png) |
| **Detail and history** | **Message composer** |
| [![Follow-up detail](docs/assets/await-detail.png)](docs/assets/await-detail.png) | [![Message composer](docs/assets/await-composer.png)](docs/assets/await-composer.png) |
| **Challenge evidence** | |
| [![Challenge evidence view](docs/assets/await-challenge.png)](docs/assets/await-challenge.png) | |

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

Set `CHROME_PATH` if Chrome is installed elsewhere. [App guide](await-mobile/README.md) and [native release guide](docs/native-release.md) cover setup and signing. [QA record](docs/qa-record.md) records the checks and their limits.

## Evidence and limits

The workshop was 8 December 2026. The calendar-month anniversary is 8 January 2027. The organizer’s cutoff time is unconfirmed. [Problem fit](docs/problem-fit.md) and [study kit](docs/outside-network-study.md) separate existing interviews from pending research. [Codex capability fit](docs/codex-capability-fit.md) and [model discipline](docs/model-and-effort-discipline.md) document the work and attribution limits.

Five interviews came through the owner’s network. Five usability sessions include one observed and four reported create/find outcomes. Native alert delivery was owner-reported in Expo Go. Standalone device checks and additional outside-network sessions remain pending. [Device checklist](docs/native-device-checklist.md)

## Publishing

[GitHub Actions](.github/workflows/pages.yml) checks and deploys the web export from `main`. The public repository contains [AGENTS.md](AGENTS.md) and the commit history. Local templates work without an AI service. Cloud sync, OCR and external messaging integrations are not connected.
