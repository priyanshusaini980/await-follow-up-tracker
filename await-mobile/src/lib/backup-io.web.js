export async function portableRecords(records) {
  for (const record of records) {
    for (const attachment of record.attachments || []) {
      if (!attachment.dataUrl) throw new Error('An attachment is no longer available. Remove or replace it before exporting.');
    }
  }
  return records;
}

export async function saveBackup(text, name) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

export async function readBackupFile(asset) {
  if (asset.size > 25 * 1024 * 1024) throw new Error('Backup exceeds the 25 MB limit.');
  if (asset.file) return asset.file.text();
  if (!/^(blob:|data:)/.test(asset.uri || '')) throw new Error('Could not read this file locally.');
  const response = await fetch(asset.uri);
  if (!response.ok) throw new Error('Could not read this file locally.');
  return response.text();
}

export async function materializeRecords(records) { return records; }
