# Ship — release readiness

## 2026-12-15 — Installable web release

The [Pages workflow](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49481750441) completed successfully. The live HTML includes the install manifest and service worker registration; the manifest, worker, and all 34 precached static files returned HTTP 200. The worker caches app files only, not user records or external requests. Offline launch on a physical iPhone remains to be checked after adding the site to the Home Screen and opening it online. Expo Go still requires a running development server; a standalone iOS build requires Apple signing and device registration for internal distribution.

**Updated:** 2026-12-14
**Workshop date:** 2026-12-08; nominal one-month anniversary 2027-01-08 (exact organizer cutoff time/time zone not provided).
**Current state:** The public source repository is [github.com/priyanshusaini980/await-follow-up-tracker](https://github.com/priyanshusaini980/await-follow-up-tracker) and the deployed app is [await-follow-up-tracker on GitHub Pages](https://priyanshusaini980.github.io/await-follow-up-tracker/). The latest successful Pages workflow is [49313712410](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49313712410); it completed on 2026-12-14, and the published root returned HTTP 200. Later commits update evidence documents only. The reminder-date confirmation update was deployed in [workflow run 49282140433](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/49282140433). Earlier releases include the refreshed welcome in [48951196502](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/48951196502) and the launcher icon in [48993375241](https://github.com/priyanshusaini980/await-follow-up-tracker/actions/runs/48993375241).

## Remaining challenge evidence

- [x] Obtain user approval and make `priyanshusaini980/await-follow-up-tracker` public.
- [x] Push the source, root `AGENTS.md`, app instructions, and evidence pack to the public repository.
- [x] Scan tracked project files for common secret/private-key patterns; no matches found. There are no participant notes in the repository. Public commit author email uses GitHub's no-reply address.
- [x] Run the Expo Go app on iPhone and Android and record the basic outcomes. The owner reports both opened, saved generic items, and delivered their 9:00 AM alerts on 2026-12-13. On 2026-12-14, iPhone 15 Pro testing also confirmed save, reschedule, recurring resolution, and next-occurrence creation. Standalone builds and launcher-icon appearance were not produced; the challenge's runnable web release is live.
- [ ] Finish native reminder verification using [`native-device-checklist.md`](native-device-checklist.md). iPhone app-level reschedule/resolve/repeat and successful Dec 15/16 local-schedule confirmations, plus Android app-level reschedule/resolve and app-state persistence after relaunch, were observed or reported on 2026-12-14. OS queue inspection, cancellation confirmation, disabling reminders, actual delivery of the new Dec 15 iPhone alert, post-restart alert delivery, and repeat delivery remain unverified.
- [x] Enable Pages, run the release workflow, and open the hosted URL from a clean browser.
- [x] Add the reachable release URL to both READMEs and verify it from outside the dev server.
- [ ] Complete remaining Understand work and participant Test sessions; R01–R05 meet the numeric interview target through short-form chats but all came through the owner's existing network. Three usability sessions are logged: T01 was observed and unaided; T02 reported all four tasks with help level unknown; T03 reported all four live-web tasks unaided after a direct-link retry. Continue participant validation; only two participants have confirmed unaided create/find results, below the 4-of-5 success target. Seek outside-network research before claiming independent validation.
- [ ] Review the plan and core flow with at least two people and record changes.
- [x] Complete web keyboard navigation and source/DOM accessibility spot checks, plus owner-observed iPhone VoiceOver and Android TalkBack spot checks on 2026-12-14. Formal accessibility and user-feedback reviews remain open.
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

## 2026-12-15 criteria update

The public web release remains the runnable submission. Two reviewers supplied plan feedback and brief task reports. The four-of-five unaided target, independent market research, and native OS notification checks remain unverified. See [criteria review](criteria-review-2026-12-15.md) for current evidence and limits.
