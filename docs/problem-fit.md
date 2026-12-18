# Await — problem and originality evidence

**Review date:** 2026-12-15

## Problem

A person waiting on another party needs to remember the next check-in and preserve what was promised. The owner’s refund account and five adult short-form interviews describe this problem across repairs, applications, payments and meeting replies. See [Understand synthesis](understand-synthesis.md) for individual anonymous accounts and methods.

| Evidence | Observed or reported cost | Product implication |
| --- | --- | --- |
| R01, repair | Five days against a 48-hour promise, three support contacts and disrupted plans | Keep the next check-in and contact history together. |
| R02 and R04, payments | Each reported about 1–2 hours of follow-up work and financial planning disruption | Record revised commitments and show the next date. |
| R03, application | Review took about three weeks against a 7–10 working-day estimate | Preserve the changing status and next action. |
| R05, meeting | Three to four days for a response expected within one day, with 30–45 minutes of checking | Track response deadlines alongside other waits. |

These are participant-reported experiences. All five interviewees came through the owner’s network. The sample is exploratory and cannot establish market size, adoption or willingness to pay.

## Product distinction

A calendar can hold a reminder; a notes app can hold correspondence; a task list can hold a next action. The hypothesis is that combining a waiting item, a revisable check-in, dated contact notes and a resolution history reduces the effort of reconstructing context across those tools. Await implements that combination in one local workspace across categories. The new **Log contact** action records an update and the last-contact date while retaining earlier activity.

This is a focused workflow distinction. It does not establish that no competing product offers the same features. Await cannot read a provider’s status, guarantee a response, speed up a payment or synchronize accounts.

## Secondary research

Gilbert’s [four experiments on delayed intentions](https://pubmed.ncbi.nlm.nih.gov/25404057/) found that participants used external reminders more as memory demands or distraction increased. The study supports the reminder hypothesis, with a weak predictive effect for a naturalistic task. It does not test Await.

An [experimental study of time-based intentions](https://pubmed.ncbi.nlm.nih.gov/40238032/) also found performance benefits from reminder use under its study conditions. These laboratory findings do not establish market demand or show that Await outperforms calendars.

## Validation and next measurement

Five web sessions are in the [field pack](field-validation-pack.md). The subsequent reviewer reports and their limits are in [the current criteria review](criteria-review-2026-12-15.md). The plan’s target is four of five people creating and finding an item without help. Count only explicitly unaided results; unknown assistance does not count as success.

A first outside-network comparison is recorded below. Broader recruitment and repeated timed comparisons remain open.

## 2026-12-15 — Public market comparison

Codex reviewed public App Store listings as secondary research. This work adds market context and does not establish independent demand.

| Public source | What the listing describes | Implication for Await |
| --- | --- | --- |
| [Pending – Follow Up Tracker](https://apps.apple.com/gb/app/pending-follow-up-tracker/id6757406271) | Waiting items, chase dates, notes, reminders and an archive. A public reviewer asked about deleting archived tasks. | The core concept has close competition. Await includes deletion and should keep that action discoverable. |
| [Waiting On: Follow-Up Tracker](https://apps.apple.com/ve/app/waiting-on-follow-up-tracker/id6785578193) | Cross-category cases, due dates, reminders, timelines, drafting and private iCloud sync. | Cross-category tracking and history already exist elsewhere. Await’s current focus is a straightforward local-first workflow on web and mobile; it does not offer iCloud sync or AI drafting. |

Listings are developer descriptions, and the single review mentioned above is anecdotal. No competing app was installed or benchmarked. The comparison does not establish a unique feature, market size, or willingness to pay.

## 2026-12-15 — Outside-network comparison

One consenting participant reported using WhatsApp and phone notes as their usual method. They estimated 3–5 minutes for that workflow. On the live Await web app, they entered a fictional washing-machine repair with Dec 14 last contact and Dec 17 next check-in. They reported finding both dates in 7 seconds without help and preferred Await for keeping follow-up information and reminders together.

The usual-method time was an estimate, not a timed trial. The 7 seconds were participant-reported for finding both dates. No independent observation, error count or repeated trial was recorded. One comparison cannot establish a general time saving or market demand.

## 2026-12-18 — workflow comparison

| Approach | What it tracks | Tradeoff for the Await use case |
| --- | --- | --- |
| Task managers | [Todoist](https://www.todoist.com/features) supports tasks, dates and recurring work. | A person can model a wait as a task. The user still chooses how to capture the other party’s promise and contact history. |
| Reminder apps | [Microsoft To Do](https://support.microsoft.com/en-us/todo/add-due-dates-and-reminders-in-microsoft-to-do) supports due dates, reminders and repeats. | Reminders help with timing. The follow-up context and message can be maintained in task notes or elsewhere. |
| CRM | [HubSpot tasks](https://knowledge.hubspot.com/tasks/create-tasks) can be associated with CRM records. | CRM is suited to managing customer relationships. Await aims at a personal, cross-category waiting list without a CRM setup. |
| Email follow-up | [FollowUpThen](https://www.followupthen.com/) offers email-based reminders. | Email reminders fit correspondence. Repair, payment and application waits can also involve calls and portals. |

These descriptions come from the vendors’ public documentation. We did not benchmark the products or establish that they lack these features. The hypothesis is that a single waiting record, next date, contact history and editable message draft make a useful small workflow. Close follow-up competitors already exist, as recorded above.

### Decisions and evidence

- Check-in dates and history respond to the [reported repair and payment experiences](understand-synthesis.md).
- The [outside-network comparison](#2026-12-15--outside-network-comparison) supports exploring a centralized workflow. It was one reported comparison with an estimated baseline.
- The local composer and JSON backup are product hypotheses from the new brief. No participant has yet validated their usefulness. The [study kit](outside-network-study.md) prepares further research.
