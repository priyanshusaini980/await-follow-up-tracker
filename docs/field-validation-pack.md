# Await — field validation pack

**Prepared:** 2026-12-11  
**Status:** Five short-form interviews and five public-web usability sessions are logged. R01–R05 are adults recruited through the owner’s network. T01 was observed; T02–T05 were participant-reported. Five of five confirmed unaided create/find after follow-up with T02, T04 and T05. Two plan reviews are recorded.

Use this pack to gather the remaining human evidence without treating sample records or internal review as user research. Keep notes anonymous. Do not put names, exact employers, account/reference numbers, private messages, or screenshots in this repository.

## Stage 2 — review the plan and core flow

Ask at least two people to independently review [`plan.md`](plan.md) and the core flow in the live app. Prefer one person who has recently tracked a real follow-up. A plan review does not replace the Understand interviews or Test sessions.

### 10-minute walkthrough

1. In your own words, what problem is Await trying to solve?
2. From the home page, show how you would add something you are waiting for and choose when to check again.
3. How would you find that item later and tell whether it is resolved?
4. Which step, label, or promise is unclear or unnecessary?
5. What would make you hesitate to store this information in Await?
6. What is the one change you would make before the next stage?

Do not teach the flow before observing it. Ask the reviewer to think aloud, then note where the plan or interface did not match their expectation.

### Plan review note

```text
Reviewer code: V01 (no name)
Date / broad context:
Recent follow-up experience? (yes/no; broad category only)
Problem they understood (paraphrase):
Flow steps they completed without help:
Confusion or missing step:
Privacy or trust concern:
Suggested change (paraphrase):
Decision: accept / defer / reject, and why:
Researcher interpretation (separate from observation):
```

Stage 2 evidence is ready when two dated reviews are recorded, the flow is captured in a simple diagram or walkthrough artifact, and any plan changes cite the feedback. Keep the stage marked Drafted until then.

## Stage 1 — conduct Understand interviews

Use [`understand-interview-guide.md`](understand-interview-guide.md). Invite 3–5 adults who recently waited on a refund, application, repair, payment, document, complaint response, or reply. Ask about one specific past event and their existing workaround before describing Await. Get consent to take anonymous notes; do not record audio/video. Record no identifying details.

After each interview, use the anonymous note template in the interview guide. Then add a synthesis covering repeated patterns, contradictions, impact, and what the evidence changes in the product hypothesis. Do not claim broad validation or saturation from a handful of conversations.

## Stage 4 — observe usability sessions

Invite 3–5 people from the intended situations. Use the public web release on a clean browser profile or a disposable local app profile. Reset sample data between sessions. Do not ask participants to enter real account numbers, private messages, or sensitive attachments.

### Opening

> I’m checking whether this follow-up flow is clear. I’m evaluating the design, not you. Please think aloud, and I won’t coach unless you get stuck. I’ll record anonymous observations only. You can skip any task or stop whenever you want. Is that okay?

### Tasks

1. Add a generic follow-up for something another person or organization owes you. Give it a short title, a category, and a check-in date a few days away. Use fictional details.
2. Return to the list and show how you would find that item next week. Tell me when you would follow up.
3. Change the next check-in date by one day. Explain what you expect to happen to any reminder.
4. Mark the item resolved. Explain how you know it is closed.

Do not say which button to press or where information is located. If the person is stuck, wait, note the failure, and move on without turning the session into training.

### Session note

```text
Participant code: P01 (no name)
Date / broad context:
Device and browser (no serial/account identifiers):
Task 1: success without help / with help / incomplete; observed friction:
Task 2: success without help / with help / incomplete; observed friction:
Task 3: success without help / with help / incomplete; observed friction:
Task 4: success without help / with help / incomplete; observed friction:
Unexpected behavior or quote paraphrase:
Participant suggestion (paraphrase):
Highest-impact issue:
Researcher interpretation (separate from observation):
Follow-up decision:
```

The plan's success target is that at least 4 of 5 participants create an item and find its next check-in without help. It is a target, not a result. Report the actual count, task failures, and changes made; do not round a result up to the target.

### 2026-12-14 — T01 usability session

- **Consent:** T01 agreed to anonymous notes. No identifying information was collected.
- **Environment:** Public GitHub Pages web release in the participant's own browser; exact device/browser not reported. Only a fictional refund follow-up was used.
- **Task 1 — Understand:** T01 described Await as a way to track pending payments, refunds, application approvals, service requests, and replies, including deadlines.
- **Task 2 — Create:** Completed without UI help; the fictional refund follow-up was due Dec 16, 2026.
- **Task 3 — Find:** Located the item and reported the Dec 16, 2026 check-in without UI help.
- **Task 4 — Edit and resolve:** Changed the date to Dec 17 and resolved the item; both actions were described as straightforward and completed without help.
- **Friction and suggestion:** T01 reported no confusing step, but expected the reminder to move to Dec 17 and the previous reminder to be cancelled. A confirmation showing the updated reminder date would make the behavior clearer. The update toast was changed to show the next check-in date; native builds also show a reminder-set confirmation when scheduling succeeds.
- **Result:** One participant completed all four tasks; this is an initial observation, not the planned 3–5 person sample or a 4-of-5 success result. Additional participants and plan reviews remain needed.

