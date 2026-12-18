import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

const mimeByExtension = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', pdf: 'application/pdf', txt: 'text/plain' };
const extensionByMime = { 'image/jpeg': 'jpg', 'image/png': 'png', 'application/pdf': 'pdf', 'text/plain': 'txt' };
const extension = name => (name.split('.').pop() || '').toLowerCase();
const unique = () => Date.now() + '-' + Math.random().toString(36).slice(2, 10);

async function persistBase64(base64, mime) {
  const file = new File(Paths.document, 'await-attachment-' + unique() + '.' + (extensionByMime[mime] || 'bin'));
  file.create();
  await file.write(base64, { encoding: 'base64' });
  return file.uri;
}

export async function portableRecords(records) {
  return Promise.all(records.map(async record => ({
    ...record,
    attachments: await Promise.all((record.attachments || []).map(async attachment => {
      if (attachment.dataUrl) return attachment;
      if (!attachment.uri) throw new Error('An attachment is no longer available.');
      const file = new File(attachment.uri);
      if (!file.exists || file.size > 18 * 1024 * 1024) throw new Error('An attachment is missing or too large to export.');
      const base64 = await file.base64();
      const mime = mimeByExtension[extension(attachment.name)] || 'application/octet-stream';
      const { uri: _uri, ...rest } = attachment;
      return { ...rest, dataUrl: 'data:' + mime + ';base64,' + base64 };
    })),
  })));
}

export async function saveBackup(text, name) {
  if (!await Sharing.isAvailableAsync()) throw new Error('File sharing is unavailable on this device.');
  const file = new File(Paths.cache, name);
  file.create({ overwrite: true });
  await file.write(text);
  await Sharing.shareAsync(file.uri, { mimeType: 'application/json', dialogTitle: 'Save your Await backup' });
}

export async function readBackupFile(asset) {
  if (asset.size > 25 * 1024 * 1024) throw new Error('Backup exceeds the 25 MB limit.');
  return new File(asset.uri).text();
}

export async function materializeRecords(records) {
  return Promise.all(records.map(async record => ({
    ...record,
    attachments: await Promise.all((record.attachments || []).map(async attachment => {
      const match = /^data:([\w.+/-]+);base64,([A-Za-z0-9+/]*={0,2})$/.exec(attachment.dataUrl || '');
      if (!match) throw new Error('Invalid attachment.');
      const uri = await persistBase64(match[2], match[1]);
      const { dataUrl: _dataUrl, ...rest } = attachment;
      return { ...rest, uri };
    })),
  })));
}
