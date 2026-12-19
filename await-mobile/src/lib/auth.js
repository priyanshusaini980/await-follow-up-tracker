import AccountStorage from './account-storage';
import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import bcrypt from 'bcryptjs';

const ACCOUNT_KEY = 'await.local-account.v1';
const NATIVE_ENCRYPTION_KEY = 'await.profile-encryption-key.v1';
const WEB_KEY_DATABASE = 'await-private-keys';
const WEB_KEY_NAME = 'profile-encryption-key.v1';
let webKeyPromise;

// bcryptjs uses Web Crypto when available and this Expo Crypto source on native.
bcrypt.setRandomFallback(byteCount => Crypto.getRandomBytes(byteCount));

async function readAccount() {
  const serialized = await AccountStorage.getItem(ACCOUNT_KEY);
  const account = serialized ? JSON.parse(serialized) : null;
  if (!account || account.encryptedProfile || !account.profile || !account.passwordHash) return account;

  const legacyProfile = {
    ...account.profile,
    username: account.username,
    usernameNormalized: account.usernameNormalized || account.username?.trim().toLowerCase(),
  };
  const migrated = {
    encryptedProfile: await encryptProfile(legacyProfile),
    passwordHash: account.passwordHash,
    createdAt: account.createdAt || new Date().toISOString(),
  };
  await AccountStorage.setItem(ACCOUNT_KEY, JSON.stringify(migrated));
  return migrated;
}

async function getNativeEncryptionKey() {
  const options = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY };
  let encodedKey = await SecureStore.getItemAsync(NATIVE_ENCRYPTION_KEY, options);
  if (!encodedKey) {
    const generatedKey = await Crypto.AESEncryptionKey.generate(256);
    encodedKey = await generatedKey.encoded('base64');
    await SecureStore.setItemAsync(NATIVE_ENCRYPTION_KEY, encodedKey, options);
  }
  return Crypto.AESEncryptionKey.import(encodedKey, 'base64');
}

function openWebKeyDatabase() {
  return new Promise((resolve, reject) => {
    const request = globalThis.indexedDB.open(WEB_KEY_DATABASE, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('keys');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open secure browser storage.'));
  });
}

async function getWebEncryptionKey() {
  if (!webKeyPromise) {
    webKeyPromise = (async () => {
      const database = await openWebKeyDatabase();
      const existing = await new Promise((resolve, reject) => {
        const request = database.transaction('keys', 'readonly').objectStore('keys').get(WEB_KEY_NAME);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error || new Error('Could not read the profile encryption key.'));
      });
      if (existing) return existing;

      const generated = await globalThis.crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
      await new Promise((resolve, reject) => {
        const transaction = database.transaction('keys', 'readwrite');
        transaction.objectStore('keys').put(generated, WEB_KEY_NAME);
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error || new Error('Could not save the profile encryption key.'));
        transaction.onabort = () => reject(transaction.error || new Error('Could not save the profile encryption key.'));
      });
      return generated;
    })().catch(error => {
      webKeyPromise = null;
      throw error;
    });
  }
  return webKeyPromise;
}

async function encryptProfile(profile) {
  if (Platform.OS === 'web') {
    if (!globalThis.crypto?.subtle || !globalThis.indexedDB) {
      throw new Error('This browser does not support encrypted local accounts. Open Await in a supported, secure browser.');
    }
    const key = await getWebEncryptionKey();
    const iv = await Crypto.getRandomBytesAsync(12);
    const plaintext = new TextEncoder().encode(JSON.stringify(profile));
    const ciphertext = await globalThis.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plaintext);
    return { version: 1, platform: 'web', iv: Array.from(iv), ciphertext: Array.from(new Uint8Array(ciphertext)) };
  }

  const key = await getNativeEncryptionKey();
  const sealed = await Crypto.aesEncryptAsync(JSON.stringify(profile), key);
  const combined = await sealed.combined('bytes');
  return { version: 1, platform: 'native', ciphertext: Array.from(combined) };
}

async function decryptProfile(encryptedProfile) {
  if (!encryptedProfile || encryptedProfile.version !== 1) {
    throw new Error('This local account uses an unsupported profile format.');
  }
  if (encryptedProfile.platform === 'web') {
    if (!globalThis.crypto?.subtle || !globalThis.indexedDB) {
      throw new Error('Encrypted account access is unavailable in this browser.');
    }
    const key = await getWebEncryptionKey();
    const plaintext = await globalThis.crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: new Uint8Array(encryptedProfile.iv) },
      key,
      new Uint8Array(encryptedProfile.ciphertext),
    );
    return JSON.parse(new TextDecoder().decode(plaintext));
  }

  const key = await getNativeEncryptionKey();
  const sealed = Crypto.AESSealedData.fromCombined(new Uint8Array(encryptedProfile.ciphertext));
  const plaintext = await Crypto.aesDecryptAsync(sealed, key);
  return JSON.parse(new TextDecoder().decode(plaintext));
}

// If an account was made by an earlier local-only build, encrypt it at startup.
const profileMigrationReady = readAccount().catch(() => null);

// Check the actual store so a failed read cannot bypass an existing profile.
export async function hasLocalAccount() {
  await profileMigrationReady;
  return Boolean(await readAccount());
}

export async function createAwaitAccount({ profile, username, password }) {
  await profileMigrationReady;
  const usernameNormalized = username.trim().toLowerCase();
  if (!/^[a-z0-9._]{3,24}$/.test(usernameNormalized)) {
    throw new Error('Choose a username with 3–24 letters, numbers, dots, or underscores.');
  }
  if (await readAccount()) {
    throw new Error('An account already exists on this device. Log in with that username.');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const safeProfile = {
    name: profile.name.trim(),
    phone: profile.phone.trim(),
    email: profile.email.trim().toLowerCase(),
    dateOfBirth: profile.dateOfBirth.trim(),
    username: username.trim(),
    usernameNormalized,
  };
  const account = {
    encryptedProfile: await encryptProfile(safeProfile),
    passwordHash,
    createdAt: new Date().toISOString(),
  };
  await AccountStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
  return { user: safeProfile, localOnly: true };
}

export async function signInAwaitAccount({ username, password }) {
  await profileMigrationReady;
  const account = await readAccount();
  const usernameNormalized = username.trim().toLowerCase();
  if (!account || !(await bcrypt.compare(password, account.passwordHash))) {
    throw new Error('That username and password do not match an account on this device.');
  }
  let profile;
  try {
    profile = await decryptProfile(account.encryptedProfile);
  } catch {
    throw new Error('Could not unlock the encrypted profile on this device. It may have been cleared or become unavailable.');
  }
  if (profile.usernameNormalized !== usernameNormalized) {
    throw new Error('That username and password do not match an account on this device.');
  }
  return { user: profile, localOnly: true };
}

// The account and its encryption key exist only on this installation.
export async function deleteLocalAccount() {
  await AccountStorage.removeItem(ACCOUNT_KEY);
  if (Platform.OS === 'web') {
    webKeyPromise = null;
    if (!globalThis.indexedDB) return;
    const database = await openWebKeyDatabase();
    try {
      await new Promise((resolve, reject) => {
        const transaction = database.transaction('keys', 'readwrite');
        transaction.objectStore('keys').delete(WEB_KEY_NAME);
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error);
      });
    } finally {
      database.close();
    }
  } else {
    await SecureStore.deleteItemAsync(NATIVE_ENCRYPTION_KEY, {
      keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
  }
}
