// Read the complete snapshot before enabling writes. A failed read must never
// replace a user's existing records with demo data.
async function loadSnapshot(storage, keys, defaults) {
  const [records, categories, preferences, entered] = await Promise.all(
    keys.map(key => storage.getItem(key))
  );
  const parse = (value, fallback, valid) => {
    if (value === null || value === undefined) return fallback;
    const parsed = JSON.parse(value);
    if (!valid(parsed)) throw new Error('Saved data has an unexpected format.');
    return parsed;
  };
  return {
    records: parse(records, defaults.records, Array.isArray),
    categories: parse(categories, defaults.categories, Array.isArray),
    preferences: parse(preferences, {}, value => value !== null && typeof value === 'object' && !Array.isArray(value)),
    entered: entered === 'true',
  };
}

module.exports = { loadSnapshot };
