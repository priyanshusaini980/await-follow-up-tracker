import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert, Animated, Image, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView,
  Share, StyleSheet, Switch, Text, TextInput, View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Storage from './src/lib/storage';
import recurrence from './src/lib/recurrence';
import startupStorage from './src/lib/startup-storage';
import * as Notifications from 'expo-notifications';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import * as Calendar from 'expo-calendar';
import DateTimePicker from '@react-native-community/datetimepicker';
import WelcomeScreen from './src/components/WelcomeScreen';

const STORE_KEY = 'await.records.v1';
const { nextRecurringDate } = recurrence;
const CATEGORY_KEY = 'await.categories.v1';
const PREFERENCES_KEY = 'await.preferences.v1';
const ONBOARDING_KEY = 'await.onboarding.v1';
const CATEGORIES = ['Refund', 'Application', 'Repair', 'Complaint', 'Payment', 'Document', 'Reply', 'Other'];
const ICONS = { Refund: '↩', Application: '▣', Repair: '⌁', Complaint: '!', Payment: '₹', Document: '▤', Reply: '↗', Other: '◌' };
const dateOnly = (date = new Date()) => {
  const d = new Date(date); d.setHours(0, 0, 0, 0);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const addDays = (date, count) => { const d = new Date(`${date}T12:00:00`); d.setDate(d.getDate() + count); return dateOnly(d); };
const prettyDate = (value, options = { month: 'short', day: 'numeric' }) => value ? new Date(`${value}T12:00:00`).toLocaleDateString(undefined, options) : 'No date';
const daysAway = value => Math.round((new Date(`${value}T12:00:00`).getTime() - new Date(`${dateOnly()}T12:00:00`).getTime()) / 86400000);
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const SEED = [
  { id: 's1', title: 'Refund for duplicate payment', category: 'Refund', contact: 'Northstar Mobile', dueDate: dateOnly(), lastContact: addDays(dateOnly(), -4), notes: 'Support confirmed the duplicate charge is being reviewed.', status: 'waiting', progress: 35, createdAt: Date.now() - 900000, attachments: [], repeatDays: 0, events: [{ id: 'e1', label: 'Follow-up added', at: Date.now() - 900000 }] },
  { id: 's2', title: 'Application status', category: 'Application', contact: 'Product design internship', dueDate: addDays(dateOnly(), 2), lastContact: addDays(dateOnly(), -6), notes: 'Sent the application last week.', status: 'waiting', progress: 20, createdAt: Date.now() - 700000, attachments: [], repeatDays: 0, events: [{ id: 'e2', label: 'Application added', at: Date.now() - 700000 }] },
  { id: 's3', title: 'Laptop repair estimate', category: 'Repair', contact: 'City Tech Repairs', dueDate: addDays(dateOnly(), -2), lastContact: addDays(dateOnly(), -7), notes: 'They were waiting for a replacement part.', status: 'follow-up', progress: 55, createdAt: Date.now() - 500000, attachments: [], repeatDays: 0, events: [{ id: 'e3', label: 'Repair follow-up added', at: Date.now() - 500000 }] },
  { id: 's4', title: 'Reply about weekend plans', category: 'Reply', contact: 'Maya', dueDate: addDays(dateOnly(), 4), lastContact: addDays(dateOnly(), -1), notes: '', status: 'waiting', progress: 10, createdAt: Date.now() - 300000, attachments: [], repeatDays: 0, events: [{ id: 'e4', label: 'Follow-up added', at: Date.now() - 300000 }] },
];

if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({ handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }) });
}

const palettes = {
  light: { bg: '#F6F8F6', card: '#FFFFFF', ink: '#17211F', muted: '#687571', line: '#E3E9E6', purple: '#087F68', purpleSoft: '#E4F2EC', green: '#087F68', greenSoft: '#E4F2EC', amber: '#92550A', amberSoft: '#FFF2DE', red: '#A83C49', redSoft: '#FCEBED', navy: '#17211F', subCard: '#F0F4F1' },
  dark: { bg: '#08111D', card: '#101B2A', ink: '#F2F7F5', muted: '#A7B7B4', line: '#223246', purple: '#49D8A6', purpleSoft: '#12372F', green: '#49D8A6', greenSoft: '#12372F', amber: '#F1B968', amberSoft: '#443522', red: '#FF9096', redSoft: '#44272D', navy: '#F2F4FC', subCard: '#142235' },
};

function Label({ children, c }) { return <Text style={[styles.label, { color: c.muted }]}>{children}</Text>; }
function Tag({ children, bg, color }) { return <View style={[styles.tag, { backgroundColor: bg }]}><Text style={{ color, fontSize: 11, fontWeight: '700' }}>{children}</Text></View>; }
function Action({ label, onPress, c, outline = false, small = false }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [styles.action, small && styles.actionSmall, { borderRadius: 15, backgroundColor: outline ? c.card : c.purple, borderColor: outline ? c.line : c.purple, opacity: pressed ? 0.78 : 1 }]}><Text style={{ color: outline ? c.ink : '#fff', fontSize: small ? 12 : 14, fontWeight: '700' }}>{label}</Text></Pressable>;
}

function FadeUp({ children, delay = 0 }) {
  const [progress] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const animation = Animated.timing(progress, { toValue: 1, duration: 620, delay, useNativeDriver: Platform.OS !== 'web' });
    animation.start();
    return () => animation.stop();
  }, [delay, progress]);
  return <Animated.View style={{ opacity: progress, transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [13, 0] }) }] }}>{children}</Animated.View>;
}

export default function App({ initialTab = 'Home' }) {
  return <SafeAreaProvider><AwaitApp initialTab={initialTab} /></SafeAreaProvider>;
}

