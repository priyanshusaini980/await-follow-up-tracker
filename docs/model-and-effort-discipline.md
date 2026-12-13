# Model and reasoning-effort discipline

**Updated:** 2026-12-13  
**Challenge criterion:** Model and Reasoning-Effort Discipline (20 points)

This record states what the available Codex evidence supports. It does not treat a thread setting as proof of every historical turn's setting, infer hidden image-model identifiers, or claim a judging score.

## Confirmed project-thread setting

| Date checked | Model shown by Codex | Reasoning effort shown | Evidence scope | Task fit |
| --- | --- | --- | --- | --- |
| 2026-12-13 | `gpt-6-luna` | `high` | Active project-thread metadata; not per-turn history | Used for this repository and evidence audit, which reconciles product state, dated logs, and challenge claims. The setting is reported as observed; the record does not claim it was independently selected for every earlier task. |

Codex `read_thread` and recent-thread metadata expose the active thread's current model and reasoning-effort fields. They do not provide historical per-turn selector changes. Earlier evidence entries that say only “GPT-6” or “exact model not exposed” cannot be retroactively upgraded from the current thread setting.

## Other model-backed tools

Codex image generation was used for bundled artwork, and Canva was used for the app icon. The connected image-generation tools did not return underlying model identifiers in their results. Those identifiers remain **not exposed**; no model name is inferred from the product or provider name.

## Evidence limitations and current status

- The current Codex thread selector is documented with its source and scope.
- Historic per-turn Codex model/effort settings are unavailable, so older work cannot be fully attributed at turn level.
- Image-generation model identifiers are unavailable from the tool outputs.
- The in-app rubric says **“Evidence complete”** because all available model/effort evidence and its limits are now documented. Historic per-turn settings remain unavailable; this status describes the evidence record, not complete historical attribution or a score claim.

## Logging practice for future work

For each substantial Codex work session, add a dated row to the evidence pack with:

1. The task and lifecycle stage.
2. The model and reasoning effort as displayed, plus whether the values are thread-level or turn-level.
3. Why the effort level fit the task, without claiming that it guarantees correctness.
4. Other tools or model-backed services used and the identifiers they actually expose.
5. The artifact changed, decision made, and checks performed.
6. Unknown or unavailable values written as **not exposed**, with no retrospective guess.

