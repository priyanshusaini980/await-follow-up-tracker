# Challenge criteria review — 2026-12-15

## Submission artifacts

- [Public repository](https://github.com/priyanshusaini980/await-follow-up-tracker) includes commit history and AGENTS.md.
- [Runnable web release](https://priyanshusaini980.github.io/await-follow-up-tracker/) is independent of Expo Go. Native store releases have not been produced.
- [Codex evidence pack](evidence-pack.md) maps the eight stages. Model attribution is limited to the available thread metadata and tool outputs.

## Judging criteria

| Criterion | Evidence | Remaining boundary |
| --- | --- | --- |
| Lifecycle coverage and depth, 30 | [All eight stages](lifecycle-coverage.md) have linked evidence, decisions and outcomes. Two brief plan-review responses and the resulting platform clarification are recorded. | Five interviews are a convenience sample; one outside-network comparison is now recorded. Five of five create/find outcomes are confirmed unaided by observation or self-report. Expo Go delivery is owner-reported on both phones; standalone-build delivery and disable/re-enable remain open. |
| Codex capability use and fit, 25 | [Capability map](codex-capability-fit.md) links repository work, testing, visual work and release to their outputs. | Human answers are participant reports. |
| Model and reasoning-effort discipline, 20 | [Model record](model-and-effort-discipline.md) documents the previously exposed thread selector and limits. | This session does not expose a per-turn model or effort setting. Image model IDs and historical selector changes are unavailable. |
| Working result and engineering craft, 15 | Web preview flow, contact log and persistence checked in an isolated browser. An automated axe scan found no violations on five tested screens after label and contrast fixes. Sixteen automated tests include five mocked notification-controller cases. Lint, SDK dependency check and web/iOS/Android JavaScript exports passed. | Automated accessibility checks do not establish full WCAG compliance. Mocked scheduler tests do not verify OS delivery. No signed native build has been tested. |
| Problem worth solving and originality, 10 | [Problem-fit analysis](problem-fit.md) connects reported costs to the workflow and describes its differentiation and limits. | No market-size, adoption, or uniqueness claim has been validated. |

Weights are the challenge rubric, not awarded scores.

## Additional reviewer responses

**Reviewer V01 / usability T04** agreed to anonymous notes and reported completing the tasks in the live app. T04 later confirmed creating and finding the item without help. Exact confirmation wording was not captured. On the plan, the reviewer reported no concerns and described it as satisfactory. No specific risk or improvement was supplied. This is a participant report, not an observed session.

**Reviewer V02 / usability T05** consented to anonymous notes. They initially could not open the live interface, then replied “done” after receiving the direct link and “clear” when asked about assistance and confusion. T05 later confirmed unaided creation and date finding. Exact confirmation wording was not recorded. Treat task completion as a brief report and access friction as a finding. The reviewer considered the plan realistic because it prioritizes core features and defers integrations. They identified inconsistent web/mobile reminders as a risk. No specific improvement was supplied.

**Decision:** Keep the platform limitation visible in the form and settings, and avoid promising web notifications. Add a reminder verification matrix for native versus web. This is the project’s response to the risk, not a reviewer quotation.

## Measurement

T01 was observed creating and finding without help. T02, T03 and T04 confirmed unaided create/find in participant reports. T05 also confirmed unaided create/find in a follow-up self-report. Five of five meet the target on this mixed evidence. The convenience sample and one outside-network comparison do not establish broad market validation.

## Automated reminder checks

| Scenario | Result |
| --- | --- |
| Reschedule replaces only matching notification | Pass with injected fake scheduler |
| Resolve, disable and delete cancel matching notification | Pass with fake scheduler |
| Permission denied or past date | Pass with fake scheduler |
| Rapid edits followed by cancel | Pass with fake scheduler |
| Cancellation failure prevents duplicate and retry recovers | Pass with fake scheduler |

The owner reported seeing the Dec 15 iPhone QA alert. Native OS queue inspection, delivery after restart and recurring alerts still need physical-device evidence. See [native checklist](native-device-checklist.md).

## Offline release verification

The local static export reopened a saved fictional follow-up after closing and relaunching Chrome with networking disabled and the server stopped. The service worker cached 37 static files. This test does not cover a physical phone’s installed web app or a signed native build. See `npm run offline:check` in `await-mobile/`.

## Native queue and external comparison follow-up

The owner reported iPhone and Android queue counts of 1 after save, 1 after a delayed recheck following edit, and 0 after resolve. Both devices showed a Dec 17 waiting occurrence with one pending reminder after resolving a Dec 16 daily repeat. Permission was reported allowed. These are Expo Go reports. The diagnostic now waits for in-flight operations; the ordering is unit-tested. Both devices reportedly still showed one pending reminder after closing and reopening Expo Go. The owner subsequently reported QA alert delivery on both phones after reboot on Dec 16 and again on the morning of Dec 17. This is consistent with recurring delivery in Expo Go; exact alert identity and timestamps were not independently checked. Standalone builds remain unverified.

One consenting outside-network participant reported finding both dates in Await unaided in 7 seconds and preferred its centralized view. Their WhatsApp/notes baseline of 3–5 minutes was an estimate. See [problem fit](problem-fit.md) for limits.

## 2026-12-17 — Lifecycle evidence review

The [lifecycle coverage review](lifecycle-coverage.md) consolidates each stage’s question, outcome, decision and evidence. The in-app “Evidence complete” label applies to this documented scope. It does not award points or close the remaining research, formal audit and standalone-build checks.
