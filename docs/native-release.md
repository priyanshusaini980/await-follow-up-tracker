# Native releases and offline reopening

## How Await runs

Expo Go opens a development project from a running Metro server or tunnel. A tunnel can expire or disconnect, producing the reported 502. The Expo Go QR is a development convenience and cannot provide a permanent standalone installation.

The `preview` EAS profile produces an internally distributed native app with JavaScript and assets embedded in the binary. It uses the `preview` update channel. The `production` profile uses the `production` channel. EAS Update is configured at the project's HTTPS endpoint in `app.json`. The runtime policy is `appVersion`, currently 1.1.0. Increment the app version and make a new native build when changing native dependencies or configuration. Compatible JavaScript and bundled asset changes can be delivered over the air.

Installed release builds use the downloaded update or embedded bundle when the update service is unavailable. Update checks do not need a development server. A new update may download on one launch and run on the next cold launch. Await's records and account are local to the app installation. There is no required application backend, remote push service, or email OTP service. Local notifications depend on device permission and OS scheduling.

The web release also caches its static app shell after the first successful online load. It is available at [the hosted web app](https://priyanshusaini980.github.io/await-follow-up-tracker/). Its browser storage is separate from native storage. Expo Go, a standalone app and the browser may each have separate storage. Do not uninstall or clear app data if it contains records you need. Installing a standalone app does not automatically migrate Expo Go data.

## Build and update

From `await-mobile/`, sign in with the Expo account that owns the linked project. Register the iPhone with `npx --yes eas-cli@latest device:create`, then build:

```sh
npx --yes eas-cli@latest build --platform ios --profile preview
```

The build requires an Apple Developer team, signing credentials and an ad hoc provisioning profile containing the device UDID. Use the EAS interactive signing flow privately. Apple Developer Program membership generally costs US$99/year or the regional equivalent. EAS offers a free tier with build and update allowances; paid plans and additional usage can incur charges. Review [Expo pricing](https://expo.dev/pricing) and [Apple enrollment](https://developer.apple.com/help/account/membership/program-enrollment/) before starting a paid service. No paid plan is required by the project configuration itself.

Install the resulting build from its EAS installation link on the registered device. Open it once, create a fictional follow-up, close it completely, stop Metro, then reopen the installed Await icon with the network disabled. Verify the follow-up remains. Repeat with notifications permitted and verify any required calendar actions. A signed physical-device test is still required to confirm this end to end.

To publish a compatible preview update after a preview build exists:

```sh
npx --yes eas-cli@latest update --channel preview --environment preview --message "Describe the change"
```

Review the runtime, platform and channel before publishing. Updates cannot add native modules or change native configuration. EAS Updates with a runtime version do not load in Expo Go. See [Expo Update](https://docs.expo.dev/build/updates/) and [internal distribution](https://docs.expo.dev/build/internal-distribution/).

## Verification

On 2026-12-15, iOS and Android production JavaScript exports, unit tests, lint and Expo Doctor passed. A local iOS prebuild generated the native project with updates enabled, the expected HTTPS URL and a zero-millisecond launch wait. The EAS archive inspection passed. The EAS pre-build inspection reported a build failure without a detailed cause; the separate local Expo prebuild succeeded. The static web release was opened, its server stopped, and the welcome screen reopened from the browser cache. No signed native binary was available for a physical-device cold-reopen test. Local Xcode and iOS Simulator were unavailable. The EAS project had no builds at the time of inspection, and the device lookup reported no Apple teams found for the signed-in Expo account. Link an Apple Developer team and register the device before an ad hoc build.
