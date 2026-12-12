# Await account authentication setup

The app now includes the customer-facing account flow and a Supabase Auth adapter. Auth remains unavailable until an owner configures the service below. In that state the app blocks account creation/sign-in and says no email was sent; it never fakes an OTP or saves a password locally.

## Connect the auth project

1. Create or select a Supabase project and enable email as an auth provider. Keep email confirmation enabled.
2. In the Supabase **Confirm sign up** email template, include `{{ .Token }}` so the email contains the 6-digit code. The app verifies the code using the signup OTP type.
3. Copy the project URL and publishable key into `await-mobile/.env` using `.env.example` as the template. Do not commit `.env` or a secret/service-role key.
4. For GitHub Pages, add repository Actions secrets named `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, then run the **Build and publish Await web** workflow.
5. Verify signup using an inbox you control, then verify password sign-in from a clean browser/device session before calling the feature live.

The signup profile fields (name, email, phone, state, city, and address) are submitted to Supabase Auth as user metadata. Supabase handles passwords; Await does not store them in its follow-up database. Follow-up records remain in local browser/device storage and do not sync between devices. Phone-number verification, password reset, account deletion, and cloud backup are not part of this flow yet.

## Current status

The profile, password, OTP, resend-code, and login screens are implemented. No Supabase project credentials are configured in this repository or current Pages deployment, so real email delivery and account creation cannot be verified or claimed yet.
