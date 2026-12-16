// Picker URLs can expire when the browser closes. Store the file contents
// with the follow-up so the installed app can download them offline.
export async function prepareAttachment(asset, name, kind) {
  let blob = asset.file;
  if (!(blob instanceof Blob)) {
    if (!/^(blob:|data:)/.test(asset.uri || '')) throw new Error('This file is not available locally.');
    const response = await fetch(asset.uri);
    if (!response.ok) throw new Error('Could not read the selected file.');
    blob = await response.blob();
  }
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error('Could not read the selected file.'));
    reader.readAsDataURL(blob);
  });
  return { name, kind, dataUrl };
}

export function downloadAttachment(file) {
  if (!file.dataUrl?.startsWith('data:')) return false;
  const link = document.createElement('a');
  link.href = file.dataUrl;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  return true;
}
