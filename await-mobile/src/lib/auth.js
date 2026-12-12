import 'react-native-url-polyfill/auto';
import 'expo-sqlite/localStorage/install';
import { createClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
const publishableKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

export const authConfigured = Boolean(url && publishableKey);
export const authClient = authConfigured ? createClient(url, publishableKey, {
  auth: {
    storage: localStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
}) : null;

export async function createAwaitAccount({ email, password, profile }) {
  if (!authClient) throw new Error('Email verification is not connected yet. No email was sent.');
  const { data, error } = await authClient.auth.signUp({
    email,
    password,
    options: { data: profile },
  });
  if (error) throw error;
  if (data.session) {
    await authClient.auth.signOut();
    throw new Error('Email confirmation is turned off for this auth project. Turn it on to require the verification code.');
  }
  return data;
}

export async function verifyAwaitAccount({ email, token }) {
  if (!authClient) throw new Error('Email verification is not connected yet. No email was sent.');
  const { data, error } = await authClient.auth.verifyOtp({ email, token, type: 'signup' });
  if (error) throw error;
  return data;
}

export async function resendAwaitSignupCode(email) {
  if (!authClient) throw new Error('Email verification is not connected yet.');
  const { error } = await authClient.auth.resend({ type: 'signup', email });
  if (error) throw error;
}

export async function signInAwaitAccount({ email, password }) {
  if (!authClient) throw new Error('Sign in is not connected yet. Configure the Await auth project first.');
  const { data, error } = await authClient.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}
