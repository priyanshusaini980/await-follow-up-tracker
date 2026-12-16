import React, { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

let installPrompt = null;
const subscribers = new Set();
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    subscribers.forEach(notify => notify());
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    subscribers.forEach(notify => notify());
  });
}

function isStandalone() {
  return typeof window !== 'undefined' &&
    (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true);
}

export default function InstallApp({ c }) {
  const [expanded, setExpanded] = useState(false);
  const [standalone, setStandalone] = useState(isStandalone);
  const [offline, setOffline] = useState(() => typeof navigator !== 'undefined' && 'serviceWorker' in navigator ? 'preparing' : 'unavailable');
  const [, refresh] = useState(0);

  useEffect(() => {
    const notify = () => { setStandalone(isStandalone()); refresh(value => value + 1); };
    subscribers.add(notify);
    let active = true;
    if ('serviceWorker' in navigator) navigator.serviceWorker.ready.then(() => { if (active) setOffline('ready'); })
      .catch(() => { if (active) setOffline('unavailable'); });
    return () => { active = false; subscribers.delete(notify); };
  }, []);

  async function install() {
    if (!installPrompt) { setExpanded(value => !value); return; }
    const prompt = installPrompt;
    installPrompt = null;
    try { await prompt.prompt(); await prompt.userChoice; }
    catch { setExpanded(true); }
    refresh(value => value + 1);
  }

  return <View style={{ marginTop: 8, gap: 5, alignItems: 'flex-start' }}>
    {!standalone && <Pressable accessibilityRole="button" accessibilityLabel="Add to home screen" onPress={install}
      style={{ minHeight: 44, justifyContent: 'center' }}>
      <Text style={{ color: c.ink, fontWeight: '700', fontSize: 14 }}>Add to home screen ›</Text>
    </Pressable>}
    {expanded && !standalone && <Text style={{ color: c.muted, fontSize: 14, lineHeight: 21 }}>
      iPhone or iPad: open in Safari, tap Share, then Add to Home Screen. Android: open the browser menu and choose Install app or Add to Home screen.
    </Text>}
    <Text accessibilityLiveRegion="polite" style={{ color: c.muted, fontSize: 12 }}>
      {offline === 'ready' ? 'Offline app files are ready on this device.' : offline === 'unavailable' ? 'Offline access is unavailable in this browser.' : 'Preparing offline app files…'}
    </Text>
  </View>;
}
