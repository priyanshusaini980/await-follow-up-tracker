# Await account authentication setup

The app now includes the customer-facing account flow and a Supabase Auth adapter. Auth remains unavailable until an owner configures the service below. In that state the app blocks account creation/sign-in and says no email was sent; it never fakes an OTP or saves a password locally.

## Connect the auth project

1. Set up a transactional email provider (for example Resend) and verify a sender domain/address. The provider must supply SMTP host, port, username, and password.
2. Enable custom SMTP in Supabase using those values. Keep email confirmation enabled.
3. In the Supabase **Confirm sign up** email template, include `{{ .Token }}` so the email contains the 6-digit code. The app verifies the code using the signup OTP type.
4. Copy the project URL and publishable key into `await-mobile/.env` using `.env.example` as the template. Do not commit `.env` or a secret/service-role key.
5. For GitHub Pages, add repository Actions secrets named `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, then run the **Build and publish Await web** workflow.
6. Verify signup using an inbox you control, then verify password sign-in from a clean browser/device session before calling the feature live.

The signup profile fields (name, email, phone, state, city, and address) are submitted to Supabase Auth as user metadata. Supabase handles passwords; Await does not store them in its follow-up database. Follow-up records remain in local browser/device storage and do not sync between devices. Phone-number verification, password reset, account deletion, and cloud backup are not part of this flow yet.

## Current status

**Email OTP delivery setup and verification were terminated on December 14, 2026, at the user's request.** This check is closed and is not part of the current submission scope. No sender domain was selected or registered, and no email-delivery credentials were created. Account signup, email verification, and password login remain unavailable in the published release; the app must continue to state that no email was sent. Reopen this work only if the owner explicitly requests it.

The Await Supabase project exists, with the email provider enabled and **Confirm email** enabled. The Resend account has been verified, but it has no sending domain. Custom SMTP is off; the email template screen says custom SMTP is required to edit templates. Supabase's built-in sender is limited to project team addresses and two messages per hour, so it cannot deliver the requested customer verification flow. No Supabase project URL/publishable key is configured in this repository or current Pages deployment. The profile, password, OTP, resend-code, and login screens are implemented, but end-to-end email delivery and account creation were not completed and are outside the current submission scope.
