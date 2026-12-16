export async function prepareAttachment(asset, name, kind) {
  return { name, uri: asset.uri, kind };
}

export function downloadAttachment() {
  return false;
}
