# iOS standalone verification

## 21 December 2026

The [unsigned iOS Simulator QA build](https://expo.dev/accounts/1saini1/projects/await-mobile/builds/3fc0e90e-e4b4-4a77-b455-09ef565b142c) finished at 16:15 UTC from [commit aba3fba](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/aba3fba). The profile embeds the JavaScript bundle and does not use a development client. It produces a simulator application and cannot be installed on an iPhone or submitted to TestFlight.

The downloaded archive contained one app with bundle identifier `com.await.pending`, version `1.1.0` and build `1`. Its `Info.plist` identifies `iPhoneSimulator`, and its Mach-O executable contains arm64 and x86_64 slices. `main.jsbundle` was present. The archive SHA-256 was `eea72ce9e19ba8baf52712b7b1a57b94d33a74aa7257596924b8668fdf5ed961`. The temporary download was removed after inspection. The EAS link may require sign-in and its artifact may expire.

Local checks passed for the iOS JavaScript export, Expo iOS prebuild, TypeScript check and all 31 Node tests. Prebuild generated an Xcode project and reported that `expo-system-ui` is needed to apply the configured native background color. The visual result on iOS remains unverified.

The workstation has Xcode Command Line Tools only. Expo Simulators reported unavailable, so the compiled app was not launched. The linked Expo account reported no Apple teams and no prior iOS device builds. No iPhone installation, notification delivery, offline relaunch or TestFlight processing was verified.

## Run the simulator when Xcode is available

Download the artifact from the build page, extract it, and locate the `.app` bundle. With a compatible iOS Simulator booted in full Xcode, run the following using the extracted app path.

```sh
xcrun simctl install booted /path/to/Await.app
xcrun simctl launch booted com.await.pending
```

Check the startup screen, local workspace, sample flow and record creation. Close and reopen with networking disabled and check that a synthetic record remains. Record the simulator model, OS version, build and actual results. Simulator results cannot establish physical notification delivery.

## Physical iPhone and TestFlight

An Apple Developer team can sign an ad hoc preview for a registered device or create a store build for TestFlight. Register the device and complete signing privately using the official [Expo internal distribution flow](https://docs.expo.dev/build/internal-distribution/). For TestFlight, follow the [Expo iOS submission guide](https://docs.expo.dev/submit/ios/) and verify Apple processing and tester access separately.

Once an installable build is available, use the [device run sheet](native-device-checklist.md) with synthetic data. Record actual permission, scheduling, rescheduling, cancellation, recurrence, offline relaunch and delivery results. Leave delivery pending until an alert is observed.

## 22 December 2026 — physical iPhone

The owner signed into Xcode with a Personal Team, connected an iPhone 15 Pro running iOS 27.2.1 and enabled Developer Mode. A local Release build of commit `da7c40b` installed successfully. Signature verification passed, the provisioning profile included the connected phone, and the embedded JavaScript bundle was present. The owner confirmed Await opened after iOS trust guidance. Version `1.1.0`, build `1`.

The embedded JavaScript SHA-256 was `b7999565341134fd639cfb67dc3e903cb60958869a137a0636ddc603229abb5b`. Xcode reported a script sandbox error on the first signed build. A build with script sandboxing disabled for that invocation succeeded.

The owner reported that notification permission was allowed and the new `QA iOS check` showed one pending reminder. Editing the date to Next week still showed one pending reminder. Turning Local reminders off and on showed zero and then one pending reminder. These counts came from Await's device reminder check and were reported by the owner.

Resolving that item showed zero pending reminders. Resolving a separate follow-up with a one day repeat created a waiting occurrence that showed one pending reminder. The owner reported both results.

The owner enabled Airplane Mode with Wi-Fi off, closed Await from the app switcher and reopened it from the Home Screen. They reported that Await opened offline and the saved QA entries remained in Trackers.

The owner reported scheduling `QA iOS delivery` for Tomorrow and placing Await in the background. The target was 9:00 AM local on 23 December. The owner reported delivery on 23 December, as recorded below.

The owner also reported receiving a `QA iOS delivery` alert from the standalone Await app and identified its scheduled time as 22 December at 9:00 AM local. The exact time it appeared was not separately recorded.

## 23 December 2026 — delivery report

The owner reported receiving the standalone iPhone alert scheduled for 23 December at 9:00 AM local. The exact arrival timestamp was not independently inspected.

The Personal Team build supports testing on the owner's phone. TestFlight still requires an enrolled Apple Developer Program team and an App Store Connect upload. No TestFlight submission was made.
