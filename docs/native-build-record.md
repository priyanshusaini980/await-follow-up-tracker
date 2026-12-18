# Native build record

**18 December 2026.** EAS was on the Free plan at the billing check, with 0 of 30 builds used. No paid plan or Apple membership was purchased.

| Platform / profile | Status | Evidence |
| --- | --- | --- |
| Android preview | Finished | [EAS build](https://expo.dev/accounts/1saini1/projects/await-mobile/builds/545fb337-2429-49c5-a023-390d655c129b), [commit 5584f22](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/5584f22). Internal distribution APK, version 1.1.0, build 1, runtime 1.1.0. Started 07:55 UTC and finished 08:19 UTC. |
| Android development | Finished | [EAS build](https://expo.dev/accounts/1saini1/projects/await-mobile/builds/5b2c7506-ef43-4552-9678-25aae09420b6), [commit 86c98d5](https://github.com/priyanshusaini980/await-follow-up-tracker/commit/86c98d5). Internal distribution APK, version 1.1.0, build 1. Started 08:04 UTC and finished 08:25 UTC. The development client uses Metro. |
| iOS preview | Blocked by signing | The EAS device lookup reported no Apple teams for the signed-in account. An ad hoc preview needs an existing Apple Developer team and a registered device. No iOS build was started. |

EAS created a new managed Android keystore in the cloud during the first build and reused it for the development build. No private key was downloaded. The preview channel and development channel were created. EAS lists the preview artifact expiration as 1 January 2027. The dashboard may require the project owner's Expo login.

An APK is build evidence. It does not verify installation, offline launch, native file handling or notifications on a physical device. Use the [device run sheet](native-device-checklist.md) with fictional records and record actual results.

The preview APK was downloaded to the owner’s Downloads folder as `Await-Android-preview-1.1.0-5584f22.apk` for use after the EAS artifact expires. The archive passed a ZIP integrity check. Its SHA-256 is `581caeee1806776888c3d9d5dc8f13f3b1642fefe0e53eedde3f93ebc322d08c`. The 110 MB APK is kept outside the repository. Transfer it to Android using a trusted method if the dashboard link is unavailable. Installation and execution have not been verified.