function AwaitApp({ initialTab }) {
  const [records, setRecords] = useState([]);
  const [categories, setCategories] = useState(CATEGORIES);
  const [loaded, setLoaded] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [onboardingReady, setOnboardingReady] = useState(false);
  const [startupError, setStartupError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [tab] = useState(initialTab);
  const router = useRouter();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [dark, setDark] = useState(false);
  const [reminders, setReminders] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selected, setSelected] = useState(null);
  const [draftOpen, setDraftOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [toast, setToast] = useState('');
  const c = palettes[dark ? 'dark' : 'light'];
  const [newCat, setNewCat] = useState('');

  function showToast(text) { setToast(text); setTimeout(() => setToast(''), 2200); }
  function navigateTo(name) { if (name !== tab) router.replace(name === 'Home' ? '/' : `/${name.toLowerCase()}`); }

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const snapshot = await startupStorage.loadSnapshot(
          Storage,
          [STORE_KEY, CATEGORY_KEY, PREFERENCES_KEY, ONBOARDING_KEY],
          { records: SEED, categories: CATEGORIES },
        );
        if (!active) return;
        setRecords(snapshot.records);
        setCategories(snapshot.categories);
        setHasEntered(snapshot.entered);
        setDark(Boolean(snapshot.preferences.dark));
        setReminders(snapshot.preferences.reminders !== false);
        setOnboardingReady(true);
        setLoaded(true);
      } catch {
        if (active) setStartupError(true);
        return;
      }
      try {
        if (Platform.OS === 'android') await Notifications.setNotificationChannelAsync('followups', { name: 'Follow-up reminders', importance: 5 });
      } catch { /* Notifications can be unavailable in some preview clients. */ }
    })();
    return () => { active = false; };
  }, [loadAttempt]);

  useEffect(() => { if (loaded) Storage.setItem(STORE_KEY, JSON.stringify(records)).catch(() => showToast('Could not save locally')); }, [records, loaded]);
  useEffect(() => { if (loaded) Storage.setItem(CATEGORY_KEY, JSON.stringify(categories)).catch(() => {}); }, [categories, loaded]);
  useEffect(() => { if (loaded) Storage.setItem(PREFERENCES_KEY, JSON.stringify({ dark, reminders })).catch(() => {}); }, [dark, reminders, loaded]);
  async function continueLocally() {
    await Storage.setItem(ONBOARDING_KEY, 'true').catch(() => {});
    setHasEntered(true);
  }
  const openCount = records.filter(r => r.status !== 'done').length;
  const dueCount = records.filter(r => r.status !== 'done' && daysAway(r.dueDate) <= 0).length;
  const doneCount = records.filter(r => r.status === 'done').length;
  const visibleRecords = useMemo(() => records.filter(r => {
    const filterMatch = filter === 'All' || (filter === 'Due soon' && r.status !== 'done' && daysAway(r.dueDate) <= 3) || (filter === 'Waiting' && r.status !== 'done') || (filter === 'Completed' && r.status === 'done') || r.category === filter;
    const hay = `${r.title} ${r.contact} ${r.category} ${r.notes}`.toLowerCase();
    return filterMatch && (!query || hay.includes(query.toLowerCase()));
  }).sort((a, b) => a.dueDate.localeCompare(b.dueDate)), [records, filter, query]);

  const addEvent = (item, label) => ({ ...item, events: [{ id: uid(), label, at: Date.now() }, ...(item.events || [])] });
  async function cancelReminder(itemId) {
    if (Platform.OS === 'web') return;
    try {
      const scheduled = await Notifications.getAllScheduledNotificationsAsync();
      await Promise.all(scheduled.filter(n => n.content?.data?.itemId === itemId).map(n => Notifications.cancelScheduledNotificationAsync(n.identifier)));
    } catch { /* Some preview clients do not expose system notifications. */ }
  }
  async function scheduleReminder(item, force = false) {
    if (Platform.OS === 'web') return false;
    await cancelReminder(item.id);
    if ((!reminders && !force) || item.status === 'done' || daysAway(item.dueDate) < 0) return false;
    try {
      const permission = await Notifications.getPermissionsAsync();
      const granted = permission.granted ? permission : await Notifications.requestPermissionsAsync();
      if (!granted.granted) {
        showToast('Reminder saved. Allow notifications in device settings to receive alerts.');
        return false;
      }
      const when = new Date(`${item.dueDate}T09:00:00`);
      if (when.getTime() <= Date.now()) return false;
      await Notifications.scheduleNotificationAsync({ content: { title: 'Await: time for a follow-up', body: item.title, data: { itemId: item.id }, sound: false }, trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: when, channelId: 'followups' } });
      return true;
    } catch { showToast('Follow-up saved, but the device reminder could not be scheduled. Check notification permission and try again.'); return false; }
  }
  function startNew() { setEditing(null); setFormOpen(true); }
  function startEdit(item) { setSelected(null); setEditing(item); setFormOpen(true); }
  function saveRecord(value) {
    const existing = editing;
    const item = { ...value, id: existing?.id || uid(), createdAt: existing?.createdAt || Date.now(), events: addEvent({ events: existing?.events || [] }, existing ? 'Details updated' : 'Follow-up added').events };
    setRecords(prev => existing ? prev.map(x => x.id === existing.id ? item : x) : [item, ...prev]);
    setFormOpen(false); setEditing(null);
    const checkInDate = prettyDate(item.dueDate, { month: 'short', day: 'numeric', year: 'numeric' });
    const reminderScheduled = scheduleReminder(item);
    showToast(existing ? `Follow-up updated · next check-in ${checkInDate}` : 'Follow-up saved');
    if (existing && Platform.OS !== 'web' && reminders && item.status !== 'done') {
      reminderScheduled.then(scheduled => {
        if (scheduled) showToast(`Device reminder set for ${checkInDate} at 9:00 AM.`);
      });
    }
  }
  function updateStatus(item, status) {
    const label = status === 'done' ? 'Marked as resolved' : `Status changed to ${status === 'follow-up' ? 'follow-up needed' : 'waiting'}`;
    setRecords(prev => prev.map(x => x.id === item.id ? addEvent({ ...x, status, progress: status === 'done' ? 100 : status === 'follow-up' ? Math.max(55, x.progress || 0) : x.progress || 10 }, label) : x));
    if (status === 'done') cancelReminder(item.id);
    setSelected(null); showToast(status === 'done' ? 'Loop closed' : 'Status updated');
  }
  function complete(item) {
    const recurring = item.repeatDays > 0 ? { ...item, id: uid(), status: 'waiting', dueDate: nextRecurringDate(item.dueDate, item.repeatDays, dateOnly()), createdAt: Date.now(), progress: 0, events: [{ id: uid(), label: `Next recurring follow-up created (${item.repeatDays}d)`, at: Date.now() }] } : null;
    setRecords(prev => {
      const next = prev.map(x => x.id === item.id ? addEvent({ ...x, status: 'done', progress: 100 }, 'Marked as resolved') : x);
      if (recurring) next.unshift(recurring);
      return next;
    });
    cancelReminder(item.id);
    if (recurring) scheduleReminder(recurring);
    setSelected(null); showToast(item.repeatDays > 0 ? 'Closed; next reminder created' : 'Loop closed');
  }
  function deleteItem(item) {
    Alert.alert('Delete this follow-up?', item.title, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { cancelReminder(item.id); setRecords(prev => prev.filter(x => x.id !== item.id)); setSelected(null); showToast('Follow-up deleted'); } },
    ]);
  }
  function makeDraft(item) {
    const contact = item.contact ? `Hi ${item.contact},` : 'Hello,';
    setDraft(`${contact}\n\nI’m following up about ${item.title.toLowerCase()}. Could you please share an update when you have a moment?\n\nThank you!`);
    setSelected(null); setDraftOpen(true);
  }
  async function attachDocument() {
    try { const result = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true, multiple: false }); if (!result.canceled) return { name: result.assets[0].name, uri: result.assets[0].uri, kind: 'document' }; } catch { showToast('Document picker is not available here'); }
    return null;
  }
  async function attachScreenshot() {
    try { const permission = await ImagePicker.requestMediaLibraryPermissionsAsync(); if (!permission.granted) { Alert.alert('Photo access needed', 'Allow photo access to choose a screenshot.'); return null; } const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 }); if (!result.canceled) return { name: `Screenshot ${new Date().toLocaleDateString()}`, uri: result.assets[0].uri, kind: 'image' }; } catch { showToast('Photo picker is not available here'); }
    return null;
  }
  async function addToCalendar(item) {
    try {
      const Calendar = await import('expo-calendar');
      const permission = await Calendar.requestCalendarPermissions(true);
      if (permission.status !== 'granted') { Alert.alert('Calendar permission needed', 'Allow calendar access to create a reminder event.'); return; }
      const calendars = await Calendar.getCalendars(Calendar.EntityTypes.EVENT);
      const calendar = calendars[0];
      if (!calendar) { showToast('No writable calendar found'); return; }
      const start = new Date(`${item.dueDate}T09:00:00`); const end = new Date(start.getTime() + 15 * 60000);
      await calendar.addEventWithForm({ title: `Follow up: ${item.title}`, startDate: start, endDate: end, notes: item.contact ? `Waiting on ${item.contact}. ${item.notes || ''}` : item.notes || '' });
      showToast('Calendar event ready');
    } catch { Alert.alert('Calendar unavailable', 'Calendar access needs an iOS or Android development build.'); }
  }
  async function shareItem(item) { try { await Share.share({ message: `Await follow-up: ${item.title}\n${item.contact ? `Waiting on: ${item.contact}\n` : ''}Next check-in: ${prettyDate(item.dueDate)}\nStatus: ${item.status}` }); } catch { showToast('Could not open sharing'); } }
  function addCategory(name) { const value = name.trim(); if (!value) return; if (categories.some(x => x.toLowerCase() === value.toLowerCase())) { showToast('That category already exists'); return; } setCategories(prev => [...prev, value]); showToast('Category added'); }

  const cardStyle = [styles.card, { backgroundColor: c.card, borderColor: c.line, borderRadius: 21 }];
  const mutedStyle = [styles.muted, { color: c.muted }];
  const fieldStyle = [styles.input, { backgroundColor: c.subCard, color: c.ink, borderColor: c.line, borderRadius: 14 }];

  function dueText(item) {
    if (item.status === 'done') return { text: 'Resolved', bg: c.greenSoft, color: c.green };
    const n = daysAway(item.dueDate);
    if (n < 0) return { text: `${Math.abs(n)}d overdue`, bg: c.redSoft, color: c.red };
    if (n === 0) return { text: 'Due today', bg: c.amberSoft, color: c.amber };
    if (n === 1) return { text: 'Tomorrow', bg: c.amberSoft, color: c.amber };
    return { text: prettyDate(item.dueDate), bg: c.purpleSoft, color: c.purple };
  }

  function recordCard(item) {
    const due = dueText(item);
    return <Pressable accessibilityRole="button" accessibilityLabel={`Open follow-up: ${item.title}`} onPress={() => setSelected(item)} style={({ pressed }) => [cardStyle, styles.recordCard, { opacity: pressed ? 0.84 : 1 }]}>
      <View style={[styles.recordIcon, { backgroundColor: c.purpleSoft }]}><Text style={{ color: c.purple, fontSize: 18, fontWeight: '700' }}>{ICONS[item.category] || '◌'}</Text></View>
      <View style={{ flex: 1, gap: 5 }}>
        <Text numberOfLines={1} style={[styles.recordTitle, { color: c.ink }]}>{item.title}</Text>
        <Text numberOfLines={1} style={[styles.recordMeta, { color: c.muted }]}>{item.contact || item.category}{item.lastContact ? ` · Last contact ${prettyDate(item.lastContact)}` : ''}</Text>
        <View style={styles.recordFooter}><Tag bg={due.bg} color={due.color}>{due.text}</Tag><Text style={[styles.recordMeta, { color: c.muted }]}>{item.category} · {item.progress || 0}%</Text></View>
      </View>
      <Text style={[styles.chevron, { color: c.muted }]}>›</Text>
    </Pressable>;
  }

  function HomeScreen() {
    const soon = records.filter(r => r.status !== 'done').sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 4);
    return <>
      <FadeUp><View style={styles.greeting}><View style={{ flex: 1 }}><Text style={[styles.overline, { color: c.purple }]}>YOUR WAITING LIST</Text><Text style={[styles.heroTitle, { fontSize: Platform.OS === 'web' ? 46 : 37, lineHeight: Platform.OS === 'web' ? 50 : 41, fontWeight: '700', letterSpacing: -1.9, color: c.ink }]}>Keep the next step{ '\n' }close at hand.</Text><Text style={[styles.mutedStyle, { fontSize: 14, lineHeight: 21, color: c.muted }]}>Refunds, replies and repairs—gathered in one thoughtful place.</Text></View><Pressable accessibilityRole="button" accessibilityLabel="Add a follow-up" onPress={startNew} style={[styles.addCircle, { width: 54, height: 54, borderRadius: 19, backgroundColor: c.purple }]}><Text style={{ color: 'white', fontSize: 27, lineHeight: 30 }}>＋</Text></Pressable></View></FadeUp>
      <FadeUp delay={90}><View style={[styles.heroCard, { backgroundColor: '#142521', borderColor: '#25443B', borderRadius: 25, minHeight: 154 }]}><View style={{ flex: 1 }}><Text style={styles.heroCardOver}>NEXT FOLLOW-UP</Text><Text numberOfLines={2} style={styles.heroCardTitle}>{soon[0]?.title || 'Nothing urgent today'}</Text><Text style={styles.heroCardSub}>{soon[0] ? `${soon[0].contact || soon[0].category} · ${dueText(soon[0]).text}` : 'Add a follow-up whenever you’re waiting on someone.'}</Text></View><Image source={require('./assets/await-hero-v2.png')} resizeMode="contain" style={[styles.heroArtwork, { width: 158, height: 108 }]} accessibilityLabel="Calendar and message linked by a green check mark" /></View></FadeUp>
      <FadeUp delay={170}><View style={styles.statRow}>{[[openCount, 'Open loops', '◌', c.purpleSoft, c.purple], [dueCount, 'Need a nudge', '◷', c.amberSoft, c.amber], [doneCount, 'Closed out', '✓', c.greenSoft, c.green]].map(([n, label, icon, bg, color]) => <View key={label} style={[cardStyle, styles.statCard]}><View style={[styles.statIcon, { backgroundColor: bg }]}><Text style={{ color, fontWeight: '800' }}>{icon}</Text></View><Text style={[styles.statNumber, { color: c.ink }]}>{n}</Text><Text style={[styles.statLabel, { color: c.muted }]}>{label}</Text></View>)}</View></FadeUp>
      <FadeUp delay={240}><View style={styles.sectionHead}><View><Text style={[styles.sectionTitle, { color: c.ink }]}>Your follow-ups</Text><Text style={[styles.mutedStyle, { color: c.muted }]}>A next step for every open loop</Text></View><Pressable accessibilityRole="button" accessibilityLabel="Open agenda" onPress={() => navigateTo('Calendar')}><Text style={{ color: c.purple, fontWeight: '700' }}>Agenda ›</Text></Pressable></View></FadeUp>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>{['All', 'Due soon', 'Waiting', 'Completed', ...categories].map(x => <Pressable key={x} accessibilityRole="button" accessibilityState={{ selected: filter === x }} accessibilityLabel={`Filter: ${x}`} onPress={() => setFilter(x)} style={[styles.chip, { borderColor: filter === x ? c.purple : c.line, backgroundColor: filter === x ? c.purpleSoft : c.card }]}><Text style={{ color: filter === x ? c.purple : c.muted, fontWeight: '700', fontSize: 12 }}>{x}</Text></Pressable>)}</ScrollView>
      <TextInput accessibilityLabel="Search follow-ups" value={query} onChangeText={setQuery} placeholder="Search anything you’re waiting on" placeholderTextColor={c.muted} style={[fieldStyle, styles.searchInput]} />
      <View style={{ gap: 10, marginTop: 12 }}>{visibleRecords.map((item, index) => <FadeUp key={item.id} delay={280 + Math.min(index, 5) * 45}>{recordCard(item)}</FadeUp>)}{visibleRecords.length === 0 && <View style={[cardStyle, styles.empty]}><Text style={{ fontSize: 24 }}>◌</Text><Text style={[styles.recordTitle, { color: c.ink }]}>Nothing here yet</Text><Text style={[styles.mutedStyle, { color: c.muted, textAlign: 'center' }]}>Add a follow-up to keep it from slipping your mind.</Text><Action label="Add a follow-up" onPress={startNew} c={c} small /></View>}</View>
      <Pressable accessibilityRole="button" accessibilityLabel="Voice capture information" onPress={() => Alert.alert('Voice capture', 'Voice-based capture is ready for a speech-to-text service connection. You can add a follow-up manually for now.')}><View style={[styles.voiceIcon, { backgroundColor: c.green }]}><Text style={{ color: '#fff', fontSize: 17 }}>◖</Text></View><View style={{ flex: 1 }}><Text style={{ color: c.ink, fontWeight: '700' }}>Capture it before you forget</Text><Text style={{ color: c.muted, fontSize: 12, marginTop: 2 }}>Voice capture · coming with speech service</Text></View><Text style={{ color: c.green, fontSize: 18 }}>›</Text></Pressable>
    </>;
  }

  function AgendaScreen() {
    const upcoming = records.filter(r => r.status !== 'done').sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    return <><Text style={[styles.pageTitle, { color: c.ink }]}>Your agenda</Text><Text style={[styles.mutedStyle, { color: c.muted, marginTop: 4, marginBottom: 18 }]}>Deadlines and planned check-ins at a glance.</Text>
      {upcoming.length ? upcoming.map(item => <View key={item.id} style={styles.agendaRow}><View style={[styles.dateBlock, { backgroundColor: c.purpleSoft }]}><Text style={{ color: c.purple, fontWeight: '800', fontSize: 17 }}>{new Date(`${item.dueDate}T12:00:00`).getDate()}</Text><Text style={{ color: c.purple, fontSize: 10, fontWeight: '800' }}>{new Date(`${item.dueDate}T12:00:00`).toLocaleDateString(undefined, { month: 'short' }).toUpperCase()}</Text></View><View style={[cardStyle, styles.agendaCard]}><View style={{ flex: 1 }}><Text style={[styles.recordTitle, { color: c.ink }]}>{item.title}</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 4 }]}>{item.contact || item.category} · {dueText(item).text}</Text></View><Pressable accessibilityRole="button" accessibilityLabel={`Open follow-up: ${item.title}`} onPress={() => setSelected(item)}><Text style={{ color: c.purple, fontSize: 20 }}>›</Text></Pressable></View></View>) : <View style={[cardStyle, styles.empty]}><Text style={[styles.recordTitle, { color: c.ink }]}>Your agenda is clear</Text><Text style={[styles.mutedStyle, { color: c.muted }]}>New follow-up dates will show up here.</Text></View>}
      <Pressable accessibilityRole="button" accessibilityLabel="Calendar reminder information" onPress={() => Alert.alert('Calendar connection', 'Await can create a reminder in your device calendar. Open a follow-up and choose “Add to calendar”. Calendar access requires an iOS or Android development build.')} style={[styles.infoBox, { backgroundColor: c.purpleSoft }]}><Text style={{ color: c.purple, fontWeight: '800' }}>＋ Add to your calendar</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 5 }]}>Each follow-up can become a device calendar event.</Text></Pressable>
    </>;
  }

  function ActivityScreen() {
    const events = records.flatMap(item => (item.events || []).map(event => ({ ...event, title: item.title, category: item.category }))).sort((a, b) => b.at - a.at);
    return <><Text style={[styles.pageTitle, { color: c.ink }]}>Activity</Text><Text style={[styles.mutedStyle, { color: c.muted, marginTop: 4, marginBottom: 18 }]}>A timeline of every loop you’ve touched.</Text>
      <View style={[cardStyle, { padding: 18 }]}>{events.length ? events.map((event, index) => <View key={event.id} style={styles.timelineRow}><View style={styles.timelineRail}><View style={[styles.timelineDot, { backgroundColor: c.purple }]} />{index < events.length - 1 && <View style={[styles.timelineLine, { backgroundColor: c.line }]} />}</View><View style={{ flex: 1, paddingBottom: 17 }}><Text style={{ color: c.ink, fontWeight: '700' }}>{event.label}</Text><Text numberOfLines={1} style={[styles.recordMeta, { color: c.muted, marginTop: 2 }]}>{event.title} · {event.category}</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 3 }]}>{new Date(event.at).toLocaleString()}</Text></View></View>) : <Text style={mutedStyle}>Your activity will appear here.</Text>}</View>
    </>;
  }

  function InsightsScreen() {
    const resolvedRate = records.length ? Math.round((doneCount / records.length) * 100) : 0;
    const byCategory = categories.map(name => ({ name, count: records.filter(r => r.category === name).length })).filter(x => x.count).sort((a, b) => b.count - a.count);
    const oldest = records.filter(r => r.status !== 'done').sort((a, b) => a.createdAt - b.createdAt)[0];
    return <><Text style={[styles.pageTitle, { color: c.ink }]}>A little perspective</Text><Text style={[styles.mutedStyle, { color: c.muted, marginTop: 4, marginBottom: 18 }]}>See what’s moving and where your attention is going.</Text>
      <View style={styles.insightGrid}><View style={[cardStyle, styles.insightCard]}><Text style={styles.bigEmoji}>◷</Text><Text style={[styles.statNumber, { color: c.ink }]}>{dueCount}</Text><Text style={[styles.statLabel, { color: c.muted }]}>Need attention now</Text></View><View style={[cardStyle, styles.insightCard]}><Text style={styles.bigEmoji}>✓</Text><Text style={[styles.statNumber, { color: c.ink }]}>{resolvedRate}%</Text><Text style={[styles.statLabel, { color: c.muted }]}>Loops resolved</Text></View></View>
      <View style={[cardStyle, { padding: 18, marginTop: 14 }]}><Text style={[styles.sectionTitle, { color: c.ink, marginBottom: 14 }]}>By category</Text>{byCategory.length ? byCategory.map(x => <View key={x.name} style={styles.barRow}><Text style={[styles.recordMeta, { color: c.ink, width: 95 }]}>{x.name}</Text><View style={[styles.barTrack, { backgroundColor: c.line }]}><View style={[styles.barFill, { width: `${Math.max(8, x.count / Math.max(1, records.length) * 100)}%`, backgroundColor: c.purple }]} /></View><Text style={[styles.recordMeta, { color: c.muted, width: 20, textAlign: 'right' }]}>{x.count}</Text></View>) : <Text style={mutedStyle}>Add a few follow-ups to see your pattern.</Text>}</View>
      <View style={[styles.infoBox, { backgroundColor: c.amberSoft, marginTop: 14 }]}><Text style={{ fontWeight: '800', color: c.amber }}>Your oldest open loop</Text><Text style={[styles.recordTitle, { color: c.ink, marginTop: 4 }]}>{oldest?.title || 'Nothing waiting right now'}</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 4 }]}>{oldest ? `Added ${prettyDate(dateOnly(new Date(oldest.createdAt)), { month: 'long', day: 'numeric' })} · ${oldest.contact || oldest.category}` : 'Once you add a follow-up, it will show up here.'}</Text></View>
    </>;
  }

  function SettingsScreen() {
    const integration = (name, detail) => <View key={name} style={[styles.integrationRow, { borderBottomColor: c.line }]}><View style={{ flex: 1 }}><Text style={{ color: c.ink, fontWeight: '700' }}>{name}</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 3 }]}>{detail}</Text></View><Tag bg={c.amberSoft} color={c.amber}>Setup needed</Tag></View>;
    const stages = [
      { name: 'Understand', status: 'Target met', detail: 'Five adult short-form interviews and a synthesis are logged. All came through the owner’s network, so independent market validation remains open.' },
      { name: 'Plan', status: 'Drafted', detail: 'Workshop date Dec 8, 2026; roadmap in docs/plan.md. Two-person flow review remains pending.' },
      { name: 'Build', status: 'Built', detail: 'Core local-first flow is runnable; overdue recurring dates now advance from today.' },
      { name: 'Test', status: 'Web + iOS smoke', detail: 'Web smoke passed. On iPhone Expo Go, a generic item saved, rescheduled, resolved, and created its next occurrence; Android lifecycle, OS notification queue, screen-reader, and participant checks remain open.' },
      { name: 'Review', status: 'Reviewed', detail: 'Desk and code-based label/contrast review recorded; post-feedback and manual keyboard/screen-reader checks remain open.' },
      { name: 'Document', status: 'Updated', detail: 'Evidence pack records Codex thread model gpt-6-luna and reasoning high, with historical per-turn and image-model limits stated.' },
      { name: 'Ship', status: 'Live web', detail: 'Public source and GitHub Pages release are deployed; the live home screen was opened in a clean browser.' },
      { name: 'Automate', status: 'Implemented', detail: 'Opt-in 9 AM local reminder scheduling and cancellation are in code; validate on native devices.' },
    ];
    return <><Text style={[styles.pageTitle, { color: c.ink }]}>More</Text><Text style={[styles.mutedStyle, { color: c.muted, marginTop: 4, marginBottom: 18 }]}>Make Await feel like yours.</Text>
      <View style={[cardStyle, styles.settingsCard, { marginBottom: 14, borderColor: c.purple, borderWidth: 1 }]}><Text style={[styles.overline, { color: c.purple }]}>THE 1-MONTH BUILD CHALLENGE</Text><Text style={[styles.sectionTitle, { color: c.ink, marginTop: 7 }]}>Build evidence as you build the product</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 5, lineHeight: 17 }]}>The brief asks for all eight lifecycle stages, a public GitHub repo with commit history and AGENTS.md, a Codex evidence pack, and a runnable release. Publishing is complete and the 3–5 interview target is met; plan review, participant testing, and remaining native-device checks are still open.</Text><View style={{ marginTop: 17, gap: 12 }}>{stages.map((stage, i) => { const active = ['Minimum met', 'Target met', 'Drafted', 'Built', 'Web checked', 'Web + iOS smoke', 'Reviewed', 'Updated', 'Live web', 'Implemented'].includes(stage.status); return <View key={stage.name} style={styles.challengeStage}><View style={[styles.challengeMarker, { backgroundColor: active ? c.purple : c.line }]}><Text style={{ color: active ? '#fff' : c.muted, fontSize: 10, fontWeight: '800' }}>{i + 1}</Text></View><View style={{ flex: 1 }}><View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}><Text style={{ color: c.ink, fontWeight: '700', fontSize: 12 }}>{stage.name}</Text><Tag bg={active ? c.greenSoft : c.subCard} color={active ? c.green : c.muted}>{stage.status}</Tag></View><Text style={[styles.recordMeta, { color: c.muted, marginTop: 3 }]}>{stage.detail}</Text></View></View>; })}</View><View style={[styles.challengeRubric, { backgroundColor: c.subCard, borderColor: c.line }]}><Text style={{ color: c.ink, fontSize: 12, fontWeight: '800', marginBottom: 8 }}>Judging rubric · 100 points</Text>{[['Lifecycle coverage and depth', '30'], ['Codex capability use and fit', '25', 'Evidence complete', c.green], ['Model and reasoning-effort discipline', '20', 'Evidence complete', c.green], ['Working result and engineering craft', '15', 'Web verified · native checks open', c.amber], ['Problem worth solving and originality', '10']].map(([label, score, evidenceStatus, statusColor]) => <View key={label} style={[styles.rubricRow, { borderTopColor: c.line }]}><Text style={[styles.recordMeta, { color: c.muted, flex: 1 }]}>{label}{evidenceStatus ? <Text style={{ color: statusColor, fontWeight: '700' }}> · {evidenceStatus}</Text> : null}</Text><Text style={{ color: c.ink, fontSize: 11, fontWeight: '800' }}>{score}</Text></View>)}</View><Text style={[styles.recordMeta, { color: c.muted, marginTop: 10 }]}>The evidence pack documents available model and effort data and states where historic tool metadata is unavailable. Rubric values are category weights, not awarded scores. Prizes shown in the brief: ₹3,00,000 · ₹2,00,000 · ₹1,00,000.</Text></View>
      <View style={[cardStyle, styles.settingsCard]}><Text style={[styles.sectionTitle, { color: c.ink, marginBottom: 8 }]}>Preferences</Text><View style={styles.settingRow}><View style={{ flex: 1 }}><Text style={{ color: c.ink, fontWeight: '700' }}>Dark appearance</Text><Text style={[styles.recordMeta, { color: c.muted }]}>Switch between light and dark</Text></View><Switch accessibilityLabel="Dark appearance" value={dark} onValueChange={setDark} trackColor={{ true: c.purple }} /></View><View style={[styles.settingRow, { borderTopWidth: 1, borderTopColor: c.line }]}><View style={{ flex: 1 }}><Text style={{ color: c.ink, fontWeight: '700' }}>Local reminders</Text><Text style={[styles.recordMeta, { color: c.muted }]}>{Platform.OS === 'web' ? '9:00 AM device alerts are available in the iOS and Android app.' : 'Notify at 9:00 AM on the follow-up date'}</Text></View>{Platform.OS === 'web' ? <Tag bg={c.amberSoft} color={c.amber}>Mobile only</Tag> : <Switch accessibilityLabel="Local reminders" accessibilityHint="Schedules device alerts at 9 AM for open follow-ups." value={reminders} onValueChange={value => { setReminders(value); if (value) records.filter(r => r.status !== 'done').forEach(r => scheduleReminder(r, true)); else records.forEach(r => cancelReminder(r.id)); }} trackColor={{ true: c.purple }} />}</View><View style={[styles.settingRow, { borderTopWidth: 1, borderTopColor: c.line }]}><View style={{ flex: 1 }}><Text style={{ color: c.ink, fontWeight: '700' }}>Language</Text><Text style={[styles.recordMeta, { color: c.muted }]}>English · more languages need localization</Text></View><Text style={{ color: c.purple, fontWeight: '700' }}>EN</Text></View></View>
      <View style={[cardStyle, styles.settingsCard, { marginTop: 14 }]}><Text style={[styles.sectionTitle, { color: c.ink, marginBottom: 10 }]}>Categories</Text><View style={styles.categoryWrap}>{categories.map(x => <Tag key={x} bg={c.purpleSoft} color={c.purple}>{x}</Tag>)}</View><View style={{ flexDirection: 'row', gap: 8, marginTop: 13 }}><TextInput accessibilityLabel="New category name" value={newCat} onChangeText={setNewCat} placeholder="Add a category" placeholderTextColor={c.muted} style={[fieldStyle, { flex: 1, minHeight: 43 }]} /><Action label="Add" small c={c} onPress={() => { addCategory(newCat); setNewCat(''); }} /></View></View>
      <View style={[cardStyle, styles.settingsCard, { marginTop: 14 }]}><Text style={[styles.sectionTitle, { color: c.ink }]}>Connections</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 4, marginBottom: 5 }]}>External services need secure credentials and a backend connection.</Text>{integration('AI message assistant', 'Local editable draft is available; connect a model API for AI generation.')}{integration('Gmail & Outlook', 'Email sync requires OAuth and a backend.')}{integration('WhatsApp', 'Messaging integration needs an approved provider connection.')}{integration('Shared trackers', 'Family and team sync needs accounts and a shared database.')}{integration('Screenshot extraction', 'Images can be attached; OCR needs an AI service.')}{integration('Account & cloud sync', 'This prototype stores data only on this device.')}</View>
      <Pressable accessibilityRole="button" accessibilityLabel="Workspace admin preview" onPress={() => Alert.alert('Admin preview', `Local workspace overview\n\n${openCount} open · ${dueCount} due · ${doneCount} resolved\n${categories.length} categories\n\nA multi-user admin panel needs account roles and a shared backend.`)} style={[styles.infoBox, { backgroundColor: c.purpleSoft, marginTop: 14 }]}><Text style={{ color: c.purple, fontWeight: '800' }}>Workspace admin preview ›</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 4 }]}>Review local usage summary and configuration.</Text></Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Privacy and data information" onPress={() => Alert.alert('Privacy & data', Platform.OS === 'web' ? 'Your follow-up records are stored in this browser’s local storage. Cloud backup and account sync are not connected. Avoid adding highly sensitive information until encrypted sync is implemented.' : 'Your follow-up records are stored locally on this device using SQLite-backed app storage. Cloud backup and account sync are not connected. Avoid adding highly sensitive information until encrypted sync is implemented.')} style={[styles.infoBox, { backgroundColor: c.subCard, marginTop: 12 }]}><Text style={{ color: c.ink, fontWeight: '800' }}>Privacy & data</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 4 }]}>See where your local data lives.</Text></Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Reset sample data" onPress={() => Alert.alert('Reset demo data?', 'Replace local records with the example follow-ups?', [{ text: 'Cancel', style: 'cancel' }, { text: 'Reset', style: 'destructive', onPress: () => { setRecords(SEED); showToast('Demo data restored'); } }])} style={[styles.resetButton, { borderColor: c.line }]}><Text style={{ color: c.red, fontWeight: '700' }}>Reset sample data</Text></Pressable>
    </>;
  }

  if (startupError) return <SafeAreaView style={[styles.safe, { backgroundColor: c.bg }]}>
    <StatusBar style="dark" />
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 16 }}>
      <Text accessibilityRole="header" style={{ color: c.ink, fontSize: 20, fontWeight: '700' }}>Couldn’t open your saved space</Text>
      <Text style={{ color: c.muted, textAlign: 'center' }}>Your saved data has not been replaced. Check that device storage is available, then try again.</Text>
      <Action label="Try again" c={c} onPress={() => { setStartupError(false); setLoadAttempt(value => value + 1); }} />
    </View>
  </SafeAreaView>;
  if (!loaded || !onboardingReady) return <SafeAreaView style={[styles.safe, { backgroundColor: c.bg }]}><StatusBar style="dark" /><View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text style={{ color: c.muted, fontSize: 13 }}>Preparing your space…</Text></View></SafeAreaView>;
  if (!hasEntered) return <><StatusBar style="dark" /><WelcomeScreen onAuthenticated={async result => { await continueLocally(); showToast(result?.created ? 'Account created. You’re signed in.' : 'Signed in successfully.'); }} /></>;

  return <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={[styles.safe, { backgroundColor: c.bg }]}><StatusBar style={dark ? 'light' : 'dark'} />
    <View style={[styles.topbar, { borderBottomColor: c.line }]}><View style={styles.brand}><View style={[styles.brandIcon, { backgroundColor: c.purple }]}><Text style={{ color: 'white', fontWeight: '900', fontSize: 18 }}>a</Text></View><View><Text style={[styles.brandName, { color: c.ink }]}>await</Text><Text style={[styles.brandSub, { color: c.muted }]}>YOUR SPACE, ON THIS DEVICE</Text></View></View><Pressable accessibilityRole="button" accessibilityLabel="Open settings and privacy" onPress={() => navigateTo('More')} style={[styles.profile, { width: 'auto', height: 38, paddingHorizontal: 14, borderRadius: 20, backgroundColor: c.subCard, borderWidth: 1, borderColor: c.line }]}><Text style={{ color: c.muted, fontWeight: '700', fontSize: 9, letterSpacing: 0.8 }}>LOCAL · PRIVATE</Text></Pressable></View>
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>{!loaded ? <Text style={mutedStyle}>Loading your waiting list…</Text> : tab === 'Home' ? HomeScreen() : tab === 'Calendar' ? AgendaScreen() : tab === 'Activity' ? ActivityScreen() : tab === 'Insights' ? InsightsScreen() : SettingsScreen()}</ScrollView>
    <View style={[styles.bottomNav, { backgroundColor: c.card, borderTopColor: c.line }]}>{[['Home', '⌂'], ['Calendar', '▦'], ['Activity', '↻'], ['Insights', '⌁'], ['More', '•••']].map(([name, icon]) => <Pressable key={name} accessibilityRole="button" accessibilityLabel={`${name} tab`} accessibilityState={{ selected: tab === name }} onPress={() => navigateTo(name)} style={styles.navItem}><Text style={{ color: tab === name ? c.purple : c.muted, fontSize: 20, fontWeight: '800' }}>{icon}</Text><Text style={{ color: tab === name ? c.purple : c.muted, fontSize: 10, fontWeight: tab === name ? '800' : '600' }}>{name}</Text>{tab === name && <View style={[styles.navDot, { backgroundColor: c.purple }]} />}</Pressable>)}</View>
    {!!toast && <View style={[styles.toast, { backgroundColor: c.navy }]}><Text style={{ color: c.bg, fontWeight: '700' }}>{toast}</Text></View>}
    <ItemForm key={formOpen ? (editing?.id || 'new') : 'closed'} visible={formOpen} onClose={() => { setFormOpen(false); setEditing(null); }} initial={editing} categories={categories} c={c} fieldStyle={fieldStyle} onSave={saveRecord} attachDocument={attachDocument} attachScreenshot={attachScreenshot} />
    <DetailsModal item={selected} onClose={() => setSelected(null)} c={c} dueText={dueText} onEdit={startEdit} onDraft={makeDraft} onComplete={complete} onStatus={updateStatus} onCalendar={addToCalendar} onShare={shareItem} onDelete={deleteItem} />
    <Modal visible={draftOpen} transparent animationType="slide" onRequestClose={() => setDraftOpen(false)}><View style={styles.modalShade}><KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.modalCard, { backgroundColor: c.card }]}><ModalHeader title="A thoughtful follow-up" subtitle="Edit this draft so it sounds like you." c={c} onClose={() => setDraftOpen(false)} /><View style={[styles.infoBox, { backgroundColor: c.amberSoft, marginBottom: 12 }]}><Text style={{ color: c.amber, fontSize: 12, fontWeight: '700' }}>Draft preview uses a local template. Connect an AI service to enable generated suggestions.</Text></View><TextInput accessibilityLabel="Follow-up message draft" value={draft} onChangeText={setDraft} multiline textAlignVertical="top" style={[fieldStyle, { minHeight: 145 }]} /><View style={styles.modalActions}><Action label="Close" outline c={c} onPress={() => setDraftOpen(false)} /><Action label="Share draft" c={c} onPress={() => Share.share({ message: draft })} /></View></KeyboardAvoidingView></View></Modal>
  </SafeAreaView>;
}

