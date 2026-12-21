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
