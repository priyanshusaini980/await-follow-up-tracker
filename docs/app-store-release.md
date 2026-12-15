# Await iOS App Store release

Status on December 15, 2026: production build and App Store submission have not been created. The linked EAS project has no iOS builds or submissions. The owner confirmed they are not enrolled in the Apple Developer Program.

## Account setup

Enroll at https://developer.apple.com/programs/enroll/ . Apple lists the standard membership at US$99 per year or the local equivalent. Apple handles enrollment, identity verification and agreement acceptance. EAS usage may also have plan limits or charges. No paid service has been purchased for this release.

Once membership is active, sign in to App Store Connect at https://appstoreconnect.apple.com/ and create an app record for the configured bundle ID `com.await.pending`. Check name availability and use Await if available. Keep passwords, MFA codes and private keys out of chat and source control.

The owner must complete first-time Apple signing and App Store Connect credential setup privately through the official EAS credential flow. Verify the team and app identifier before building.

## Release configuration

From `await-mobile/`, use the existing `production` EAS profile for an App Store distribution build. After signing is configured:

```sh
npx --yes eas-cli@latest build --platform ios --profile production
```

Verify the finished build's project, bundle ID, version, source revision and store distribution. Submit that specific build:

```sh
npx --yes eas-cli@latest submit --platform ios --profile production --id BUILD_ID
```

An upload goes to App Store Connect. Complete the listing, privacy questionnaire, age rating, export compliance, review contact and screenshots from a real iOS build. Test the signed build on a device. Submit the version to App Review and choose the desired release option. Apple approval and release are required for a public App Store download.

## Listing draft

- Name: Await (subject to availability)
- Subtitle: Follow-up tracker
- Category suggestion: Productivity
- Description: Keep track of the things you’re waiting on. Add refunds, repairs, payments, applications and replies, set a check-in date, and review your follow-up history. Await can send local reminders when notification permission is enabled. Your account and follow-ups stay on this device.
- Support URL: https://priyanshusaini980.github.io/await-follow-up-tracker/support.html
- Privacy policy URL: https://priyanshusaini980.github.io/await-follow-up-tracker/privacy.html

## Review notes

Create a local account using fictional details on first launch. No external login, OTP or server is required. In Settings, account and local data can be deleted after confirmation. Local notifications and calendar integration require device permissions. Follow-up records are stored locally without app-level encryption. Review the final binary and any third-party SDK behavior before completing Apple’s privacy disclosures.

Screenshots, App Store Connect listing, signing, device verification, Apple review and public availability remain unverified.
