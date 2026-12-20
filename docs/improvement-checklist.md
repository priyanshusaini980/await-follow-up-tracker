# Improvement checklist

**Updated 2026-12-18.** The challenge anniversary is 8 January 2027. The exact organizer cutoff is unknown. See the [release checklist](release-readiness.md) for submission requirements.

| Area | Status | Evidence / next action |
| --- | --- | --- |
| Outside-network interviews | Pending human evidence | [Study kit](outside-network-study.md) has recruitment, screening, interview and notes. Owner recruits 3–5 eligible adults outside their network. |
| Observed usability | Pending human evidence | [Study kit](outside-network-study.md) has the 15-minute tasks and observation table. Return anonymized notes and distinguish reports from observations. |
| Android preview and development | Both builds finished | [Build record](native-build-record.md). Both APKs finished. Install the preview for standalone device tests. The development client uses Metro. |
| Native notification lifecycle | Pending device checks | [Device run sheet](native-device-checklist.md) and [automation record](automation-record.md). iOS signing requires an Apple team and registered device. |
| Composer and backup | Done on web, native runtime pending | [Product details](product-improvement-2026-12-18.md), [QA](qa-record.md). Native JavaScript exports passed. Test file handling on the preview. |
| Automated tests and accessibility | Done for recorded web scope | [QA](qa-record.md), [review](review.md). Physical screen readers, scaling and touch checks remain pending. |
| Positioning and screenshots | Done | [Comparison](problem-fit.md), [screens](../README.md#screens) and [walkthrough](assets/await-walkthrough.gif). New product hypotheses await user research. |
| Model discipline and capability map | Done with attribution limits | [Model record](model-and-effort-discipline.md) and [capability map](codex-capability-fit.md). Current per-call tokens and cost are not exposed. |
| Judge-first evidence | Done | [Summary](submission-summary.md), [root evidence pack](../Await-Codex-Evidence-Pack.md) and [README](../README.md). Historical ledger retained. |
| Web release and CI | Verified for 86c98d5 | [Live app](https://priyanshusaini980.github.io/await-follow-up-tracker/). [Pages run 50253419100](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/50253419100) passed with the update notice. The latest live settings and worker were verified. |
| Final tagged release | Pending deadline review | Near 8 January, rerun checks and live verification, review human/device results, then tag `v1.0-challenge` with notes. No tag has been created. |

## 2026-12-19 — repository and live-app priorities

| Area | Status | Evidence and next action |
| --- | --- | --- |
| Judge front door | Local checks passed | [README](../README.md) opens with the rubric, lifecycle, model scope and limitations. Actual screenshots and walkthrough are linked. |
| First-run path | Local checks passed | [Workflow](../await-mobile/scripts/workflow-smoke.cjs) covers account-free entry, the labelled sample, history, draft and resolution. Existing account detection is covered with a synthetic profile. |
| Composer and backup | Local checks passed | [QA](qa-record.md) covers copy, log, export, merge and restart. |
| Accessibility | Web checks passed | [Review](review.md) records keyboard, labels, light and dark contrast, zoom and target sizes. Native physical checks remain pending. |
| Consistency | Updated | [Release record](release-readiness.md) and [judge summary](submission-summary.md) distinguish the locked original pack from subsequent repo and app improvements. |
| Independent research | Pending owner | Use the [study kit](outside-network-study.md) for 3–5 outside-network interviews and observed sessions. |
| Native proof | Updated Android preview built, device checks pending | [Build record](native-build-record.md) identifies the latest preview and earlier development client. Use the [device run sheet](native-device-checklist.md). iOS build verification needs the owner’s artifact and Apple access. |
| Final tag | Pending deadline window | Review the live app and CI near 8 January. Create the challenge tag and notes after final checks. |
