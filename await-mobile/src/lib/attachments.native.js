import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

export async function prepareAttachment(asset, name, kind) {
  const extension = (name.split('.').pop() || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 8) || 'bin';
  const destination = new File(Paths.document, 'await-attachment-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10) + '.' + extension);
  await new File(asset.uri).copy(destination);
  return { name, uri: destination.uri, kind };
}

export async function downloadAttachment(file) {
  if (!file.uri || !await Sharing.isAvailableAsync()) throw new Error('This attachment cannot be opened on this device.');
  await Sharing.shareAsync(file.uri, { dialogTitle: file.name });
  return true;
}
