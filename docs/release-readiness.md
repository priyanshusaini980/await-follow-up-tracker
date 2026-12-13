# Ship — release readiness

**Updated:** 2026-12-13
**Workshop date:** 2026-12-08; nominal one-month anniversary 2027-01-08 (exact organizer cutoff time/time zone not provided).
**Current state:** The public source repository is [github.com/priyanshusaini980/await-follow-up-tracker](https://github.com/priyanshusaini980/await-follow-up-tracker) and the deployed app is [await-follow-up-tracker on GitHub Pages](https://priyanshusaini980.github.io/await-follow-up-tracker/). Original workflow [48823831154](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/48823831154) succeeded; the refreshed welcome release deployed in [48951196502](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/48951196502). The launcher icon update deployed in [48993375241](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/48993375241). The four-to-five interview status update deployed in [49089927865](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49089927865), and the live root returned HTTP 200 after that update.

## Remaining challenge evidence

- [x] Obtain user approval and make `priyanshusaini980/await-follow-up-tracker` public.
- [x] Push the source, root `AGENTS.md`, app instructions, and evidence pack to the public repository.
- [x] Scan tracked project files for common secret/private-key patterns; no matches found. There are no participant notes in the repository. Public commit author email uses GitHub's no-reply address.
- [ ] Build and run the native app on devices/development builds; record outcomes. The owner reports opening the Expo Go session on iPhone (iOS 27.2.1) and Android 17, allowing notifications, saving generic test items, and receiving both 9:00 AM alerts on 2026-12-13. A later iPhone Mirroring attempt could not activate the Save control; Expo local device automation had no connected target, and Expo Simulators is unavailable on the linked account plan. This does not verify a standalone native build or launcher icon appearance. This workstation lacks full Xcode/Android SDK tools.
- [ ] Complete remaining native reminder lifecycle checks (reschedule, cancel, recurrence, reliability) using [`native-device-checklist.md`](native-device-checklist.md); basic scheduled delivery is owner-confirmed on both phones.
- [x] Enable Pages, run the release workflow, and open the hosted URL from a clean browser.
- [x] Add the reachable release URL to both READMEs and verify it from outside the dev server.
- [ ] Complete remaining Understand work and participant Test sessions; R01–R05 are five confirmed eligible adults and meet the numeric interview target through short-form chats. All were recruited through the owner's existing network; seek outside-network participants before claiming independent validation. Participant Test sessions remain open.
- [ ] Review the plan and core flow with at least two people and record changes.
- [ ] Complete keyboard/accessibility spot checks and revisit Review after real user feedback.
- [x] Record Codex thread metadata: `gpt-6-luna`, reasoning effort `high`. Image-generation tool model IDs remain unavailable.
- [x] Maintain the dated evidence pack and link stage artifacts.
- [x] Align Expo SDK package versions, pass Expo Doctor 20/20, and add SDK version validation to the Pages workflow. The moderate npm audit findings are documented as Expo build-tooling advisories; see [`qa-record.md`](qa-record.md).

## Local web build

From `await-mobile/`:

```sh
npm install
npx expo export --platform web
npx serve dist
```

The static output is generated in `await-mobile/dist/`. It was smoke-checked locally at the root route and `/more`, then deployed to the public URL above and opened successfully in a clean browser. The public URL is recorded in both READMEs. Ship is complete for the web release; native builds and native-device checks are still open.
