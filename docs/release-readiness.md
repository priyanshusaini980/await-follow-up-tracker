# Ship — challenge submission readiness

## Required deliverables

- [x] [Public GitHub repository](https://github.com/priyanshusaini980/await-follow-up-tracker) with commit history and AGENTS.md.
- [x] [Codex Evidence Pack](evidence-pack.md) covering all eight lifecycle stages, available model and reasoning-effort records.
- [x] [Runnable live web release](https://priyanshusaini980.github.io/await-follow-up-tracker/) hosted independently of Expo Go.

## Judging evidence

- **Lifecycle coverage and depth** — [Eight-stage evidence review](lifecycle-coverage.md) links the questions, results and decisions for Understand through Automate. Remaining limits are recorded.
- **Codex capability use and fit** — See [capability map](codex-capability-fit.md).
- **Model and reasoning-effort discipline** — See [model record](model-and-effort-discipline.md) for available metadata and limits.
- **Working result and engineering craft** — Web smoke, offline restart, automated tests, lint and accessibility spot checks are recorded.
- **Problem worth solving and originality** — See [problem fit](problem-fit.md) for interview findings and an outside-network comparison.

## Release scope

The challenge allows a live URL or runnable release. The hosted web app supplies the live URL. Standalone native builds, app-store publication, formal accessibility certification, additional market research and further device notification delivery checks are optional follow-up work. They are not submission gates in the supplied brief.

The owner reports offline use of the installed web app on both phones. Native QA alerts were reported separately in Expo Go. Web does not schedule native reminders. No signed native release is claimed.

## Reproduce locally

From `await-mobile/`, run `npm install`, `npm test`, `npm run lint` and `npx expo export --platform web`.
