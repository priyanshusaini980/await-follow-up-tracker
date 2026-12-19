# Review — product and engineering review

> **Current evidence, 2026-12-17:** Two brief plan-review responses are recorded in [field validation](field-validation-pack.md). Five of five usability participants confirmed unaided create/find. Both phones reportedly received QA alerts in Expo Go on Dec 17. The original review below records earlier findings and open items. See [lifecycle coverage](lifecycle-coverage.md) for the current scope and remaining limits.


**Review date:** 2026-12-14
**Method:** Desk review of the app, challenge brief, product constraints, and isolated web smoke results; code-based accessibility label/contrast spot check on 2026-12-11; deployed-web keyboard navigation on 2026-12-12; owner-reported local reminder delivery on two Expo Go devices on 2026-12-13; responsive and accessibility-tree checks on 2026-12-13; iPhone/Android screen-reader spot checks and three consented anonymous usability sessions on 2026-12-14 (T01 observed, T02 and T03 participant-reported).
**Not covered:** Two-person plan review, full focus-order testing, formal accessibility audit, threat model, or standalone native-build review. The usability target is met at 5/5 on mixed observed and self-reported evidence. Open checks are not recorded defects.

## Findings and decisions

| Area | Finding | Decision / follow-up |
| --- | --- | --- |
| Problem fit | The owner refund account and five external short-form interviews describe effort and uncertainty around delayed promises. All five external participants are confirmed adults, but were recruited through the owner's existing network. This is a convenience sample, not independent market validation. | Keep the hypothesis provisional; recruit outside the owner's network and run participant usability sessions before adding integrations. |
| Local-first behavior | Native records use Expo SQLite key/value storage; web records use browser local storage. | Keep offline behavior. Tell users not to store highly sensitive data because this prototype does not encrypt records. |
| Sample data | Four generic examples appear when storage is empty and can be restored through Reset sample data. | Keep examples clearly illustrative; never cite them as research evidence. |
| Reminder precision | Reminders are local device notifications scheduled for 9 AM after permission; they are not remote push. The owner reports the 9:00 AM alerts arrived on both Expo Go devices on 2026-12-13. | Keep copy explicit; verify reschedule, cancellation, recurrence, restart/reboot behavior, and standalone native builds. |
| Recurrence edge case | Completing an overdue recurring item previously advanced from its overdue date and could create another overdue item. | Fixed on 2026-12-11: use today as the recurrence base when the prior date has passed; added four focused tests. |
| Integrations | AI drafts, voice capture, OCR, account sync, and messaging are not connected. | Keep each integration labeled as requiring setup; do not add credentials or imply it works. |
| First-run account expectation | The product has no authentication or cloud service, but users need a clear first step when opening the app. | Added Create account and Sign in preview entry points that explain the limitation; continue locally without collecting passwords or implying sync. Keep these as demo stubs until a real auth service is implemented. |
| Challenge evidence | The workshop date is anchored; public repository and hosted web release are live. Plan review, outside-network research, additional participant testing, and parts of native validation remain open. Codex thread metadata records `gpt-6-luna` / `high`; image-generation model IDs are not exposed. | Keep progress statuses qualified and the submission gate open. |
| Accessibility labels and keyboard | Keyboard reached the first-run actions, home Add button, title field, category/date controls, and Save action. A source audit later found several icon and information controls without explicit button roles or names. | Added button roles/names, including a 44 × 44 px attachment removal target; an automated source scan now finds no `Pressable` lacking a button role. The deployed close control is also labeled. Screen-reader testing, focus containment, and broader keyboard review remain open. |
| Contrast and targets | Palette estimates on the primary text/surface pairs range from 4.95:1 to 16.00:1. Shared actions and quick-date chips are at least 44 px high; navigation items are 53 px high. | Treat these as code-based estimates; verify rendered contrast, zoom, keyboard operation, and screen reader behavior manually. |
| Responsive layout | Browser viewport checks at 320×740, 768×900, and 1440×900 showed no horizontal overflow; content remained readable. | Spot check only. Test more devices, browser zoom, landscape, and assistive text scaling. |
| Accessibility names | Source audit confirms all `Pressable` and `Switch` controls in the three UI files have explicit accessible roles/names; form fields use explicit or injected labels. | Runtime assistive-technology behavior still requires VoiceOver and TalkBack sessions. |
| Reminder platform support | Web now labels local reminders as mobile-only and skips notification APIs. | Web browser alerts are unsupported by this implementation; iOS/Android lifecycle behavior is only partly owner-tested in Expo Go. |
| Reschedule confirmation | T01 expected a date-specific confirmation; T03 later suggested a full-sentence confirmation after reporting a live-web edit. | The current web toast names the updated check-in date; T03's proposed sentence was a suggestion, not a verbatim toast observation. Native success feedback confirms the 9:00 AM device reminder only when scheduling succeeds. |
| Screen readers | Owner-reported VoiceOver and TalkBack spot checks on 2026-12-14 found named navigation and form controls. | Continue broader focus-order checks; this is not a formal accessibility audit. |

## Release decision

**Decision:** Public source and static web release are deployed and verified; Stage 7 Ship is complete for the web release. Three anonymous usability sessions are recorded, two with reported unaided completion; the 4-of-5 success target and two-person plan review remain open. Native notification lifecycle and broader focus-order checks remain incomplete. This workstation has no iOS simulator or Android emulator setup. No critical data-loss issue surfaced in the isolated smoke run; that run is not a security or reliability guarantee.

## 2026-12-15 — Automated accessibility follow-up

Axe-core reported no violations on five tested web screens after accessible-name and contrast changes. Five of five participants confirmed unaided create/find through observation or self-report. Full accessibility compliance and native OS notification delivery remain unverified. See the [criteria review](criteria-review-2026-12-15.md).

## 2026-12-18 — interaction and accessibility review

- The native date picker renders nothing on web. The form now exposes a labelled browser date input and the [workflow smoke](../await-mobile/scripts/workflow-smoke.cjs) changes it.
- An empty title previously relied on a native alert. The form now shows an inline error on every platform.
- The date control’s accessible name initially differed from its visible text. The name now includes the date and “Change”. The [axe audit](../await-mobile/scripts/a11y-audit.cjs) passed after the fix.
- Reviewed the light and dark web screens, keyboard Settings activation, 200% CSS zoom at a 640px viewport, and the composer screenshot. Controls in the composer and form use at least 44px target height. Very narrow layouts below a 320px effective width can overflow.
- Retained legacy examples are labelled as samples. New workspaces start empty. Existing local accounts are explicitly labelled as local, and web-only controls no longer offer a calendar action that requires native access.
- Physical screen-reader navigation, device text scaling and native touch targets remain to be verified. Owner-reported earlier spot checks remain separate from the automated web results.

## 2026-12-19 — first-run interaction review

The welcome screen previously required six profile fields before a new visitor could explore the product. The [updated welcome screen](../await-mobile/src/components/WelcomeScreen.js) opens a local workspace without registration and retains sign-in for an existing local profile. A labelled sample on the empty dashboard guides the visitor through history, drafting and resolution.

The [web audit](../await-mobile/scripts/a11y-audit.cjs) checked accessible names and contrast in light and dark views, keyboard activation, and 200% CSS zoom at 640px. The welcome actions use at least 46px height and the sample actions at least 44px. The [workflow test](../await-mobile/scripts/workflow-smoke.cjs) exercised the complete sample path. Web accessibility-tree and axe checks provide limited evidence. Physical screen-reader and touch testing on the new native build remain pending.
