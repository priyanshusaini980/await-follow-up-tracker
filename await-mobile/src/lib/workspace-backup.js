const { validDate } = require('./follow-up-message');

const FORMAT = 'await-workspace';
const VERSION = 1;
const MAX_BACKUP_BYTES = 25 * 1024 * 1024;
const unsafeKeys = new Set(['__proto__', 'prototype', 'constructor']);

function checkJson(value, depth = 0) {
  if (depth > 30) throw new Error('Backup is nested too deeply.');
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return;
  if (typeof value === 'number' && Number.isFinite(value)) return;
  if (Array.isArray(value)) { value.forEach(entry => checkJson(entry, depth + 1)); return; }
  if (typeof value === 'object') {
    Object.entries(value).forEach(([key, entry]) => {
      if (unsafeKeys.has(key)) throw new Error('Backup contains an unsafe field.');
      checkJson(entry, depth + 1);
    });
    return;
  }
  throw new Error('Backup contains an unsupported value.');
}

function validateRecord(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record) ||
      typeof record.id !== 'string' || !record.id || typeof record.title !== 'string' || !record.title.trim() ||
      typeof record.category !== 'string' || !validDate(record.dueDate) ||
      !['waiting', 'follow-up', 'done'].includes(record.status)) throw new Error('Backup contains an invalid follow-up.');
  for (const key of ['contact', 'notes', 'lastContact']) {
    if (record[key] != null && typeof record[key] !== 'string') throw new Error('Backup contains an invalid follow-up field.');
  }
  // Older records allowed free-text last contact values. Preserve them on backup.
  if (record.events != null && (!Array.isArray(record.events) || record.events.some(e =>
    !e || typeof e.id !== 'string' || typeof e.label !== 'string' || !Number.isFinite(e.at) ||
    (e.note != null && typeof e.note !== 'string')))) throw new Error('Backup contains invalid activity history.');
  if (record.attachments != null && (!Array.isArray(record.attachments) || record.attachments.some(a =>
    !a || typeof a.name !== 'string' || !['document', 'image'].includes(a.kind) ||
    typeof a.dataUrl !== 'string' || !/^data:[\w.+/-]+;base64,[A-Za-z0-9+/]*={0,2}$/.test(a.dataUrl)))) {
    throw new Error('Backup contains an invalid or non-portable attachment.');
  }
}

function validateBackup(value) {
  checkJson(value);
  if (!value || value.format !== FORMAT || value.version !== VERSION ||
      !Array.isArray(value.records) || !Array.isArray(value.categories) ||
      value.categories.some(c => typeof c !== 'string' || !c.trim())) throw new Error('This is not a supported Await backup.');
  value.records.forEach(validateRecord);
  if (new Set(value.records.map(r => r.id)).size !== value.records.length) throw new Error('Backup contains duplicate record IDs.');
  return value;
}

function createBackup(records, categories, now = new Date()) {
  const backup = { format: FORMAT, version: VERSION, exportedAt: now.toISOString(), records, categories };
  return validateBackup(backup);
}

function parseBackup(text) {
  if (typeof text !== 'string' || text.length > MAX_BACKUP_BYTES) throw new Error('Backup exceeds the 25 MB limit.');
  let value;
  try { value = JSON.parse(text); } catch { throw new Error('This file is not valid JSON.'); }
  return validateBackup(value);
}

function stable(value) {
  if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
  if (value && typeof value === 'object') return '{' + Object.keys(value).sort().map(k => JSON.stringify(k) + ':' + stable(value[k])).join(',') + '}';
  return JSON.stringify(value);
}

function fingerprint(record) {
  const { id, ...rest } = record;
  return stable(rest);
}

// Merge only. Conflicting IDs become new records, so an existing edit is never overwritten.
function mergeBackup(records, categories, backup, makeId) {
  validateBackup(backup);
  const merged = records.slice();
  const ids = new Set(records.map(r => r.id));
  const fingerprints = new Set(records.map(fingerprint));
  let added = 0, skipped = 0, conflicts = 0;
  for (const record of backup.records) {
    const signature = fingerprint(record);
    if (fingerprints.has(signature)) { skipped++; continue; }
    let id = record.id;
    if (ids.has(id)) {
      let tries = 0;
      do {
        id = makeId();
        if (++tries > 100) throw new Error('Could not allocate a new record ID.');
      } while (!id || ids.has(id));
      conflicts++;
    }
    merged.push({ ...record, id });
    ids.add(id); fingerprints.add(signature); added++;
  }
  const mergedCategories = categories.slice();
  const names = new Set(categories.map(c => c.toLowerCase()));
  for (const category of backup.categories) {
    const name = category.trim();
    if (!names.has(name.toLowerCase())) { names.add(name.toLowerCase()); mergedCategories.push(name); }
  }
  return { records: merged, categories: mergedCategories, added, skipped, conflicts };
}

module.exports = { FORMAT, VERSION, MAX_BACKUP_BYTES, createBackup, parseBackup, validateBackup, mergeBackup };