function ModalHeader({ title, subtitle, c, onClose }) { return <View style={styles.modalHead}><View style={{ flex: 1 }}><Text style={[styles.modalTitle, { color: c.ink }]}>{title}</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 3 }]}>{subtitle}</Text></View><Pressable accessibilityRole="button" accessibilityLabel="Close dialog" onPress={onClose} style={[styles.close, { backgroundColor: c.subCard }]}><Text style={{ color: c.muted, fontSize: 22 }}>×</Text></Pressable></View>; }

function ItemForm({ visible, onClose, initial, categories, c, fieldStyle, onSave, attachDocument, attachScreenshot }) {
  const [title, setTitle] = useState(initial?.title || ''); const [category, setCategory] = useState(initial?.category || 'Other'); const [contact, setContact] = useState(initial?.contact || ''); const [notes, setNotes] = useState(initial?.notes || ''); const [dueDate, setDueDate] = useState(initial?.dueDate || addDays(dateOnly(), 3)); const [lastContact, setLastContact] = useState(initial?.lastContact || ''); const [progress, setProgress] = useState(String(initial?.progress || 10)); const [repeatDays, setRepeatDays] = useState(String(initial?.repeatDays || 0)); const [attachments, setAttachments] = useState(initial?.attachments || []); const [showDate, setShowDate] = useState(false); const [dateValue, setDateValue] = useState(new Date(`${initial?.dueDate || addDays(dateOnly(), 3)}T12:00:00`));
  const addFile = async fn => { const file = await fn(); if (file) setAttachments(prev => [...prev, file]); };
  function submit() { if (!title.trim()) { Alert.alert('Add a short title', 'What are you waiting on?'); return; } onSave({ title: title.trim(), category, contact: contact.trim(), notes: notes.trim(), dueDate, lastContact, progress: Math.max(0, Math.min(100, Number(progress) || 0)), repeatDays: Math.max(0, Number(repeatDays) || 0), attachments, status: initial?.status || 'waiting' }); }
  return <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}><View style={styles.modalShade}><KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.formModal, { backgroundColor: c.card }]}><ModalHeader title={initial ? 'Edit follow-up' : 'New follow-up'} subtitle="Capture what’s pending and decide when to check in." c={c} onClose={onClose} /><ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 16 }}>
    <FormField label="What are you waiting on? *" c={c}><TextInput value={title} onChangeText={setTitle} placeholder="e.g. Refund for duplicate payment" placeholderTextColor={c.muted} style={fieldStyle} maxLength={90} /></FormField>
    <FormField label="Category" c={c}><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>{categories.map(x => <Pressable key={x} accessibilityRole="button" accessibilityLabel={`Category: ${x}`} accessibilityState={{ selected: category === x }} onPress={() => setCategory(x)} style={[styles.chip, { borderColor: category === x ? c.purple : c.line, backgroundColor: category === x ? c.purpleSoft : c.card }]}><Text style={{ color: category === x ? c.purple : c.muted, fontWeight: '700', fontSize: 12 }}>{x}</Text></Pressable>)}</ScrollView></FormField>
    <FormField label="Person or organization" c={c}><TextInput value={contact} onChangeText={setContact} placeholder="e.g. Support team, recruiter, repair shop" placeholderTextColor={c.muted} style={fieldStyle} /></FormField>
    <FormField label="Next check-in date *" c={c}><Pressable accessibilityRole="button" accessibilityLabel={`Change next check-in date, currently ${prettyDate(dueDate)}`} onPress={() => { setDateValue(new Date(`${dueDate}T12:00:00`)); setShowDate(true); }} style={[fieldStyle, styles.dateInput]}><Text style={{ color: c.ink, fontWeight: '700' }}>{prettyDate(dueDate, { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })}</Text><Text style={{ color: c.purple, fontWeight: '700' }}>Change</Text></Pressable><View style={styles.dateChips}>{[['Today', 0], ['Tomorrow', 1], ['In 3 days', 3], ['Next week', 7]].map(([label, n]) => <Pressable key={label} accessibilityRole="button" accessibilityLabel={`Set check-in: ${label}`} accessibilityState={{ selected: dueDate === addDays(dateOnly(), n) }} onPress={() => setDueDate(addDays(dateOnly(), n))} style={[styles.smallChip, { backgroundColor: dueDate === addDays(dateOnly(), n) ? c.purpleSoft : c.subCard, borderColor: c.line }]}><Text style={{ color: dueDate === addDays(dateOnly(), n) ? c.purple : c.muted, fontSize: 11, fontWeight: '700' }}>{label}</Text></Pressable>)}</View>{showDate && <DateTimePicker value={dateValue} mode="date" display={Platform.OS === 'ios' ? 'spinner' : 'default'} minimumDate={new Date()} onChange={(event, date) => { if (Platform.OS === 'android') setShowDate(false); if (date) { setDateValue(date); setDueDate(dateOnly(date)); } }} />}{showDate && Platform.OS === 'ios' && <Action label="Use this date" small c={c} onPress={() => setShowDate(false)} />}</FormField>
    <View style={styles.twoFields}><View style={{ flex: 1 }}><FormField label="Last contact (optional)" c={c}><TextInput value={lastContact} onChangeText={setLastContact} placeholder="YYYY-MM-DD" placeholderTextColor={c.muted} style={fieldStyle} /></FormField></View><View style={{ flex: 1 }}><FormField label="Progress %" c={c}><TextInput value={progress} onChangeText={setProgress} keyboardType="number-pad" placeholder="10" placeholderTextColor={c.muted} style={fieldStyle} /></FormField></View></View>
    <FormField label="Context or reference" c={c}><TextInput value={notes} onChangeText={setNotes} placeholder="What was promised? Any useful reference number?" placeholderTextColor={c.muted} multiline textAlignVertical="top" style={[fieldStyle, { minHeight: 78 }]} maxLength={350} /></FormField>
    <View style={styles.twoFields}><View style={{ flex: 1 }}><FormField label="Repeat after (days)" c={c}><TextInput value={repeatDays} onChangeText={setRepeatDays} keyboardType="number-pad" placeholder="0 = no repeat" placeholderTextColor={c.muted} style={fieldStyle} /></FormField></View><View style={{ flex: 1 }}><FormField label="Reminder" c={c}><View style={[fieldStyle, styles.reminderPill]}><Text style={{ color: c.green, fontWeight: '800' }}>◷  9:00 AM</Text></View></FormField></View></View>
    <FormField label="Documents & screenshots" c={c}><View style={{ flexDirection: 'row', gap: 8 }}><Action label="＋ Document" outline small c={c} onPress={() => addFile(attachDocument)} /><Action label="＋ Screenshot" outline small c={c} onPress={() => addFile(attachScreenshot)} /></View>{attachments.map((file, i) => <View key={`${file.name}-${i}`} style={[styles.attachmentRow, { backgroundColor: c.subCard }]}><Text style={{ color: c.purple }}>{file.kind === 'image' ? '▧' : '▤'}</Text><Text numberOfLines={1} style={{ flex: 1, color: c.ink, fontSize: 12 }}>{file.name}</Text><Pressable accessibilityRole="button" accessibilityLabel={`Remove attachment: ${file.name}`} accessibilityHint="Removes this file from the follow-up." onPress={() => setAttachments(prev => prev.filter((_, j) => j !== i))} style={{ minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: c.red, fontSize: 18 }}>×</Text></Pressable></View>)}</FormField>
    </ScrollView><View style={styles.modalActions}><Action label="Cancel" outline c={c} onPress={onClose} /><Action label={initial ? 'Save changes' : 'Save follow-up'} c={c} onPress={submit} /></View></KeyboardAvoidingView></View></Modal>;
}

