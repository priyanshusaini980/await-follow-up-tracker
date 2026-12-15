# Await local account behavior

## Registration and login

The welcome screen offers **Create account** and **Sign in**. Registration collects name, phone number, email address, username, date of birth in `MM/DD/YYYY` format, and a password. The account is created on the current device and the user is signed in immediately. Later sign-ins use the saved username and password.

Profile fields (including the username) are encrypted with AES-GCM before they are written to local storage. On iOS and Android, the AES key is held in the OS secure store; on web, a non-extractable Web Crypto key is kept in IndexedDB separately from the encrypted profile. The password is stored as a bcrypt hash, not as plain text. No profile or password is sent to an authentication provider. Email is collected as profile information only; no email verification or OTP is sent.

## Scope and limitations

- One local account is supported per browser/device installation.
- The account and Await follow-up list do not sync across devices.
- Clearing browser/app data can remove the local account. There is no password reset or account recovery flow.
- The encrypted profile can only be opened with its local key. Clearing the secure key or browser IndexedDB makes it unreadable; keep a separate account recovery plan because Await does not provide one.
- The browser key is kept in browser IndexedDB, not a hardware-backed device keystore. Web encryption protects profile data at rest in local storage, but does not protect data while the app is open or from malicious scripts running in the same browser origin.
- Email OTP delivery setup and verification were terminated at the owner's request on December 14, 2026. This remains out of the current submission scope.

These limits are shown here so the local account flow is not mistaken for a hosted identity or recovery service.
