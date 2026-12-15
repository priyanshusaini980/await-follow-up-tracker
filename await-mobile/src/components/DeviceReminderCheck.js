import React, { useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import * as Notifications from 'expo-notifications';
import snapshot from '../lib/reminder-snapshot';

export default function DeviceReminderCheck({ itemId, c, waitForIdle }) {
  const [result, setResult] = useState('');
  const [busy, setBusy] = useState(false);
  if (Platform.OS === 'web') return null;

  async function check() {
    setBusy(true);
    try {
      await waitForIdle(itemId);
      const [permission, scheduled] = await Promise.all([
        Notifications.getPermissionsAsync(),
        Notifications.getAllScheduledNotificationsAsync(),
      ]);
      const count = snapshot.countItemReminders(scheduled, itemId);
      setResult(`Permission: ${permission.granted ? 'allowed' : 'not allowed'} · ${count} pending ${count === 1 ? 'reminder' : 'reminders'} for this follow-up.`);
    } catch {
      setResult('Could not read scheduled reminders on this device. Try again.');
    } finally {
      setBusy(false);
    }
  }

  return <View style={{ marginTop: 16, gap: 8 }}>
    <Pressable accessibilityRole="button" accessibilityState={{ disabled: busy }} disabled={busy} onPress={check}
      style={{ minHeight: 44, borderWidth: 1, borderColor: c.line, borderRadius: 10, paddingHorizontal: 12, justifyContent: 'center' }}>
      <Text style={{ color: c.ink, fontWeight: '700' }}>Check device reminder</Text>
    </Pressable>
    {!!result && <Text accessibilityLiveRegion="polite" style={{ color: c.muted, fontSize: 13, lineHeight: 19 }}>{result}</Text>}
  </View>;
}
