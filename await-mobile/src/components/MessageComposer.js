import React, { useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Share, Text, TextInput, useWindowDimensions, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import messages from '../lib/follow-up-message';

const { TONES, createMessage, addCalendarDays, validDate } = messages;

export default function MessageComposer({ item, today, c, onClose, onLog, notify }) {
  const { width } = useWindowDimensions();
  const wide = Platform.OS === 'web' && width >= 760;
  const [tone, setTone] = useState('Polite');
  const [draft, setDraft] = useState(() => createMessage(item));
  const [nextDate, setNextDate] = useState(() => item.dueDate > today ? item.dueDate : addCalendarDays(today, 3));
  const [error, setError] = useState('');
  const [edited, setEdited] = useState(false);
  const [pendingTone, setPendingTone] = useState(null);
  const button = (label, onPress, selected = false) => <Pressable key={label} accessibilityRole="button"
    accessibilityState={{ selected }} onPress={onPress}
    style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 12, borderRadius: 12, borderWidth: 1,
      borderColor: selected ? c.accent : c.line, backgroundColor: selected ? c.accentSoft : c.card }}>
    <Text style={{ color: selected ? c.accent : c.ink, fontWeight: '700' }}>{label}</Text>
  </Pressable>;
  function applyTone(value) {
    if (edited) { setPendingTone(value); return; }
    setTone(value); setDraft(createMessage(item, value)); setPendingTone(null);
  }
  async function copy() {
    try {
      if (!draft.trim() || !await Clipboard.setStringAsync(draft, { android: { isSensitive: true } })) throw new Error();
      notify('Draft copied');
    } catch { setError('Could not copy. Select the message text to copy it manually.'); }
  }
  async function share() {
    try {
      if (Platform.OS === 'web') {
        if (!globalThis.navigator?.share) { setError('Sharing is unavailable in this browser. Use Copy draft.'); return; }
        await globalThis.navigator.share({ text: draft });
      } else {
        await Share.share({ message: draft });
      }
      notify('Share sheet closed. Log the message if you sent it.');
    } catch (e) {
      if (e?.name !== 'AbortError') setError('Could not open sharing. Try copying the draft.');
    }
  }
  function log() {
    if (!draft.trim() || !validDate(nextDate) || nextDate <= today) {
      setError('Enter a message and a valid next check-in after today (YYYY-MM-DD).'); return;
    }
    onLog({ draft, tone, sentDate: today, nextDate });
  }
  const field = { borderWidth: 1, borderColor: c.line, backgroundColor: c.subCard, color: c.ink, borderRadius: 12, padding: 12, fontSize: 15 };
  return <Modal visible transparent animationType="slide" onRequestClose={onClose}>
    <View style={{ flex: 1, backgroundColor: '#193D2C88', justifyContent: wide ? 'center' : 'flex-end', alignItems: 'center' }}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ width: '100%', maxWidth: 680, maxHeight: '94%', backgroundColor: c.card, borderRadius: wide ? 22 : 0, borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 18 }}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 12, paddingBottom: 12 }}>
          <Text accessibilityRole="header" style={{ color: c.ink, fontSize: 26, fontFamily: 'InstrumentSerif' }}>Follow-up composer</Text>
          <Text style={{ color: c.muted }}>Local templates use your record and contact notes. Review the text before sharing.</Text>
          <Text style={{ color: c.ink, fontWeight: '700' }}>Message tone</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {TONES.map(value => button(value, () => applyTone(value), tone === value))}
          </View>
          {pendingTone && <View style={{ gap: 8 }}>
            <Text style={{ color: c.muted }}>Changing tone will replace your edits.</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {button('Replace draft', () => { setTone(pendingTone); setDraft(createMessage(item, pendingTone)); setEdited(false); setPendingTone(null); })}
              {button('Keep edits', () => setPendingTone(null))}
            </View>
          </View>}
          <TextInput accessibilityLabel="Follow-up message draft" value={draft} onChangeText={value => { setDraft(value); setEdited(true); }}
            multiline textAlignVertical="top" style={[field, { minHeight: wide ? 220 : 170 }]} />
          <Text style={{ color: c.ink, fontWeight: '700' }}>Next check-in date</Text>
          <TextInput accessibilityLabel="Next check-in date, year month day" value={nextDate} onChangeText={setNextDate}
            placeholder="YYYY-MM-DD" placeholderTextColor={c.muted} autoCapitalize="none" style={field} />
          <Text style={{ color: c.muted }}>Copying or sharing does not mark the message sent. Log it after you send it.</Text>
          {!!error && <Text accessibilityRole="alert" style={{ color: c.red }}>{error}</Text>}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {button('Close', onClose)}
            {button('Copy draft', copy)}
            {button('Share draft', share)}
            {button('Log as sent', log, true)}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  </Modal>;
}