### 2026-12-14 — T02 public-web usability session (participant report)

- **Consent/environment:** T02 agreed to anonymous notes and reported using the public web app with fictional data. Exact browser/device and whether the session was directly observed were not recorded.
- **Tasks:** T02 confirmed all four tasks were completed: explain Await, create a follow-up, find its date, then change the date and resolve it. The session report gave Dec 14, 2026 as the original date and Dec 15, 2026 as the new check-in date. Assistance level and task-by-task friction were not captured.
- **Confirmation feedback:** T02 paraphrased the confirmation as saying the check-in changed to Dec 15 and the reminder was rescheduled. This was explicitly a paraphrase, not a verbatim UI quote. The current web release displays “Follow-up updated · next check-in [date]”; web reminders are not device notifications.
- **Result:** T02 reported completing the core tasks; the report does not capture help level. This remains participant-reported evidence, not direct observation.

### 2026-12-14 — T03 live-web usability session (participant report)

- **Consent/environment:** T03 agreed to anonymous notes. The participant first could not locate the live app; after receiving the direct public link, they confirmed completing the tasks in the live Await web interface using fictional data.
- **Tasks:** T03 reported creating a generic application follow-up due Dec 17, finding its check-in date, changing it to Dec 18, and resolving it. They said all four tasks were completed without assistance and reported no app error.
- **Confirmation feedback:** T03 did not provide a verbatim toast. They suggested wording: “Check-in date successfully updated to December 18, 2026.” The current web toast includes the new date (“Follow-up updated · next check-in Dec 18, 2026”); the requested wording is recorded as a suggestion, not as a product defect or observed message.
- **Result:** T03's live-session report raises the usability count to three; T01 and T03 reported unaided task completion. The target sample is 3–5, but the planned 4-of-5 unaided create/find result is not established. T02's help level is unknown; more task-by-task evidence is needed.

## Stage 8 — native reminder verification

Use the checklists in [`automation-record.md`](automation-record.md) and [`qa-record.md`](qa-record.md) on supported iOS and Android builds. Record device/OS version, app build type, permission choice, reminder delivery time, reschedule/cancel result, and recurrence result. Use synthetic follow-ups and dates. Do not mark device-local notifications as remote push. If a platform cannot be tested, record it as not run and why.

## Consolidation

After the sessions, update the Understand, Plan, Test, Review, and Automate entries in [`evidence-pack.md`](evidence-pack.md). Keep the raw evidence anonymous, cite each resulting product decision, and rerun the relevant checks after fixes. A session guide or blank note template is preparation, not completed participant evidence.

### 2026-12-15 — Additional review responses

Two anonymous reviewers provided plan feedback. V01 reported no concerns without specific risk or improvement details. V02 considered the scope realistic and identified inconsistent web/mobile reminders as a risk. V01 reported live task completion; V02 initially could not access the interface and later replied “done” and “clear.” Assistance levels and exact confirmation wording were not captured. See [criteria review](criteria-review-2026-12-15.md) for the evidence boundaries and updated count.

### 2026-12-15 — Assistance-level follow-up

T02 and T04 each explicitly confirmed creating the item and finding its date without help in their own live-web session. Combined with observed T01 and self-reported T03, this yields 4/5 unaided create/find. T05’s assistance level remains unknown. These are retrospective reports for T02–T04; exact confirmation wording was not verified for those follow-ups. All participants came through the owner’s network.

### 2026-12-15 — T05 assistance follow-up

T05 confirmed creating the follow-up and finding its date without help. The result is 5/5 unaided create/find, with one observed session and four participant reports.

### 2026-12-21 — Outside-network usability report

[N01](outside-network-study-results.md) reported creating a follow-up, setting a reminder and updating its status. The participant permitted anonymous public notes. Task time, platform and direct observation were not recorded. Keep this report separate from the earlier create/find measure.

[N02](outside-network-study-results.md) reported adding a follow-up, scheduling a reminder and updating its status without assistance. The volunteer permitted anonymous public notes. Task time, platform and actual notification delivery were not recorded.

[N03](outside-network-study-results.md) reported creating a follow-up, setting a reminder, updating its status and marking it completed. The volunteer permitted anonymous public notes. Direct observation, task time and actual notification delivery were not recorded.

[N04](outside-network-study-results.md) reported creating, editing and resolving a follow-up and scheduling a reminder without assistance. The volunteer suggested customizable reminder intervals. Task time and actual notification delivery were not recorded.

[N05](outside-network-study-results.md) reported adding a request, configuring a reminder, editing details and updating its status independently. The volunteer suggested categories. The app already has category controls in the form and Settings. Their discoverability needs review.

The owner confirmed N02–N05 were independent interviews. All five new usability reports are self-reported. N01, N02, N04 and N05 did not provide task timings. Keep these reports separate from the earlier observed and reported create/find measure.
