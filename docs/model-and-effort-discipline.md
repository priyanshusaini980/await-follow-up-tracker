# Model and reasoning-effort discipline

**Updated:** 2026-12-13  
**Challenge criterion:** Model and Reasoning-Effort Discipline (20 points)

This record states what the available Codex evidence supports. It does not treat a thread setting as proof of every historical turn's setting, infer hidden image-model identifiers, or claim a judging score.

## Local work-log evidence — 2026-12-17

The [work evidence ledger](codex-work-evidence-ledger.md) uses locally recorded turn contexts and distinct model-call usage records for selected Await work turns. These records provide historical model and effort settings for the selected turns. The earlier thread selector record below remains evidence of what the desktop API exposed at the time. Private exchanges and participant replies are excluded. Model identifiers for image-generation backends remain unverified.

## Confirmed project-thread setting

| Date checked | Model shown by Codex | Reasoning effort shown | Evidence scope | Task fit |
| --- | --- | --- | --- | --- |
| 2026-12-13 | `gpt-6-luna` | `high` | Active project-thread metadata; not per-turn history | Used for this repository and evidence audit, which reconciles product state, dated logs, and challenge claims. The setting is reported as observed; the record does not claim it was independently selected for every earlier task. |

Codex `read_thread` and recent-thread metadata expose the active thread's current model and reasoning-effort fields. They do not provide historical per-turn selector changes. Earlier evidence entries that say only “GPT-6” or “exact model not exposed” cannot be retroactively upgraded from the current thread setting.

## Other model-backed tools

Codex image generation was used for bundled artwork, and Canva was used for the app icon. The connected image-generation tools did not return underlying model identifiers in their results. Those identifiers remain **not exposed**; no model name is inferred from the product or provider name.

## Evidence limitations and current status

- The current Codex thread selector is documented with its source and scope.
- Historical settings are available for selected work turns in the local logs. Turns outside those records remain unattributed.
- Image-generation model identifiers are unavailable from the tool outputs.
- The in-app rubric says **“Evidence complete”** because all available model/effort evidence and its limits are now documented. The local ledger supplies settings for selected work turns. This status describes the evidence record, without claiming complete historical attribution or a score.

## Logging practice for future work

For each substantial Codex work session, add a dated row to the evidence pack with:

1. The task and lifecycle stage.
2. The model and reasoning effort as displayed, plus whether the values are thread-level or turn-level.
3. Why the effort level fit the task, without claiming that it guarantees correctness.
4. Other tools or model-backed services used and the identifiers they actually expose.
5. The artifact changed, decision made, and checks performed.
6. Unknown or unavailable values written as **not exposed**, with no retrospective guess.


## Effort discipline — 2026-12-18

Use low effort for small copy edits, formatting, straightforward documentation and simple checks. Use high effort for architecture, data preservation, debugging, accessibility investigations and release decisions where mistakes carry larger consequences. Batch related checks and read targeted sections of large records to limit repeated context use.

The historical snapshot in the [work ledger](codex-work-evidence-ledger.md) records 134 selected work turns, 3,092 model calls and approximately 441M tokens, with 113 high-effort and 21 low-effort turns. The high-effort skew is real. The record does not establish a task-by-task rationale for those historical settings.

The current project thread reports `gpt-6-luna` and `high` in thread metadata. The session used that available setting for data safety, platform debugging and release checks, with related commands batched. No per-call token total, cost or changed effort selector was exposed for this session. Low effort above is a practice recommendation for future sessions, not a claim that it was selected here.

## 2026-12-19 — judge-facing update

The active thread metadata again reported `gpt-6-luna` with `high` effort. Architecture and storage safety, first-run behavior, browser debugging and release verification warranted the available setting. Copy and documentation changes were batched. A lower setting would suit those smaller tasks in a separate session. Per-call usage and cost were unavailable. [Work record](evidence-pack.md#2026-12-19--judge-first-repository-and-live-experience)
