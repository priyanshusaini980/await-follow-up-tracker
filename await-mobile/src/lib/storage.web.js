// Keep the installed web app's data in IndexedDB. Migrate the earlier
// localStorage format only after the IndexedDB transaction commits.
const DATABASE = 'await-workspace';
const STORE = 'items';
let databasePromise;

function openDatabase() {
  if (!databasePromise) {
    databasePromise = new Promise((resolve, reject) => {
      if (!globalThis.indexedDB) {
        reject(new Error('IndexedDB is unavailable in this browser.'));
        return;
      }
      const request = globalThis.indexedDB.open(DATABASE, 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(STORE)) request.result.createObjectStore(STORE);
      };
      request.onerror = () => reject(request.error || new Error('Could not open local storage.'));
      request.onsuccess = () => {
        const database = request.result;
        database.onversionchange = () => { database.close(); databasePromise = null; };
        resolve(database);
      };
    }).catch(error => { databasePromise = null; throw error; });
  }
  return databasePromise;
}

function removeLegacy(key, expected) {
  try {
    if (expected === undefined || window.localStorage.getItem(key) === expected) window.localStorage.removeItem(key);
  } catch {
    // The committed IndexedDB value remains authoritative.
  }
}

async function accessItem(key, operation, value) {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE, 'readwrite');
    const store = transaction.objectStore(STORE);
    let result = null;
    let migrated;
    let failure;
    if (operation === 'get') {
      const request = store.get(key);
      request.onsuccess = () => {
        try {
          if (request.result !== undefined) {
            result = request.result;
          } else {
            migrated = window.localStorage.getItem(key);
            result = migrated;
            if (migrated !== null) store.put(migrated, key);
          }
        } catch (error) {
          failure = error;
          transaction.abort();
        }
      };
    } else {
      // A null value is a tombstone so old localStorage data cannot reappear.
      store.put(operation === 'remove' ? null : value, key);
    }
    transaction.oncomplete = () => {
      if (operation !== 'get') removeLegacy(key);
      else if (migrated != null) removeLegacy(key, migrated);
      resolve(result);
    };
    transaction.onerror = () => reject(failure || transaction.error || new Error('Could not access local storage.'));
    transaction.onabort = () => reject(failure || transaction.error || new Error('Could not access local storage.'));
  });
}

const Storage = {
  getItem: key => accessItem(key, 'get'),
  setItem: (key, value) => accessItem(key, 'set', value),
  removeItem: key => accessItem(key, 'remove'),
};

export default Storage;
