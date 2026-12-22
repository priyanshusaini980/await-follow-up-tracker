# Native build record

## 2026-12-21 — iOS Simulator QA build

The [unsigned iOS Simulator build](https://expo.dev/accounts/1saini1/projects/await-mobile/builds/3fc0e90e-e4b4-4a77-b455-09ef565b142c) finished from commit `aba3fba`. [Artifact inspection and verification limits](ios-standalone-verification.md) document the embedded bundle and checksum. It cannot install on an iPhone or be submitted to TestFlight.

**18 December 2026.** EAS was on the Free plan at the billing check, with 0 of 30 builds used. No paid plan or Apple membership was purchased.

| Platform / profile | Status | Evidence |
| --- | --- | --- |
| Android preview | Finished | [EAS build](https://expo.dev/accounts/1saini1/projects/await-mobile/builds/545fb337-2429-49c5-a023-390d655c129b), [commit 5584f22](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/5584f22). Internal distribution APK, version 1.1.0, build 1, runtime 1.1.0. Started 07:55 UTC and finished 08:19 UTC. |
| Android development | Finished | [EAS build](https://expo.dev/accounts/1saini1/projects/await-mobile/builds/5b2c7506-ef43-4552-9678-25aae09420b6), [commit 86c98d5](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/86c98d5). Internal distribution APK, version 1.1.0, build 1. Started 08:04 UTC and finished 08:25 UTC. The development client uses Metro. |
| iOS preview | Blocked by signing | The EAS device lookup reported no Apple teams for the signed-in account. An ad hoc preview needs an existing Apple Developer team and a registered device. No iOS build was started. |

EAS created a new managed Android keystore in the cloud during the first build and reused it for the development build. No private key was downloaded. The preview channel and development channel were created. EAS lists the preview artifact expiration as 1 January 2027. The dashboard may require the project owner's Expo login.

An APK is build evidence. It does not verify installation, offline launch, native file handling or notifications on a physical device. Use the [device run sheet](native-device-checklist.md) with fictional records and record actual results.

The preview APK was downloaded to the owner’s Downloads folder as `Await-Android-preview-1.1.0-5584f22.apk` for use after the EAS artifact expires. The archive passed a ZIP integrity check. Its SHA-256 is `581caeee1806776888c3d9d5dc8f13f3b1642fefe0e53eedde3f93ebc322d08c`. The 110 MB APK is kept outside the repository. Transfer it to Android using a trusted method if the dashboard link is unavailable. Installation and execution have not been verified.

## 2026-12-19 — updated Android preview

The [Android preview](https://expo.dev/accounts/1saini1/projects/await-mobile/builds/6d39becb-b2cc-4096-9dce-cf5716bc2bb1) finished at 12:26 UTC from [commit edae025](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/edae0256edcc57b7bdac1fd738244672b4e982c1). It is an internal distribution APK, version 1.1.0, build 1. EAS lists the download expiration as 2 January 2027.

The owner’s Downloads folder contains `Await-Android-preview-1.1.0-edae025.apk`. ZIP integrity was checked. Its SHA-256 is `5d19c4baef2a0ead7841f46f96e1d32c0a607d11150e86d58b73122bf5e1b13a`. The APK is outside the repository. Installation and notification delivery remain pending physical verification. The earlier development client can load current JavaScript through Metro because the native dependencies have not changed.

The linked EAS project returned no iOS builds or submissions on 19 December. A read-only App Store Connect status query could not run without an API key. An iOS production artifact may exist in another account or locally. Its store signing and bundle identifier need verification before a TestFlight upload. [Expo’s iOS submission guide](https://docs.expo.dev/submit/ios/) covers the process.

## 2026-12-21 — Android reminder recovery preview

The [replacement Android preview](https://expo.dev/accounts/1saini1/projects/await-mobile/builds/7d326fbf-f300-45fe-af0c-ca365c0f43b1) finished at 08:01 UTC from [commit 5dd71ba](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/5dd71ba). The internal preview uses the existing signing credentials.

The downloaded `Await-Android-preview-1.1.0-5dd71ba.apk` passed ZIP integrity checking. Its SHA-256 is `6b761ae59d36e387e2691c2c9c86b653c9659dd24561aae502c3a846c1942a0f`. The same checksum was verified on the connected Redmi Note 7 Pro. The app was updated in place with its local data preserved. The [physical run](native-device-checklist.md#2026-12-21--android-physical-preview) verified alarm recovery after a force stop and relaunch. The owner subsequently [reported delivery](native-device-checklist.md#22-december-2026--android-delivery-report) as scheduled.