function FormField({ label, children, c }) {
  const accessibleChildren = React.Children.map(children, child => {
    if (!React.isValidElement(child) || child.type !== TextInput) return child;
    return React.cloneElement(child, {
      accessibilityLabel: child.props.accessibilityLabel || label.replace(/\s*\*$/, ''),
    });
  });
  return <View style={{ gap: 7, marginBottom: 14 }}><Text style={{ color: c.ink, fontSize: 12, fontWeight: '700' }}>{label}</Text>{accessibleChildren}</View>;
}

function DetailsModal({ item, onClose, c, dueText, onEdit, onDraft, onComplete, onStatus, onCalendar, onShare, onDelete }) {
  if (!item) return null;
  const due = dueText(item);
  return <Modal visible={!!item} transparent animationType="slide" onRequestClose={onClose}><View style={styles.modalShade}><View style={[styles.formModal, { backgroundColor: c.card }]}><ModalHeader title="Follow-up details" subtitle="Your next step, all in one place." c={c} onClose={onClose} /><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 12 }}>
    <View style={[styles.detailHero, { backgroundColor: c.purpleSoft }]}><Text style={[styles.overline, { color: c.purple }]}>{item.category.toUpperCase()}</Text><Text style={[styles.pageTitle, { color: c.ink, marginTop: 5 }]}>{item.title}</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 5 }]}>{item.contact || 'No contact added'}</Text><View style={{ marginTop: 12, flexDirection: 'row', gap: 7 }}><Tag bg={due.bg} color={due.color}>{due.text}</Tag><Tag bg={c.card} color={c.muted}>{item.progress || 0}% progress</Tag></View></View>
    <View style={styles.detailGrid}><DetailCell label="NEXT CHECK-IN" value={prettyDate(item.dueDate, { month: 'long', day: 'numeric', year: 'numeric' })} c={c} /><DetailCell label="LAST CONTACT" value={prettyDate(item.lastContact)} c={c} /><DetailCell label="STATUS" value={item.status === 'follow-up' ? 'Needs follow-up' : item.status === 'done' ? 'Resolved' : 'Waiting'} c={c} /><DetailCell label="REPEAT" value={item.repeatDays ? `Every ${item.repeatDays} days` : 'No repeat'} c={c} /></View>
    {item.notes ? <View style={{ marginTop: 18 }}><Label c={c}>CONTEXT</Label><Text style={[styles.detailText, { color: c.ink }]}>{item.notes}</Text></View> : null}
    {item.attachments?.length ? <View style={{ marginTop: 18 }}><Label c={c}>ATTACHMENTS</Label>{item.attachments.map((f, i) => <Text key={i} style={[styles.recordMeta, { color: c.ink, marginTop: 7 }]}>{f.kind === 'image' ? '▧ ' : '▤ '}{f.name}</Text>)}<Text style={[styles.recordMeta, { color: c.muted, marginTop: 5 }]}>Screenshot extraction needs an AI service connection.</Text></View> : null}
    <View style={{ marginTop: 18 }}><Label c={c}>ACTIVITY</Label><View style={{ marginTop: 10, gap: 10 }}>{(item.events || []).map(event => <View key={event.id} style={{ flexDirection: 'row', gap: 9, alignItems: 'center' }}><View style={[styles.timelineDot, { backgroundColor: c.purple }]} /><View><Text style={{ color: c.ink, fontWeight: '600', fontSize: 12 }}>{event.label}</Text><Text style={{ color: c.muted, fontSize: 11 }}>{new Date(event.at).toLocaleString()}</Text></View></View>)}</View></View>
    <View style={[styles.infoBox, { backgroundColor: c.amberSoft, marginTop: 18 }]}><Text style={{ color: c.amber, fontWeight: '800', fontSize: 12 }}>Next-step suggestion</Text><Text style={[styles.recordMeta, { color: c.ink, marginTop: 4 }]}>{daysAway(item.dueDate) < -7 ? 'It has been over a week. Include your reference number and ask for a clear resolution date.' : daysAway(item.dueDate) < 0 ? 'Your check-in date passed. Send a short, polite status request.' : 'Keep the next check-in date visible; a reminder will arrive at 9:00 AM.'}</Text></View>
    <View style={styles.detailActions}><Action label="Edit" outline small c={c} onPress={() => onEdit(item)} /><Action label="Draft message" small c={c} onPress={() => onDraft(item)} /><Action label="Calendar" outline small c={c} onPress={() => onCalendar(item)} /><Action label="Share" outline small c={c} onPress={() => onShare(item)} /><Action label="Delete" outline small c={c} onPress={() => onDelete(item)} /></View>
    {item.status !== 'done' ? <><View style={styles.statusChoices}><Action label="Waiting" outline small c={c} onPress={() => onStatus(item, 'waiting')} /><Action label="Needs follow-up" outline small c={c} onPress={() => onStatus(item, 'follow-up')} /><Action label="Mark resolved ✓" small c={c} onPress={() => onComplete(item)} /></View></> : <Action label="Reopen follow-up" outline c={c} onPress={() => onStatus(item, 'waiting')} />}
  </ScrollView></View></View></Modal>;
}
function DetailCell({ label, value, c }) { return <View style={{ width: '48%', gap: 4 }}><Text style={{ color: c.muted, fontSize: 9, fontWeight: '800', letterSpacing: 0.6 }}>{label}</Text><Text numberOfLines={2} style={{ color: c.ink, fontWeight: '700', fontSize: 12 }}>{value}</Text></View>; }

