# Challenge criteria review — 2026-12-15

## Submission artifacts

- [Public repository](https://github.com/priyanshusaini980/await-follow-up-tracker) includes commit history and AGENTS.md.
- [Runnable web release](https://priyanshusaini980.github.io/await-follow-up-tracker/) is independent of Expo Go. Native store releases have not been produced.
- [Codex evidence pack](evidence-pack.md) maps the eight stages. Model attribution is limited to the available thread metadata and tool outputs.

## Judging criteria

| Criterion | Evidence | Remaining boundary |
| --- | --- | --- |
| Lifecycle coverage and depth, 30 | Understand interviews, dated plan, working build, tests, review, documentation, web ship and local reminder automation are recorded. Two additional review responses are below. | Research is a convenience sample. The planned four-of-five unaided create/find result is unproven. Physical standalone and OS notification lifecycle tests remain open. |
| Codex capability use and fit, 25 | [Capability map](codex-capability-fit.md) links repository work, testing, visual work and release to their outputs. | Human answers are participant reports. |
| Model and reasoning-effort discipline, 20 | [Model record](model-and-effort-discipline.md) documents the previously exposed thread selector and limits. | This session does not expose a per-turn model or effort setting. Image model IDs and historical selector changes are unavailable. |
| Working result and engineering craft, 15 | Web preview flow, contact log and persistence checked in an isolated browser. Sixteen automated tests include five mocked notification-controller cases. Lint, SDK dependency check and web/iOS/Android JavaScript exports passed. | Mocked scheduler tests do not verify OS delivery. No signed native build has been tested. |
| Problem worth solving and originality, 10 | [Problem-fit analysis](problem-fit.md) connects reported costs to the workflow and describes its differentiation and limits. | No market-size, adoption, or uniqueness claim has been validated. |

Weights are the challenge rubric, not awarded scores.

## Additional reviewer responses

**Reviewer V01 / usability T04** agreed to anonymous notes and reported completing the tasks in the live app. No exact confirmation or explicit assistance level was captured. On the plan, the reviewer reported no concerns and described it as satisfactory. No specific risk or improvement was supplied. This is a participant report, not an observed session.

**Reviewer V02 / usability T05** consented to anonymous notes. They initially could not open the live interface, then replied “done” after receiving the direct link and “clear” when asked about assistance and confusion. The specific per-task assistance level and exact confirmation were not recorded. Treat task completion as a brief report and access friction as a finding. The reviewer considered the plan realistic because it prioritizes core features and defers integrations. They identified inconsistent web/mobile reminders as a risk. No specific improvement was supplied.

**Decision:** Keep the platform limitation visible in the form and settings, and avoid promising web notifications. Add a reminder verification matrix for native versus web. This is the project’s response to the risk, not a reviewer quotation.

## Measurement

T01 and T03 have confirmed unaided create/find reports. T02, T04 and T05 have unknown assistance levels. Two of five are confirmed unaided, below the target of four of five. The two reviewer responses add useful context but do not establish a formal accessibility audit or independent market validation.

## Automated reminder checks

| Scenario | Result |
| --- | --- |
| Reschedule replaces only matching notification | Pass with injected fake scheduler |
| Resolve, disable and delete cancel matching notification | Pass with fake scheduler |
| Permission denied or past date | Pass with fake scheduler |
| Rapid edits followed by cancel | Pass with fake scheduler |
| Cancellation failure prevents duplicate and retry recovers | Pass with fake scheduler |

Native OS queue inspection, delivery after restart and recurring alerts still need physical-device evidence. See [native checklist](native-device-checklist.md).
