# Ship — release readiness

**Updated:** 2026-12-11  
**Current state:** Source is pushed to the private repository [github.com/priyanshusaini980/await-follow-up-tracker](https://github.com/priyanshusaini980/await-follow-up-tracker). A GitHub Pages workflow is prepared at `.github/workflows/pages.yml`; static export was verified locally on 2026-12-11. The public host is not enabled and no release URL exists.

## Before public submission

- [ ] Confirm approval to make `priyanshusaini980/await-follow-up-tracker` public and publish the GitHub Pages site.
- [x] Configure this checkout's remote and push the source, root `AGENTS.md`, app instructions, and evidence pack to the private repository.
- [x] Scan for common secret/private-key patterns; no matches found. Keep research notes anonymous.
- [ ] Build and run the iOS and Android app on devices/development builds; record outcomes.
- [ ] Complete native local-reminder and permission checks.
- [ ] Enable Pages after approval, run the release workflow, and open the hosted URL from a clean browser.
- [ ] Add the reachable release URL to both READMEs and verify it from outside the dev server.
- [ ] Complete real Understand interviews and participant Test sessions; update findings and decisions.
- [ ] Complete final evidence/model record and ensure each stage's dated artifacts are linked.

## Local web build

From `await-mobile/`:

```sh
npm install
npx expo export --platform web
npx serve dist
```

The static output is generated in `await-mobile/dist/`. The export was smoke-checked locally at the root route and `/more`; this is a runnable local artifact, not a public release URL. Do not mark Ship complete until public visibility is approved, the Pages release is reachable, and the final URL is recorded in both READMEs.
