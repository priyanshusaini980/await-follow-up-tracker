# Ship — challenge submission readiness

> **Current status, 19 December 2026**
> Submitted 17 December. The organizer confirmed the original submitted evidence pack is locked. The public repository and live app remain the current improvement surfaces. The pack in this repository is supporting material. The final tagged release is planned near 8 January, subject to the organizer’s cutoff.
>
> [Judge summary](submission-summary.md) · [Improvement checklist](improvement-checklist.md) · [Live app](https://priyanshusaini980.github.io/await-follow-up-tracker/)

## Required deliverables

- [x] [Public GitHub repository](https://github.com/priyanshusaini980/await-follow-up-tracker) with commit history and AGENTS.md.
- [x] [Codex Evidence Pack](evidence-pack.md) covering all eight lifecycle stages, available model and reasoning-effort records.
- [x] [Runnable live web release](https://priyanshusaini980.github.io/await-follow-up-tracker/) hosted independently of Expo Go.

## Judging evidence

- **Lifecycle coverage and depth** — [Eight-stage evidence review](lifecycle-coverage.md) links the questions, results and decisions for Understand through Automate. Remaining limits are recorded.
- **Document** — [Documentation completion](documentation-completion.md) links setup, change history, privacy, verification and QR artifacts.
- **Codex capability use and fit** — See [capability map](codex-capability-fit.md).
- **Model and reasoning-effort discipline** — See [model record](model-and-effort-discipline.md) for available metadata and limits.
- **Working result and engineering craft** — Web smoke, offline restart, automated tests, lint and accessibility spot checks are recorded.
- **Problem worth solving and originality** — See [problem fit](problem-fit.md) for interview findings and an outside-network comparison.

## Release scope

The challenge allows a live URL or runnable release. The hosted web app supplies the live URL. Standalone native builds, app-store publication, formal accessibility certification, additional market research and further device notification delivery checks are optional follow-up work. They are not submission gates in the supplied brief.

The owner reports offline use of the installed web app on both phones. Native QA alerts were reported separately in Expo Go. Web does not schedule native reminders. No signed native release is claimed.

## Reproduce locally

From `await-mobile/`, run `npm install`, `npm test`, `npm run lint` and `npx expo export --platform web`.

## Mandatory requirements review — 2026-12-17

| Requirement in the workshop brief | Assessment | Evidence |
| --- | --- | --- |
| Public GitHub repo with commit history and AGENTS.md | Met | [Public source](https://github.com/priyanshusaini980/await-follow-up-tracker), [history](https://github.com/priyanshusaini980/await-follow-up-tracker/commits/main/), [AGENTS.md](../AGENTS.md) |
| Codex evidence pack of stages and models used | Met with attribution limits | [Eight-stage evidence pack](evidence-pack.md), [model and effort record](model-and-effort-discipline.md), [capability map](codex-capability-fit.md). Thread-level model and effort are recorded; unavailable historical per-turn and image-model identifiers are disclosed. |
| Live URL or runnable release | Met | [Live web app](https://priyanshusaini980.github.io/await-follow-up-tracker/) returned HTTP 200, as did its manifest and service worker. [Pages build and deployment](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49996632133) succeeded. |

The brief describes a solo project completed within one month of the workshop. The recorded workshop date is Dec 8, 2026 and the calendar-month anniversary is Jan 8, 2027. The exact submission cutoff time and time zone were not provided. The project record describes one owner using Codex; the owner should confirm the solo-development declaration when submitting.

## Judging evidence

| Criterion | Weight | Evidence and limits |
| --- | --- | --- |
| Lifecycle coverage and depth | 30 | [Eight-stage review](lifecycle-coverage.md) traces work, outcomes and decisions. Interviews are a convenience sample; native alerts are owner-reported. |
| Codex capability use and fit | 25 | [Capability map](codex-capability-fit.md) links Codex tasks to artifacts and results. |
| Model and reasoning-effort discipline | 20 | [Model record](model-and-effort-discipline.md) records available thread metadata and attribution limits. |
| Working result and engineering craft | 15 | [QA record](qa-record.md), [offline check](../await-mobile/scripts/offline-release-check.cjs), [documentation evidence](documentation-completion.md). Twenty Node tests, lint and offline restart passed. Formal audits and signed native builds remain open. |
| Problem worth solving and originality | 10 | [Problem fit](problem-fit.md) records interviews and a limited outside-network comparison. Similar products exist, and broad demand or uniqueness is unproven. |

**Readiness:** The three listed submission artifacts are available. The public repository, original evidence pack and live URL were submitted through the challenge form on 17 December. The organizer determines scores and any additional form requirements. Submitted via the challenge form on 17 December 2026 with the public repository, evidence pack and live URL.

The Dec 17 runtime dependency audit reported six moderate entries and no high or critical entries. Suggested fixes included major-version changes. This is a dependency scan, and a formal security review remains open.

## 2026-12-18 — post-submission improvements

The [improvement checklist](improvement-checklist.md) tracks the remaining study and native-device work. The public web release from [commit 5584f22](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/5584f22) passed [Pages run 50252068240](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/50252068240). A refreshed browser displayed the new Backup and restore controls. An already-open tab retained the previous interface until refresh. The subsequent [update notice test](../await-mobile/scripts/update-release-check.cjs) covers a voluntary reload after a service-worker update.

The [Android preview APK](native-build-record.md) finished on 18 December. Physical installation, notification delivery, off/on, recurrence and native file handling remain pending. iOS ad hoc signing needs an Apple team and registered device. See the [device run sheet](native-device-checklist.md). The live web release remains the runnable challenge submission.

Before the deadline, review the checklist, run the full CI and live checks, inspect the final evidence, then create the `v1.0-challenge` tag and release notes summarizing changes since 17 December. The tag is not yet created.

The EAS account lookup found no Apple team. The owner can use an existing team and register the device privately if available.

The [judge-first revision](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/edae0256edcc57b7bdac1fd738244672b4e982c1) passed [Pages run 50485444319](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/50485444319). A fresh browser verified the live first-run sample and challenge status. The [QA record](qa-record.md) records the scope.