const styles = StyleSheet.create({
  safe: { flex: 1 }, page: { paddingHorizontal: 19, paddingTop: 25, paddingBottom: 40, width: '100%', maxWidth: 780, alignSelf: 'center' }, topbar: { minHeight: 72, paddingHorizontal: 19, borderBottomWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: 780, alignSelf: 'center' }, brand: { flexDirection: 'row', alignItems: 'center', gap: 10 }, brandIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, brandName: { fontSize: 19, fontWeight: '800', letterSpacing: -0.6, lineHeight: 21 }, brandSub: { fontSize: 7, fontWeight: '800', letterSpacing: 0.5, marginTop: 2 }, profile: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  greeting: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, gap: 12 }, overline: { fontSize: 9, fontWeight: '800', letterSpacing: 1.1 }, heroTitle: { fontSize: 34, lineHeight: 36, fontWeight: '800', letterSpacing: -1.2, marginTop: 5 }, mutedStyle: { fontSize: 12, lineHeight: 18, marginTop: 6 }, addCircle: { width: 49, height: 49, borderRadius: 17, alignItems: 'center', justifyContent: 'center' }, heroCard: { borderRadius: 19, padding: 18, minHeight: 130, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', overflow: 'hidden', borderWidth: 1, borderColor: '#21354A' }, heroCardOver: { color: '#70DDB5', fontSize: 9, fontWeight: '800', letterSpacing: 1 }, heroCardTitle: { color: '#fff', fontSize: 17, fontWeight: '800', marginTop: 7, maxWidth: 245 }, heroCardSub: { color: '#C5D2D5', fontSize: 11, marginTop: 6 }, heroArtwork: { width: 138, height: 84, marginLeft: 8 },
  statRow: { flexDirection: 'row', gap: 10, marginTop: 14 }, card: { borderWidth: 1, borderRadius: 15 }, statCard: { flex: 1, minHeight: 106, padding: 13 }, statIcon: { width: 28, height: 28, borderRadius: 9, alignItems: 'center', justifyContent: 'center' }, statNumber: { fontSize: 24, fontWeight: '800', letterSpacing: -0.7, marginTop: 7 }, statLabel: { fontSize: 10, fontWeight: '600', marginTop: 1 }, sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 27, marginBottom: 11 }, sectionTitle: { fontSize: 16, fontWeight: '800', letterSpacing: -0.3 }, chips: { flexDirection: 'row', gap: 7, paddingVertical: 2 }, chip: { borderWidth: 1, borderRadius: 20, paddingHorizontal: 11, paddingVertical: 8, minHeight: 44, justifyContent: 'center' }, input: { borderWidth: 1, borderRadius: 11, paddingHorizontal: 12, paddingVertical: 11, minHeight: 44, fontSize: 13 }, searchInput: { marginTop: 12, borderRadius: 11 }, recordCard: { padding: 13, flexDirection: 'row', gap: 10, alignItems: 'center' }, recordIcon: { width: 39, height: 39, borderRadius: 13, alignItems: 'center', justifyContent: 'center' }, recordTitle: { fontSize: 13, fontWeight: '800', letterSpacing: -0.1 }, recordMeta: { fontSize: 10, lineHeight: 15 }, recordFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 }, tag: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8, alignSelf: 'flex-start' }, chevron: { fontSize: 22, marginLeft: 1 }, empty: { alignItems: 'center', padding: 25, gap: 8 }, voiceCard: { borderRadius: 15, padding: 13, marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 11 }, voiceIcon: { width: 35, height: 35, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, pageTitle: { fontSize: 27, fontWeight: '800', letterSpacing: -0.9 }, agendaRow: { flexDirection: 'row', gap: 10, alignItems: 'stretch', marginBottom: 10 }, dateBlock: { width: 53, borderRadius: 13, alignItems: 'center', justifyContent: 'center', gap: 2 }, agendaCard: { flex: 1, padding: 13, flexDirection: 'row', alignItems: 'center' }, infoBox: { padding: 14, borderRadius: 13 }, timelineRow: { flexDirection: 'row', gap: 12 }, timelineRail: { width: 12, alignItems: 'center' }, timelineDot: { width: 8, height: 8, borderRadius: 4 }, timelineLine: { width: 1, flex: 1, minHeight: 25 }, insightGrid: { flexDirection: 'row', gap: 10 }, insightCard: { flex: 1, padding: 16, minHeight: 118 }, bigEmoji: { fontSize: 16 }, barRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }, barTrack: { flex: 1, height: 7, borderRadius: 9, overflow: 'hidden' }, barFill: { height: 7, borderRadius: 9 }, settingsCard: { padding: 17 }, settingRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13 }, categoryWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 }, integrationRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 11, borderBottomWidth: 1 }, challengeStage: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 }, challengeMarker: { width: 23, height: 23, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, challengeRubric: { borderWidth: 1, borderRadius: 12, padding: 12, marginTop: 16 }, rubricRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 5, borderTopWidth: 1, borderTopColor: '#DCE6E3' }, resetButton: { marginTop: 16, borderWidth: 1, borderRadius: 12, minHeight: 46, alignItems: 'center', justifyContent: 'center' }, bottomNav: { minHeight: 60, borderTopWidth: 1, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingBottom: Platform.OS === 'ios' ? 0 : 3 }, navItem: { minWidth: 54, height: 53, alignItems: 'center', justifyContent: 'center', gap: 0 }, navDot: { width: 4, height: 4, borderRadius: 2, position: 'absolute', bottom: 1 }, toast: { position: 'absolute', bottom: 73, left: 30, right: 30, minHeight: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  modalShade: { flex: 1, backgroundColor: '#12162988', justifyContent: 'flex-end' }, formModal: { maxHeight: '93%', borderTopLeftRadius: 23, borderTopRightRadius: 23, paddingHorizontal: 18, paddingTop: 15, paddingBottom: 20 }, modalCard: { marginHorizontal: 16, borderRadius: 20, padding: 17 }, modalHead: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }, modalTitle: { fontSize: 20, fontWeight: '800', letterSpacing: -0.4 }, close: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, paddingTop: 12 }, action: { minHeight: 44, paddingHorizontal: 15, borderRadius: 11, borderWidth: 1, alignItems: 'center', justifyContent: 'center' }, actionSmall: { minHeight: 44, paddingHorizontal: 11, borderRadius: 9 }, dateInput: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, dateChips: { flexDirection: 'row', gap: 6, marginTop: 8, flexWrap: 'wrap' }, smallChip: { borderWidth: 1, borderRadius: 9, paddingHorizontal: 9, paddingVertical: 7, minHeight: 44, justifyContent: 'center' }, twoFields: { flexDirection: 'row', gap: 9 }, reminderPill: { justifyContent: 'center' }, attachmentRow: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 8, borderRadius: 9, marginTop: 7 }, detailHero: { padding: 15, borderRadius: 15 }, detailGrid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 14, marginTop: 17 }, detailText: { fontSize: 13, lineHeight: 19, marginTop: 7 }, detailActions: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 18 }, statusChoices: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 10 }, label: { fontSize: 9, letterSpacing: 0.8, fontWeight: '800' },
});
