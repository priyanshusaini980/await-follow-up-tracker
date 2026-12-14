# Await local account behavior

## Registration and login

The welcome screen offers **Create account** and **Sign in**. Registration collects name, phone number, email address, username, date of birth in `MM/DD/YY` format, and a password. The account is created on the current device and the user is signed in immediately. Later sign-ins use the saved username and password.

The account profile is stored in local browser/device storage. The password is stored as a bcrypt hash, not as plain text. No profile or password is sent to an authentication provider. Email is collected as profile information only; no email verification or OTP is sent.

## Scope and limitations

- One local account is supported per browser/device installation.
- The account and Await follow-up list do not sync across devices.
- Clearing browser/app data can remove the local account. There is no password reset or account recovery flow.
- The on-device profile is not encrypted by the prototype. Anyone with access to the same browser profile or device storage may be able to inspect profile data.
- Email OTP delivery setup and verification were terminated at the owner's request on December 14, 2026. This remains out of the current submission scope.

These limits are shown here so the local account flow is not mistaken for a hosted identity or recovery service.
