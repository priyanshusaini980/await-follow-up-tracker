// Preserve the native account store used by earlier installations.
import 'expo-sqlite/localStorage/install';

export default {
  async getItem(key) { return globalThis.localStorage.getItem(key); },
  async setItem(key, value) { globalThis.localStorage.setItem(key, value); },
  async removeItem(key) { globalThis.localStorage.removeItem(key); },
};
