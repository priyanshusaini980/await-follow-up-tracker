import 'expo-sqlite/localStorage/install';
import * as Crypto from 'expo-crypto';
import bcrypt from 'bcryptjs';

const ACCOUNT_KEY = 'await.local-account.v1';

// bcryptjs uses Web Crypto when available and this Expo Crypto source on native.
bcrypt.setRandomFallback(byteCount => Crypto.getRandomBytes(byteCount));

function readAccount() {
  const serialized = globalThis.localStorage.getItem(ACCOUNT_KEY);
  return serialized ? JSON.parse(serialized) : null;
}

export async function createAwaitAccount({ profile, username, password }) {
  const usernameNormalized = username.trim().toLowerCase();
  if (!/^[a-z0-9._]{3,24}$/.test(usernameNormalized)) {
    throw new Error('Choose a username with 3–24 letters, numbers, dots, or underscores.');
  }
  if (readAccount()) {
    throw new Error('An account already exists on this device. Log in with that username.');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const account = {
    username: username.trim(),
    usernameNormalized,
    profile: {
      name: profile.name.trim(),
      phone: profile.phone.trim(),
      email: profile.email.trim().toLowerCase(),
      dateOfBirth: profile.dateOfBirth.trim(),
    },
    passwordHash,
    createdAt: new Date().toISOString(),
  };
  globalThis.localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
  return { user: { username: account.username, ...account.profile }, localOnly: true };
}

export async function signInAwaitAccount({ username, password }) {
  const account = readAccount();
  const usernameNormalized = username.trim().toLowerCase();
  if (!account || account.usernameNormalized !== usernameNormalized || !(await bcrypt.compare(password, account.passwordHash))) {
    throw new Error('That username and password do not match an account on this device.');
  }
  return { user: { username: account.username, ...account.profile }, localOnly: true };
}
