# Await
**Never lose track of what’s pending.** Await is a mobile follow-up tracker for anything a person is waiting on: a refund, application, repair, payment, document, or reply.

The iOS and Android Expo app is in [`await-mobile/`](await-mobile/). It starts as a local-first prototype so the core problem can be explored without requiring accounts or external service credentials.

## Run the app

```sh
cd await-mobile
npm install
npx expo start
```

Use Expo Go to explore the screens that Expo Go supports, or create a development build for native integrations such as the device calendar. Expo’s official [project setup guide](https://docs.expo.dev/get-started/create-a-project/) documents the current Expo workflow.

## Working features

- Universal follow-up dashboard with custom categories, search, status, progress, and due-date filters
- On-device persistence through Expo SQLite on iOS/Android and browser local storage on web
- Scheduled local reminders, agenda view, recurring follow-ups, and timeline history
- Editable follow-up drafts, escalation suggestions, document and screenshot attachments
- Insights, light and dark appearance, sample data reset, and a local admin preview
- A first-run welcome with local sign-up and login. Registration collects name, phone, email, username, date of birth (`MM/DD/YYYY`), and password, then signs the user in on this device
- A challenge progress view with the judging rubric, submission checklist, and honest lifecycle status
- Responsive web layout with a locally bundled generated product illustration

## Build challenge coverage

The app includes a progress view under **More** that maps to the brief's eight lifecycle stages and 100-point judging rubric: Understand, Plan, Build, Test, Review, Document, Ship, and Automate. The Plan is dated; the core build and reminder automation are implemented; web smoke checks and a desk review are recorded. Native reminder lifecycle checks remain partial. Five adult short-form interviews meet the 3–5 numeric target; all came through the project owner's existing network, so they are exploratory convenience-sample evidence, not independent market validation. Three anonymous usability sessions are logged: T01 was observed and unaided; T02 reported all tasks with help level unknown; T03 reported all tasks unaided on the live web app. Two sessions have confirmed unaided create/find outcomes, below the 4-of-5 success target. Owner-reported iPhone VoiceOver and Android TalkBack spot checks are recorded; they are not a formal accessibility audit. Two-person plan review, outside-network research, the 4-of-5 usability result, and native reminder lifecycle checks remain open. Codex thread metadata records `gpt-6-luna` with `high` reasoning effort; image-generation model IDs are unavailable. See the [submission summary](docs/submission-summary.md), [Codex capability-fit record](docs/codex-capability-fit.md), dated [evidence pack](docs/evidence-pack.md), and [release readiness](docs/release-readiness.md).

The workshop date supplied for the challenge is **December 8, 2026**. The one-month anniversary is **January 8, 2027**; the organizer's exact cutoff time is not stated in the brief.

Run the recurrence rule tests and lint with `npm test` and `npm run lint` from `await-mobile/`. To prepare a static web build, run `npx expo export --platform web`; this creates a local `dist/` bundle and does not publish it.

The hero artwork currently shown in the app was generated with Codex image generation and bundled in `await-mobile/assets/await-hero-v2.png` so the app does not depend on a remote image host. An earlier Canva-generated concept is also preserved in `await-mobile/assets/await-hero.png`; [open that Canva image](https://www.canva.com/M/MAHdTyMxcSQ?utm_source=OC-AaBlKrqBJJNF&utm_campaign=agent_connector_create_image_asset_opened).

The Await launcher icon uses the selected 3D tracking-card mark. Its 1254 × 1254 master and Expo iOS, Android, and web icon assets are in `await-mobile/assets/`; the icon-only version was adapted with Codex image generation from the Canva concept.

## Integration boundary

AI generation, screenshot OCR, encrypted cloud sync, shared family/team trackers, Gmail, Outlook, WhatsApp, voice transcription, widgets, password reset, account recovery, account deletion, phone verification, and multilingual UI need further service work. Accounts are local to one device/browser profile and do not sync. Profile fields are encrypted at rest; follow-up records are still stored unencrypted on-device. The current draft generator is a local template. Calendar access and local notifications require device permissions; Expo Calendar needs a development build. See [local account behavior](docs/account-auth-setup.md).

## Live release

For a stable phone shortcut, open the [hosted Await app](https://priyanshusaini980.github.io/await-follow-up-tracker/) in Safari and choose **Share → Add to Home Screen**. On Android, use the browser’s **Install app** or **Add to Home screen** option. Open it online once to download the app files; the installed web version can then open offline after caching completes. It uses browser storage, which is separate from Expo Go and may differ between Safari and the installed shortcut. Web does not schedule native device reminders.

Expo Go requires a running development server or tunnel. For a native app that opens independently, use the configured EAS preview build and install it on a registered device. See [native releases and offline reopening](docs/native-release.md) for signing, costs, update channels and verification status.

**Try Await:** [https://priyanshusaini980.github.io/await-follow-up-tracker/](https://priyanshusaini980.github.io/await-follow-up-tracker/)

**Source:** [github.com/priyanshusaini980/await-follow-up-tracker](https://github.com/priyanshusaini980/await-follow-up-tracker)

For the planned standalone iOS App Store release, see the [release checklist and listing draft](docs/app-store-release.md). A public App Store listing is pending Apple Developer enrollment and review.
The public Pages release was deployed and opened successfully in a clean browser on 2026-12-11. The refined welcome experience was deployed on 2026-12-12; workflow [48951196502](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/48951196502) passed, and the live bundle contains the account-entry and local-continuation copy. The launcher icon update deployed on 2026-12-12 in workflow [48993375241](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/48993375241); the live root returned HTTP 200. New commits to `main` rebuild and deploy it through GitHub Actions.

This remains an in-progress challenge entry. Real participant research and native-device checks remain open. Sample records are demonstration data, not user research.

See the current [Codex evidence pack](docs/evidence-pack.md) for recorded decisions and the remaining challenge work.
