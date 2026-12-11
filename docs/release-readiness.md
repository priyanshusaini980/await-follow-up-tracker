# Ship — release readiness

**Updated:** 2026-12-11  
**Current state:** Static web export generated at `await-mobile/dist/` and verified from a clean local server on 2026-12-11. No public GitHub remote or hosting destination is configured.

## Before public submission

- [ ] Provide the public GitHub repository URL; configure it as this checkout's remote.
- [ ] Review the repository for secrets and private participant information; keep research notes anonymous.
- [ ] Commit the source, root `AGENTS.md`, app instructions, and complete evidence pack.
- [ ] Build and run the iOS and Android app on devices/development builds; record outcomes.
- [ ] Complete native local-reminder and permission checks.
- [ ] Publish the hosted web release or another externally reachable runnable release and open it from a clean browser.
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

The static output is generated in `await-mobile/dist/`. The export was smoke-checked locally at the root route and `/more`; this is a runnable local artifact, not a public release URL. Do not mark Ship complete until the public repository and external runnable release are reachable.
