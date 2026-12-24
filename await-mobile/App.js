import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert, Animated, Image, KeyboardAvoidingView, Linking, Modal, Platform, Pressable, ScrollView,
  Share, StyleSheet, Switch, Text, TextInput, View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { palettes } from './src/theme';
import { useRouter } from 'expo-router';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Storage from './src/lib/storage';
import { prepareAttachment, downloadAttachment } from './src/lib/attachments';
import recurrence from './src/lib/recurrence';
import startupStorage from './src/lib/startup-storage';
import appearance from './src/lib/appearance';
import legacySamples from './src/lib/legacy-samples';
import { deleteLocalAccount } from './src/lib/auth';
import reminderController from './src/lib/reminder-controller';
import messages from './src/lib/follow-up-message';
import backup from './src/lib/workspace-backup';
import pwaLaunch from './src/lib/pwa-launch';
import { portableRecords, saveBackup, readBackupFile, materializeRecords } from './src/lib/backup-io';
import MessageComposer from './src/components/MessageComposer';
import * as Notifications from 'expo-notifications';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import * as Calendar from 'expo-calendar';
import DateTimePicker from '@react-native-community/datetimepicker';
import WelcomeScreen from './src/components/WelcomeScreen';
import InstallApp from './src/components/InstallApp';
import DeviceReminderCheck from './src/components/DeviceReminderCheck';
import StartupScreen from './src/components/StartupScreen';
import SoftReveal from './src/components/SoftReveal';
import { useFonts } from 'expo-font';
import { BrandMark, editorial, Icon, PageHeading, EmptyPanel, PillButton, SummaryBackdrop, DotMark } from './src/components/EditorialUI';

// Keep the launch gate out of subsequent route changes in this app session.
let startupDismissedForSession = false;
let nativeRemindersRestoredForSession = false;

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
const prettyDate = (value, options = { month: 'short', day: 'numeric' }) => messages.validDate(value) ? new Date(`${value}T12:00:00`).toLocaleDateString(undefined, options) : value || 'No date';
const daysAway = value => Math.round((new Date(`${value}T12:00:00`).getTime() - new Date(`${dateOnly()}T12:00:00`).getTime()) / 86400000);
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({ handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }) });
}
const remindersController = reminderController.createReminderController({
  list: () => Notifications.getAllScheduledNotificationsAsync(),
  cancel: id => Notifications.cancelScheduledNotificationAsync(id),
  permission: async (request = true) => {
    const current = await Notifications.getPermissionsAsync();
    if (current.granted || !request) return current.granted;
    return (await Notifications.requestPermissionsAsync()).granted;
  },
  schedule: (item, when) => Notifications.scheduleNotificationAsync({
    content: { title: 'Await: time for a follow-up', body: item.title, data: { itemId: item.id }, sound: false },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: when, channelId: 'followups' },
  }),
});

function Label({ children, c }) { return <Text style={[styles.label, { color: c.muted }]}>{children}</Text>; }
function Tag({ children, bg, color }) { return <View style={[styles.tag, { backgroundColor: bg }]}><Text style={{ color, fontSize: 11, fontWeight: '700' }}>{children}</Text></View>; }
function Action({ label, onPress, c, outline = false, small = false }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [styles.action, small && styles.actionSmall, { borderRadius: 15, backgroundColor: outline ? c.card : c.accent, borderColor: outline ? c.line : c.accent, opacity: pressed ? 0.78 : 1 }]}><Text style={{ color: outline ? c.ink : c.buttonInk, fontSize: small ? 12 : 14, fontWeight: '700' }}>{label}</Text></Pressable>;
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
  const [fontsLoaded, fontError] = useFonts({ InstrumentSerif: require('./assets/fonts/InstrumentSerif-Regular.ttf') });
  return <SafeAreaProvider>
    {!fontsLoaded && !fontError
      ? <StartupScreen progress={10} />
      : <AwaitApp initialTab={initialTab} />}
  </SafeAreaProvider>;
}

function AwaitApp({ initialTab }) {
  const [records, setRecords] = useState([]);
  const [categories, setCategories] = useState(CATEGORIES);
  const [loaded, setLoaded] = useState(false);
  const [startupDismissed, setStartupDismissed] = useState(() => startupDismissedForSession);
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
  const [sampleDraft, setSampleDraft] = useState(null);
  const [prefill, setPrefill] = useState(null);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const initialLaunchHandled = useRef(false);
  const launchBusy = useRef(false);
  const consumedShares = useRef(new Set());
  const [selected, setSelected] = useState(null);
  const [draftItem, setDraftItem] = useState(null);
  const [pendingBackup, setPendingBackup] = useState(null);
  const [backupBusy, setBackupBusy] = useState(false);
  const [backupError, setBackupError] = useState('');
  const [contactItem, setContactItem] = useState(null);
  const [contactNote, setContactNote] = useState('');
  const [toast, setToast] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [privacyExpanded, setPrivacyExpanded] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [challengeExpanded, setChallengeExpanded] = useState(false);
  const c = palettes[dark ? 'dark' : 'light'];
  const [newCat, setNewCat] = useState('');

  function showToast(text) { setToast(text); setTimeout(() => setToast(''), 2200); }
  function navigateTo(name) { if (name !== tab) router.replace(name === 'Home' ? '/' : `/${name.toLowerCase()}`); }

  useEffect(() => {
    if (Platform.OS !== 'web' || !loaded || !hasEntered || !startupDismissed) return;
    const manifestLink = document.querySelector('link[rel="manifest"]');
    if (!manifestLink) return;
    const scope = new URL('.', manifestLink.href).pathname;
    let active = true;
    async function handleLaunch(params) {
      const incoming = params.targetURL ? pwaLaunch.parseLaunch(params.targetURL, window.location.origin, scope) : null;
      const files = params.files || [];
      if (!incoming && !files.length) return;
      if (incoming?.type === 'share' && consumedShares.current.has(incoming.token)) return;
      if (launchBusy.current || formOpen || selected || draftItem || contactItem || deleteTarget || deleteOpen || pendingBackup || noteOpen) {
        showToast('Finish the current dialog, then reopen the link or file.');
        return;
      }
      launchBusy.current = true;
      try {
        if (files.length) {
          if (files.length !== 1) throw new Error('Open one Await backup at a time.');
          const file = await files[0].getFile();
          if (file.size > backup.MAX_BACKUP_BYTES) throw new Error('Backup exceeds the 25 MB limit.');
          const parsed = backup.parseBackup(await file.text());
          if (active) { setBackupError(''); setPendingBackup(parsed); }
        } else if (incoming?.type === 'navigate') {
          if (incoming.name !== tab) router.replace('/' + incoming.name.toLowerCase());
        } else if (incoming?.type === 'note') {
          setNoteText(''); setNoteOpen(true);
        } else if (incoming?.type === 'share') {
          consumedShares.current.add(incoming.token);
          const shared = await pwaLaunch.takeShare(incoming.token);
          if (!shared) throw new Error('This shared draft has expired or was already opened.');
          const attachments = await Promise.all(shared.files.map(f => prepareAttachment({ file: f.file }, f.name, f.kind)));
          const text = shared.text || '';
          setPrefill({ title: (text.split('\n')[0] || attachments[0]?.name || 'Shared follow-up').slice(0, 90), notes: text, attachments });
          setEditing(null); setSampleDraft(null); setFormOpen(true);
        }
      } catch (error) {
        if (active) showToast(error.message || 'Could not open this item locally.');
      } finally { launchBusy.current = false; }
    }
    if (!initialLaunchHandled.current) {
      initialLaunchHandled.current = true;
      const current = new URL(window.location.href);
      if (pwaLaunch.parseLaunch(current.href, window.location.origin, scope) && current.search) {
        const targetURL = current.href;
        window.history.replaceState(window.history.state, '', current.pathname);
        handleLaunch({ targetURL });
      }
    }
    if (window.launchQueue?.setConsumer) window.launchQueue.setConsumer(params => { if (active) handleLaunch(params); });
    return () => { active = false; };
  }, [loaded, hasEntered, startupDismissed, tab, router, formOpen, selected, draftItem,
    contactItem, deleteTarget, deleteOpen, pendingBackup, noteOpen]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const snapshot = await startupStorage.loadSnapshot(
          Storage,
          [STORE_KEY, CATEGORY_KEY, PREFERENCES_KEY, ONBOARDING_KEY],
          { records: [], categories: CATEGORIES },
        );
        if (Platform.OS === 'android') {
          try {
            await Notifications.setNotificationChannelAsync('followups', { name: 'Follow-up reminders', importance: 5 });
          } catch { /* Notifications can be unavailable in some preview clients. */ }
        }
        if (!active) return;
        const savedRecords = legacySamples.removeUntouchedSamples(snapshot.records);
        if (Platform.OS !== 'web' && !nativeRemindersRestoredForSession) {
          nativeRemindersRestoredForSession = true;
          // Android can remove alarms on force stop while retaining Expo's
          // schedule records. Rearm future alarms without prompting for permission.
          Promise.all(savedRecords.map(item => remindersController.restore(item, snapshot.preferences.reminders !== false, Platform.OS === 'android')))
            .catch(() => showToast('Some device reminders could not be restored. Check notification settings.'));
        }
        setRecords(savedRecords);
        setCategories(snapshot.categories);
        setHasEntered(snapshot.entered);
        setDark(appearance.resolveDarkAppearance(snapshot.preferences));
        setReminders(snapshot.preferences.reminders !== false);
        setOnboardingReady(true);
        setLoaded(true);
      } catch {
        if (active) setStartupError(true);
        return;
      }
    })();
    return () => { active = false; };
  }, [loadAttempt]);

  useEffect(() => {
    if (!loaded) return;
    Storage.setItem(STORE_KEY, JSON.stringify(records)).then(() => {
      if (Platform.OS === 'web' && navigator.serviceWorker?.controller) {
        navigator.serviceWorker.controller.postMessage({ type: 'await-records-updated' });
      }
    }).catch(() => showToast('Could not save locally'));
  }, [records, loaded]);
  useEffect(() => { if (loaded) Storage.setItem(CATEGORY_KEY, JSON.stringify(categories)).catch(() => {}); }, [categories, loaded]);
  useEffect(() => { if (loaded) Storage.setItem(PREFERENCES_KEY, JSON.stringify({ dark, reminders, themeVersion: appearance.THEME_VERSION })).catch(() => {}); }, [dark, reminders, loaded]);
  async function continueLocally() {
    await Storage.setItem(ONBOARDING_KEY, 'true');
    setHasEntered(true);
  }
  async function deleteAccountAndWorkspace() {
    if (deleting) return;
    setDeleting(true);
    setDeleteError('');
    try {
      if (Platform.OS !== 'web') {
        const scheduled = await Notifications.getAllScheduledNotificationsAsync();
        await Promise.all(scheduled.filter(n => records.some(r => r.id === n.content?.data?.itemId))
          .map(n => Notifications.cancelScheduledNotificationAsync(n.identifier)));
      }
      await Promise.all([STORE_KEY, CATEGORY_KEY, PREFERENCES_KEY, ONBOARDING_KEY].map(key => Storage.removeItem(key)));
      await deleteLocalAccount();
      setRecords([]);
      setCategories(CATEGORIES);
      setDark(false);
      setReminders(true);
      setHasEntered(false);
      setDeleteOpen(false);
      router.replace('/');
    } catch {
      setDeleteError('Could not finish deleting local data. Please try again.');
    } finally {
      setDeleting(false);
    }
  }
  const openCount = records.filter(r => r.status !== 'done').length;
  const dueCount = records.filter(r => r.status !== 'done' && daysAway(r.dueDate) <= 0).length;
  const doneCount = records.filter(r => r.status === 'done').length;
  const visibleRecords = useMemo(() => records.filter(r => {
    const filterMatch = filter === 'All' || (filter === 'Overdue' && r.status !== 'done' && daysAway(r.dueDate) < 0) || (filter === 'Due soon' && r.status !== 'done' && daysAway(r.dueDate) <= 3) || (filter === 'Pending' && r.status !== 'done') || (filter === 'Waiting' && r.status !== 'done') || (filter === 'Done' && r.status === 'done') || (filter === 'Completed' && r.status === 'done') || r.category === filter;
    const hay = `${r.title} ${r.contact} ${r.category} ${r.notes} ${(r.events || []).map(event => event.note || '').join(' ')}`.toLowerCase();
    return filterMatch && (!query || hay.includes(query.toLowerCase()));
  }).sort((a, b) => a.dueDate.localeCompare(b.dueDate)), [records, filter, query]);

  const addEvent = (item, label) => ({ ...item, events: [{ id: uid(), label, at: Date.now() }, ...(item.events || [])] });
  function logContact(item) {
    setSelected(null);
    setContactNote('');
    setContactItem(item);
  }
  function saveContact() {
    if (!contactItem || !contactNote.trim()) return;
    const event = { id: uid(), label: 'Contact logged', note: contactNote.trim(), at: Date.now() };
    setRecords(prev => prev.map(item => item.id === contactItem.id
      ? { ...item, lastContact: dateOnly(), events: [event, ...(item.events || [])] } : item));
    setContactItem(null);
    setContactNote('');
    showToast('Contact logged');
  }
  async function cancelReminder(itemId) {
    if (Platform.OS === 'web') return;
    try {
      await remindersController.cancel(itemId);
    } catch { showToast('Could not cancel the device reminder. Check notification settings.'); }
  }
  async function scheduleReminder(item, force = false) {
    if (Platform.OS === 'web' || item.isSample) return false;
    try {
      const result = await remindersController.schedule(item, reminders || force);
      if (result === 'denied') {
        showToast('Reminder saved. Allow notifications in device settings to receive alerts.');
        return false;
      }
      return result === 'scheduled';
    } catch { showToast('Follow-up saved, but the device reminder could not be scheduled. Check notification permission and try again.'); return false; }
  }
  function startNew() { setEditing(null); setSampleDraft(null); setPrefill(null); setFormOpen(true); }
  function startSample() {
    setPrefill(null);
    setEditing(null);
    setSampleDraft({
      title: 'Laptop repair estimate', category: 'Repair', contact: 'Example repair shop',
      notes: 'The shop promised an estimate before ordering the part.',
      dueDate: addDays(dateOnly(), 3), lastContact: dateOnly(), progress: 10, repeatDays: 0,
    });
    setFormOpen(true);
  }
  function startEdit(item) { setSelected(null); setSampleDraft(null); setPrefill(null); setEditing(item); setFormOpen(true); }
  function saveRecord(value) {
    const existing = editing;
    const item = { ...value, ...(existing?.isSample || sampleDraft ? { isSample: true } : {}), id: existing?.id || uid(), createdAt: existing?.createdAt || Date.now(), events: addEvent({ events: existing?.events || [] }, existing ? 'Details updated' : 'Follow-up added').events };
    setRecords(prev => existing ? prev.map(x => x.id === existing.id ? item : x) : [item, ...prev]);
    setFormOpen(false); setEditing(null); setSampleDraft(null); setPrefill(null);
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
    else if (item.status === 'done') scheduleReminder({ ...item, status });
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
    setSelected(null);
    setDeleteTarget(item);
  }
  function confirmDeleteItem() {
    if (!deleteTarget) return;
    cancelReminder(deleteTarget.id);
    setRecords(prev => prev.filter(x => x.id !== deleteTarget.id));
    setDeleteTarget(null);
    showToast('Follow-up deleted');
  }
  function makeDraft(item) {
    setSelected(null);
    setDraftItem(item);
  }
  function logSentMessage({ draft, tone, sentDate, nextDate }) {
    try {
      const event = messages.sentEvent(draft, tone, sentDate, nextDate, uid(), Date.now());
      const current = records.find(item => item.id === draftItem?.id);
      if (!current) { showToast('Follow-up no longer exists'); setDraftItem(null); return; }
      const updated = { ...current, lastContact: sentDate, dueDate: nextDate, events: [event, ...(current.events || [])] };
      setRecords(prev => prev.map(item => item.id === updated.id ? updated : item));
      scheduleReminder(updated);
      setDraftItem(null);
      showToast('Sent message logged and next check-in updated');
    } catch (error) { showToast(error.message); }
  }
  async function exportData() {
    if (backupBusy) return;
    setBackupBusy(true); setBackupError('');
    try {
      const portable = await portableRecords(records);
      const text = JSON.stringify(backup.createBackup(portable, categories), null, 2);
      if (text.length > backup.MAX_BACKUP_BYTES) throw new Error('Backup exceeds the 25 MB limit.');
      await saveBackup(text, 'await-backup-' + dateOnly() + '.json');
      showToast('Backup prepared');
    } catch (error) { setBackupError(error.message || 'Could not export the backup.'); }
    finally { setBackupBusy(false); }
  }
  async function selectBackup() {
    if (backupBusy) return;
    setBackupBusy(true); setBackupError('');
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: '*/*', copyToCacheDirectory: true, multiple: false });
      if (!result.canceled) setPendingBackup(backup.parseBackup(await readBackupFile(result.assets[0])));
    } catch (error) { setBackupError(error.message || 'Could not read the backup.'); }
    finally { setBackupBusy(false); }
  }
  async function restoreData() {
    if (!pendingBackup || backupBusy) return;
    setBackupBusy(true); setBackupError('');
    try {
      const portable = await portableRecords(records);
      const merged = backup.mergeBackup(portable, categories, pendingBackup, uid);
      const added = await materializeRecords(merged.records.slice(records.length));
      const nextRecords = [...records, ...added];
      // Commit before updating the visible state. Existing records are never replaced.
      await Storage.setItem(CATEGORY_KEY, JSON.stringify(merged.categories));
      await Storage.setItem(STORE_KEY, JSON.stringify(nextRecords));
      setCategories(merged.categories); setRecords(nextRecords); setPendingBackup(null);
      showToast('Restored ' + merged.added + ' follow-ups · ' + merged.skipped + ' already present');
      if (Platform.OS !== 'web') added.forEach(item => { if (item.status !== 'done') scheduleReminder(item); });
    } catch (error) { setBackupError(error.message || 'Restore failed. Existing follow-ups were kept.'); }
    finally { setBackupBusy(false); }
  }
  async function attachDocument() {
    try { const result = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true, multiple: false }); if (!result.canceled) return await prepareAttachment(result.assets[0], result.assets[0].name, 'document'); } catch { showToast('Could not read the selected document'); }
    return null;
  }
  async function attachScreenshot() {
    try { const permission = await ImagePicker.requestMediaLibraryPermissionsAsync(); if (!permission.granted) { Alert.alert('Photo access needed', 'Allow photo access to choose a screenshot.'); return null; } const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 }); if (!result.canceled) return await prepareAttachment(result.assets[0], result.assets[0].fileName || `Screenshot ${new Date().toLocaleDateString()}.jpg`, 'image'); } catch { showToast('Could not read the selected image'); }
    return null;
  }
  async function addToCalendar(item) {
    if (Platform.OS === 'web') { showToast('Calendar integration requires a mobile development build.'); return; }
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
    return { text: prettyDate(item.dueDate), bg: c.accentSoft, color: c.accent };
  }

  function recordCard(item) {
    const due = dueText(item);
    return <Pressable accessibilityRole="button" onPress={() => setSelected(item)} style={({ pressed }) => [cardStyle, styles.recordCard, { opacity: pressed ? 0.84 : 1 }]}>
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[styles.recordIcon, { backgroundColor: c.accentSoft }]}><Text style={{ color: c.accent, fontSize: 18, fontWeight: '700' }}>{ICONS[item.category] || '◌'}</Text></View>
      <View style={{ flex: 1, gap: 5 }}>
        <Text numberOfLines={1} style={[styles.recordTitle, { color: c.ink }]}>{item.title}{item.isSample || legacySamples.isLegacySampleId(item.id) ? ' · Sample' : ''}</Text>
        <Text numberOfLines={1} style={[styles.recordMeta, { color: c.muted }]}>{item.contact || item.category}{item.lastContact ? ` · Last contact ${prettyDate(item.lastContact)}` : ''}</Text>
        <View style={styles.recordFooter}><Tag bg={due.bg} color={due.color}>{due.text}</Tag><Text style={[styles.recordMeta, { color: c.muted }]}>{item.category} · {item.progress || 0}%</Text></View>
      </View>
      <Text style={[styles.chevron, { color: c.muted }]}>›</Text>
    </Pressable>;
  }

  function HomeScreen() {
    const overdue = records.filter(r => r.status !== 'done' && daysAway(r.dueDate) < 0).length;
    const today = records.filter(r => r.status !== 'done' && daysAway(r.dueDate) === 0).length;
    const next = records.filter(r => r.status !== 'done').sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 3);
    const sample = records.find(r => r.isSample);
    return <>
      <PageHeading c={c} eyebrow="YOUR WORKSPACE" title="Dashboard" />
      <View style={styles.summary}>
        <SummaryBackdrop dark={dark} />
        <View style={styles.summaryTop}>
          <View style={{ gap: 4 }}>
            <Text style={{ color: c.heroMuted, fontSize: 11, fontWeight: '600', letterSpacing: 1.6 }}>FOLLOW-UP OVERVIEW</Text>
            <Text accessibilityRole="header" style={{ color: c.heroInk, fontFamily: 'InstrumentSerif', fontSize: 32, fontWeight: '400' }}>Waiting on others</Text>
          </View>
          <DotMark color={c.heroAccent} />
        </View>
        <View style={styles.summaryBottom}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8 }}>
            <Text style={{ color: c.heroInk, fontSize: 72, lineHeight: 80, fontWeight: '500', letterSpacing: -3 }}>{openCount}</Text>
            <Text style={{ color: c.heroMuted, fontSize: 16 }}>open items</Text>
          </View>
        </View>
        <View style={styles.summaryStats}>
            {[[overdue, 'Overdue'], [today, 'Due today'], [doneCount, 'Done']].map(([n, label]) => <View key={label} style={{ gap: 4 }}>
              <Text style={{ color: c.heroMuted, fontSize: 14 }}>{label}</Text>
              <Text style={{ color: c.heroInk, fontSize: 21, fontWeight: '600' }}>{n}</Text>
            </View>)}
        </View>
      </View>
      <View style={{ marginTop: 30 }}>
        {records.length === 0 ? <EmptyPanel c={c} title="Start your first follow-up." action={<View style={{ marginTop: 10, gap: 8, alignItems: 'flex-start' }}><PillButton c={c} label="Add your first follow-up" onPress={startNew} /><Action c={c} label="Try a sample follow-up" outline onPress={startSample} /></View>}>
          Add a real wait or try a fictional repair example. Open its history and mark it resolved to see the full flow.
        </EmptyPanel> : <View style={{ gap: 16 }}>
          <PillButton c={c} label="New follow-up" onPress={startNew} />
          <View style={styles.dashboardSectionHead}>
            <Text accessibilityRole="header" style={[styles.sectionHeading, { color: c.ink }]}>Next check-ins</Text>
            <Pressable accessibilityRole="button" onPress={() => navigateTo('Trackers')} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text style={{ color: c.accent, fontSize: 14, fontWeight: '600' }}>View all ›</Text>
            </Pressable>
          </View>
          {next.length ? <View style={{ gap: 10 }}>{next.map(item => <View key={item.id}>{recordCard(item)}</View>)}</View>
            : <EmptyPanel c={c} title="All caught up.">Your resolved follow-ups are available in Trackers.</EmptyPanel>}
        </View>}
        {sample && <View style={[styles.infoBox, { backgroundColor: c.accentSoft, marginTop: 16, gap: 8 }]}>
          <Text accessibilityRole="header" style={{ color: c.ink, fontWeight: '700' }}>Sample walkthrough</Text>
          <Text style={{ color: c.muted }}>{sample.status === 'done' ? 'Open the sample to review its history. You can delete it from the details.' : 'Open the sample, review its history, try a draft message, then mark it resolved. Samples do not schedule alerts.'}</Text>
          <Action c={c} outline label="Open sample details" onPress={() => setSelected(sample)} />
        </View>}
      </View>
    </>;
  }

  function TrackersScreen() {
    return <>
      <PageHeading c={c} eyebrow="EVERYTHING IN ONE PLACE" title="Trackers" action={<View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {Platform.OS === 'web' && <Action label="Quick note" outline c={c} onPress={() => { setNoteText(''); setNoteOpen(true); }} />}
        <PillButton c={c} label="New follow-up" onPress={startNew} />
      </View>} />
      <View style={[styles.searchBox, { borderColor: c.line }]}>
        <Icon name="search" color={c.muted} size={22} />
        <TextInput accessibilityLabel="Search follow-ups" value={query} onChangeText={setQuery} placeholder="Search titles, people, notes" placeholderTextColor={c.muted} style={{ flex: 1, color: c.ink, fontSize: 16, paddingVertical: 10 }} />
      </View>
      <View style={[styles.chips, { flexWrap: 'wrap', marginTop: 12, marginBottom: 22 }]}>
        {['All', 'Pending', 'Overdue', 'Done'].map(x => <Pressable key={x} accessibilityRole="button" accessibilityLabel={`Filter: ${x}`} accessibilityState={{ selected: filter === x }} onPress={() => setFilter(x)} style={[styles.filterPill, { borderColor: filter === x ? c.button : c.line, backgroundColor: filter === x ? c.button : 'transparent' }]}>
          <Text style={{ color: filter === x ? c.buttonInk : c.muted, fontSize: 14, fontWeight: '500' }}>{x}</Text>
        </Pressable>)}
      </View>
      {visibleRecords.length ? <View style={{ gap: 10 }}>{visibleRecords.map(item => <View key={item.id}>{recordCard(item)}</View>)}</View>
        : <EmptyPanel c={c} title={records.length || query ? 'No matching trackers.' : 'No trackers yet.'}>Add the first thing you’re waiting on and Await will keep an eye on it.</EmptyPanel>}
    </>;
  }

  function AgendaScreen() {
    const upcoming = records.filter(r => r.status !== 'done').sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    const groups = [
      ['Overdue', upcoming.filter(item => daysAway(item.dueDate) < 0)],
      ['Today', upcoming.filter(item => daysAway(item.dueDate) === 0)],
      ['Tomorrow', upcoming.filter(item => daysAway(item.dueDate) === 1)],
      ['Later', upcoming.filter(item => daysAway(item.dueDate) > 1)],
    ];
    return <>
      <PageHeading c={c} eyebrow="WHAT’S NEXT" title="Agenda" subtitle="Your upcoming check-ins, grouped by when they land." />
      {upcoming.length ? groups.filter(([, items]) => items.length).map(([label, items]) => <View key={label} style={{ gap: 10, marginBottom: 20 }}>
        <Text style={[editorial.eyebrow, { color: c.muted }]}>{label.toUpperCase()}</Text>
        {items.map(item => <View key={item.id}>{recordCard(item)}</View>)}
      </View>) : <EmptyPanel c={c} title="Nothing scheduled.">When you add a follow-up with a date, it shows up here.</EmptyPanel>}
    </>;
  }

  function ActivityScreen() {
    const events = records.flatMap(item => (item.events || []).map(event => ({ ...event, title: item.title, category: item.category }))).sort((a, b) => b.at - a.at);
    return <><PageHeading c={c} eyebrow="YOUR HISTORY" title="Activity" subtitle="A timeline of every loop you’ve touched." />
      <View style={[cardStyle, { padding: 18 }]}>{events.length ? events.map((event, index) => <View key={event.id} style={styles.timelineRow}><View style={styles.timelineRail}><View style={[styles.timelineDot, { backgroundColor: c.accent }]} />{index < events.length - 1 && <View style={[styles.timelineLine, { backgroundColor: c.line }]} />}</View><View style={{ flex: 1, paddingBottom: 17 }}><Text style={{ color: c.ink, fontWeight: '700' }}>{event.label}</Text>{event.note ? <Text style={[styles.recordMeta, { color: c.ink, marginTop: 3 }]}>{event.note}</Text> : null}<Text numberOfLines={1} style={[styles.recordMeta, { color: c.muted, marginTop: 2 }]}>{event.title} · {event.category}</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 3 }]}>{new Date(event.at).toLocaleString()}</Text></View></View>) : <Text style={mutedStyle}>Your activity will appear here.</Text>}</View>
    </>;
  }

  function InsightsScreen() {
    const resolvedRate = records.length ? Math.round((doneCount / records.length) * 100) : 0;
    const byCategory = categories.map(name => ({ name, count: records.filter(r => r.category === name).length })).filter(x => x.count).sort((a, b) => b.count - a.count);
    const oldest = records.filter(r => r.status !== 'done').sort((a, b) => a.createdAt - b.createdAt)[0];
    if (!records.length) return <>
      <PageHeading c={c} eyebrow="THE BIGGER PICTURE" title="Insights" subtitle="A quick read on how much you’re carrying and how much you’ve cleared." />
      <EmptyPanel c={c} title="Nothing to measure yet.">Add a couple of follow-ups and your patterns will show up here.</EmptyPanel>
    </>;
    return <>
      <PageHeading c={c} eyebrow="THE BIGGER PICTURE" title="Insights" subtitle="A quick read on how much you’re carrying and how much you’ve cleared." />
      <View style={styles.insightGrid}><View style={[cardStyle, styles.insightCard]}><Text style={[styles.bigEmoji, { color: c.accent }]}>◷</Text><Text style={[styles.statNumber, { color: c.ink }]}>{dueCount}</Text><Text style={[styles.statLabel, { color: c.muted }]}>Need attention now</Text></View><View style={[cardStyle, styles.insightCard]}><Text style={[styles.bigEmoji, { color: c.accent }]}>✓</Text><Text style={[styles.statNumber, { color: c.ink }]}>{resolvedRate}%</Text><Text style={[styles.statLabel, { color: c.muted }]}>Loops resolved</Text></View></View>
      <View style={[cardStyle, { padding: 18, marginTop: 14 }]}><Text style={[styles.sectionTitle, { color: c.ink, marginBottom: 14 }]}>By category</Text>{byCategory.length ? byCategory.map(x => <View key={x.name} style={styles.barRow}><Text style={[styles.recordMeta, { color: c.ink, width: 95 }]}>{x.name}</Text><View style={[styles.barTrack, { backgroundColor: c.line }]}><View style={[styles.barFill, { width: `${Math.max(8, x.count / Math.max(1, records.length) * 100)}%`, backgroundColor: c.accent }]} /></View><Text style={[styles.recordMeta, { color: c.muted, width: 20, textAlign: 'right' }]}>{x.count}</Text></View>) : <Text style={mutedStyle}>Add a few follow-ups to see your pattern.</Text>}</View>
      <View style={[styles.infoBox, { backgroundColor: c.amberSoft, marginTop: 14 }]}><Text style={{ fontWeight: '800', color: c.amber }}>Your oldest open loop</Text><Text style={[styles.recordTitle, { color: c.ink, marginTop: 4 }]}>{oldest?.title || 'Nothing waiting right now'}</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 4 }]}>{oldest ? `Added ${prettyDate(dateOnly(new Date(oldest.createdAt)), { month: 'long', day: 'numeric' })} · ${oldest.contact || oldest.category}` : 'Once you add a follow-up, it will show up here.'}</Text></View>
    </>;
  }

  function SettingsScreen() {
    const integration = (name, detail) => <View key={name} style={[styles.integrationRow, { borderBottomColor: c.line }]}><View style={{ flex: 1 }}><Text style={{ color: c.ink, fontWeight: '700' }}>{name}</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 3 }]}>{detail}</Text></View><Tag bg={name === 'Local message composer' ? c.greenSoft : c.amberSoft} color={name === 'Local message composer' ? c.green : c.amber}>{name === 'Local message composer' ? 'Available' : 'Not connected'}</Tag></View>;
    const stages = [
      { name: 'Understand', status: 'Evidence logged', detail: 'Five interviews came through the owner’s network. One outside-network comparison was reported. New independent interviews remain pending.' },
      { name: 'Plan', status: 'Feedback logged', detail: 'The dated roadmap and success targets are recorded. Two reviewers gave brief feedback; one flagged inconsistent web and mobile reminders. The app labels reminders as mobile-only.' },
      { name: 'Build', status: 'Built', detail: 'The local-first tracker supports capture, search, contact history, editable message drafts, resolution, recurrence and JSON backup. The web app stores records in IndexedDB and caches its app files for offline use.' },
      { name: 'Test', status: 'Tested', detail: '28 automated tests, lint, browser workflow and offline restart checks passed. One create/find session was observed and four were participant-reported. Native checks were reported in Expo Go.' },
      { name: 'Review', status: 'Reviewed', detail: 'Desk, keyboard and owner-reported screen-reader spot checks are recorded. Reviewer feedback informed platform-specific reminder copy; Formal accessibility certification is outside the challenge scope.' },
      { name: 'Document', status: 'Evidence complete', detail: 'GitHub documents setup, offline installation, local data, privacy, QA and release checks. The documentation review links the latest changes and records verification limits.' },
      { name: 'Ship', status: 'Live web', detail: 'Public source and GitHub Pages release are deployed; the live home screen was opened in a clean browser.' },
      { name: 'Automate', status: 'Delivery reported', detail: 'The owner reported receiving 9 AM QA alerts on both phones in Expo Go. Android preview and development APKs were built. Standalone device delivery and disable/re-enable checks remain pending.' },
    ];
    return <><PageHeading c={c} eyebrow="YOUR WORKSPACE" title="Settings" subtitle="Make Await feel like yours." />
      <InstallApp c={c} />
      <View style={[styles.infoBox, { backgroundColor: c.subCard, marginBottom: 14, gap: 9 }]}>
        <Text accessibilityRole="header" style={{ color: c.ink, fontWeight: '800' }}>Backup and restore</Text>
        <Text style={{ color: c.muted }}>Export follow-ups, attachments and categories as JSON. Account credentials are excluded. Keep the file private.</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Action label="Export JSON" c={c} onPress={exportData} />
          <Action label="Import JSON" outline c={c} onPress={selectBackup} />
        </View>
        {backupBusy && <Text style={{ color: c.muted }}>Working with backup…</Text>}
        {!!backupError && <Text accessibilityRole="alert" style={{ color: c.red }}>{backupError}</Text>}
      </View>
      <Pressable accessibilityRole="button" onPress={() => navigateTo('Activity')} style={[styles.infoBox, { backgroundColor: c.subCard, marginBottom: 14 }]}><Text style={{ color: c.ink, fontWeight: '700' }}>Activity timeline ›</Text><Text style={{ color: c.muted, marginTop: 4 }}>Review changes to your follow-ups.</Text></Pressable>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: challengeExpanded }} onPress={() => setChallengeExpanded(value => !value)} style={[styles.infoBox, { backgroundColor: c.subCard, marginBottom: 14 }]}>
        <Text style={{ color: c.ink, fontWeight: '700' }}>Build challenge evidence {challengeExpanded ? '⌃' : '›'}</Text>
        <Text style={{ color: c.muted, marginTop: 4 }}>Review the project’s lifecycle and submission notes.</Text>
      </Pressable>
      {challengeExpanded && <>
      <View style={[cardStyle, styles.settingsCard, { marginBottom: 14, borderColor: c.accent, borderWidth: 1 }]}><Text style={[styles.overline, { color: c.accent }]}>THE 1-MONTH BUILD CHALLENGE</Text><Text style={[styles.sectionTitle, { color: c.ink, marginTop: 7 }]}>Build evidence as you build the product</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 5, lineHeight: 17 }]}>The project was submitted on 17 December 2026. The organizer confirmed the original submitted evidence pack is locked. The public repository and live app have been improved since submission. Five owner-network interviews and one observed plus four reported create/find sessions are recorded. Independent research and standalone device checks remain pending.</Text><View style={{ marginTop: 17, gap: 12 }}>{stages.map((stage, i) => { const active = ['Minimum met', 'Target met', 'Evidence logged', 'Drafted', 'Built', 'Web checked', 'Web + iOS smoke', 'Reviewed', 'Updated', 'Live web', 'Implemented', 'Delivery reported', 'Feedback logged', 'Tested', 'Evidence complete'].includes(stage.status); return <View key={stage.name} style={styles.challengeStage}><View style={[styles.challengeMarker, { backgroundColor: active ? c.accent : c.line }]}><Text style={{ color: active ? '#fff' : c.muted, fontSize: 10, fontWeight: '800' }}>{i + 1}</Text></View><View style={{ flex: 1 }}><View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}><Text style={{ color: c.ink, fontWeight: '700', fontSize: 12 }}>{stage.name}</Text><Tag bg={active ? c.greenSoft : c.subCard} color={active ? c.green : c.muted}>{stage.status}</Tag></View><Text style={[styles.recordMeta, { color: c.muted, marginTop: 3 }]}>{stage.detail}</Text></View></View>; })}</View><View style={[styles.challengeRubric, { backgroundColor: c.subCard, borderColor: c.line }]}><Text style={{ color: c.ink, fontSize: 12, fontWeight: '800', marginBottom: 8 }}>Judging rubric · 100 points</Text>{[['Lifecycle coverage and depth', '30', 'Evidence complete', c.green], ['Codex capability use and fit', '25', 'Evidence complete', c.green], ['Model and reasoning-effort discipline', '20', 'Evidence complete', c.green], ['Working result and engineering craft', '15', 'Web evidence documented', c.green], ['Problem worth solving and originality', '10', 'Evidence documented', c.green]].map(([label, score, evidenceStatus, statusColor]) => <View key={label} style={[styles.rubricRow, { borderTopColor: c.line }]}><Text style={[styles.recordMeta, { color: c.muted, flex: 1 }]}>{label}{evidenceStatus ? <Text style={{ color: statusColor, fontWeight: '700' }}> · {evidenceStatus}</Text> : null}</Text><Text style={{ color: c.ink, fontSize: 11, fontWeight: '800' }}>{score}</Text></View>)}</View><Text style={[styles.recordMeta, { color: c.muted, marginTop: 10 }]}>All eight lifecycle stages have linked evidence and recorded decisions. Research and native test limitations remain documented. Rubric values are category weights, not awarded scores. Prizes shown in the brief: ₹3,00,000 · ₹2,00,000 · ₹1,00,000.</Text><Pressable accessibilityRole="link" accessibilityLabel="Read lifecycle coverage evidence" onPress={() => Linking.openURL('https://github.com/priyanshusaini980/await-follow-up-tracker/blob/main/docs/lifecycle-coverage.md').catch(() => showToast('Could not open lifecycle evidence'))} style={{ minHeight: 44, justifyContent: 'center' }}><Text style={{ color: c.accent, fontWeight: '700' }}>Read lifecycle coverage evidence ›</Text></Pressable><Pressable accessibilityRole="link" accessibilityLabel="Read judge summary" onPress={() => Linking.openURL('https://github.com/priyanshusaini980/await-follow-up-tracker/blob/main/docs/submission-summary.md').catch(() => showToast('Could not open judge summary'))} style={{ minHeight: 44, justifyContent: 'center' }}><Text style={{ color: c.accent, fontWeight: '700' }}>Read judge summary ›</Text></Pressable></View>
      </>}
      <View style={[cardStyle, styles.settingsCard]}><Text style={[styles.sectionTitle, { color: c.ink, marginBottom: 8 }]}>Preferences</Text><View style={styles.settingRow}><View style={{ flex: 1 }}><Text style={{ color: c.ink, fontWeight: '700' }}>Dark appearance</Text><Text style={[styles.recordMeta, { color: c.muted }]}>Switch between light and dark</Text></View><Switch accessibilityLabel="Dark appearance" value={dark} onValueChange={setDark} trackColor={{ true: c.accent }} /></View><View style={[styles.settingRow, { borderTopWidth: 1, borderTopColor: c.line }]}><View style={{ flex: 1 }}><Text style={{ color: c.ink, fontWeight: '700' }}>Local reminders</Text><Text style={[styles.recordMeta, { color: c.muted }]}>{Platform.OS === 'web' ? '9:00 AM device alerts are available in the iOS and Android app.' : 'Notify at 9:00 AM on the follow-up date'}</Text></View>{Platform.OS === 'web' ? <Tag bg={c.amberSoft} color={c.amber}>Mobile only</Tag> : <Switch accessibilityLabel="Local reminders" accessibilityHint="Schedules device alerts at 9 AM for open follow-ups." value={reminders} onValueChange={value => { setReminders(value); if (value) records.filter(r => r.status !== 'done').forEach(r => scheduleReminder(r, true)); else records.forEach(r => cancelReminder(r.id)); }} trackColor={{ true: c.accent }} />}</View><View style={[styles.settingRow, { borderTopWidth: 1, borderTopColor: c.line }]}><View style={{ flex: 1 }}><Text style={{ color: c.ink, fontWeight: '700' }}>Language</Text><Text style={[styles.recordMeta, { color: c.muted }]}>English · more languages need localization</Text></View><Text style={{ color: c.accent, fontWeight: '700' }}>EN</Text></View></View>
      <View style={[cardStyle, styles.settingsCard, { marginTop: 14 }]}><Text style={[styles.sectionTitle, { color: c.ink, marginBottom: 10 }]}>Categories</Text><View style={styles.categoryWrap}>{categories.map(x => <Tag key={x} bg={c.accentSoft} color={c.accent}>{x}</Tag>)}</View><View style={{ flexDirection: 'row', gap: 8, marginTop: 13 }}><TextInput accessibilityLabel="New category name" value={newCat} onChangeText={setNewCat} placeholder="Add a category" placeholderTextColor={c.muted} style={[fieldStyle, { flex: 1, minHeight: 43 }]} /><Action label="Add" small c={c} onPress={() => { addCategory(newCat); setNewCat(''); }} /></View></View>
      <View style={[cardStyle, styles.settingsCard, { marginTop: 14 }]}><Text style={[styles.sectionTitle, { color: c.ink }]}>Connections</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 4, marginBottom: 5 }]}>External services need secure credentials and a backend connection.</Text>{integration('Local message composer', 'Available from each follow-up. Drafts use local templates.')}{integration('Gmail & Outlook', 'Email sync requires OAuth and a backend.')}{integration('WhatsApp', 'Messaging integration needs an approved provider connection.')}{integration('Shared trackers', 'Family and team sync needs accounts and a shared database.')}{integration('Screenshot extraction', 'Images can be attached; OCR needs an AI service.')}{integration('Cloud sync', 'Local accounts and follow-ups stay on this device. Cloud sync is not connected.')}</View>
      <View style={[styles.infoBox, { backgroundColor: c.accentSoft, marginTop: 14 }]}>
        <Text style={{ color: c.accent, fontWeight: '800' }}>Local workspace overview</Text>
        <Text style={{ color: c.ink, marginTop: 4 }}>{openCount} open · {dueCount} due · {doneCount} resolved · {categories.length} categories</Text>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel="Privacy and data information" accessibilityState={{ expanded: privacyExpanded }}
        onPress={() => setPrivacyExpanded(value => !value)} style={[styles.infoBox, { backgroundColor: c.subCard, marginTop: 12 }]}>
        <Text style={{ color: c.ink, fontWeight: '800' }}>Privacy & data {privacyExpanded ? '⌃' : '›'}</Text>
        <Text style={[styles.recordMeta, { color: c.muted, marginTop: 4 }]}>See where your local data lives.</Text>
        {privacyExpanded && <Text style={{ color: c.ink, marginTop: 8 }}>{Platform.OS === 'web' ? 'Follow-ups are stored in this browser’s IndexedDB.' : 'Follow-ups are stored in SQLite on this device.'} Local accounts do not sync. Export a private backup before clearing storage. Follow-up records and backups are not encrypted by Await.</Text>}
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Delete local data" onPress={() => setDeleteOpen(true)} style={[styles.infoBox, { backgroundColor: c.subCard, marginTop: 12 }]}><Text style={{ color: c.red, fontWeight: '800' }}>Delete local data</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 4 }]}>Permanently remove follow-ups, preferences and any local profile.</Text></Pressable>
      <Pressable accessibilityRole="link" onPress={() => Linking.openURL('https://priyanshusaini980.github.io/await-follow-up-tracker/privacy.html').catch(() => showToast('Could not open privacy policy'))} style={[styles.infoBox, { backgroundColor: c.subCard, marginTop: 12 }]}><Text style={{ color: c.ink, fontWeight: '800' }}>Privacy policy ↗</Text></Pressable>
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
  if (!startupDismissed || !loaded || !onboardingReady) return <StartupScreen
    ready={loaded && onboardingReady}
    progress={loaded && onboardingReady ? 100 : 35}
    onOpen={() => {
      startupDismissedForSession = true;
      setStartupDismissed(true);
    }}
  />;
  if (!hasEntered) return <><StatusBar style="dark" /><WelcomeScreen onContinue={continueLocally} onAuthenticated={async () => { await continueLocally(); showToast('Signed in on this device.'); }} /></>;

  return <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={[styles.safe, { backgroundColor: c.bg }]}><StatusBar style={dark ? 'light' : 'dark'} />
    <View style={[styles.topbar, { backgroundColor: c.card, borderBottomColor: c.line }]}>
      <View style={styles.topbarInner}>
      <Pressable accessibilityRole="button" onPress={() => navigateTo('Home')} style={styles.brand}>
        <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[styles.brandIcon, { backgroundColor: c.accentSoft }]}><BrandMark size={30} /></View>
        <Text style={[editorial.serif, { color: c.ink, fontSize: 28 }]}>Await</Text>
      </Pressable>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Pressable accessibilityRole="button" accessibilityLabel={dark ? 'Switch to light theme' : 'Switch to dark theme'} onPress={() => setDark(!dark)} style={styles.headerButton}><Icon name={dark ? 'sun' : 'moon'} color={c.muted} size={22} /></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Open settings and privacy" onPress={() => navigateTo('More')} style={[styles.profile, { backgroundColor: c.accentSoft }]}><Icon name="user" color={c.accent} size={20} /></Pressable>
      </View>
      </View>
    </View>
    <SoftReveal key={tab} style={{ flex: 1 }}>
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      {tab === 'Home' ? HomeScreen() : tab === 'Trackers' ? TrackersScreen() : tab === 'Calendar' ? AgendaScreen() : tab === 'Insights' ? InsightsScreen() : tab === 'Activity' ? ActivityScreen() : SettingsScreen()}
    </ScrollView>
    </SoftReveal>
    <View style={[styles.bottomNav, { backgroundColor: c.card, borderTopColor: c.line }]}>
      <View style={styles.navInner}>
      {[['Home', 'Dashboard', 'dashboard'], ['Trackers', 'Trackers', 'trackers'], ['Calendar', 'Agenda', 'agenda'], ['Insights', 'Insights', 'insights']].map(([name, label, icon]) =>
        <Pressable key={name} accessibilityRole="button" accessibilityLabel={`${label} tab`} accessibilityState={{ selected: tab === name }} onPress={() => navigateTo(name)} style={styles.navItem}>
          <View style={[styles.navIcon, { backgroundColor: tab === name ? c.accentSoft : 'transparent' }]}>
            <Icon name={icon} color={tab === name ? c.accent : c.muted} size={22} />
          </View>
          <Text style={{ color: tab === name ? c.accent : c.muted, fontSize: 12, fontWeight: tab === name ? '700' : '500' }}>{label}</Text>
        </Pressable>)}
      </View>
    </View>
    {!!toast && <View style={[styles.toast, { backgroundColor: c.navy }]}><Text style={{ color: c.bg, fontWeight: '700' }}>{toast}</Text></View>}
    <Modal visible={!!deleteTarget} transparent animationType="fade" onRequestClose={() => setDeleteTarget(null)}>
      <View style={styles.modalShade}><View style={[styles.modalCard, { backgroundColor: c.card }]}>
        <Text accessibilityRole="header" style={[styles.modalTitle, { color: c.ink }]}>Delete this follow-up?</Text>
        <Text style={{ color: c.muted, marginTop: 8 }}>This removes {deleteTarget?.title} and its activity from this device.</Text>
        <View style={styles.modalActions}>
          <Action label="Cancel" outline c={c} onPress={() => setDeleteTarget(null)} />
          <Action label="Delete follow-up" c={c} onPress={confirmDeleteItem} />
        </View>
      </View></View>
    </Modal>
    <Modal visible={deleteOpen} transparent animationType="fade" onRequestClose={() => { if (!deleting) setDeleteOpen(false); }}>
      <View style={styles.modalShade}><View style={[styles.modalCard, { backgroundColor: c.card }]}>
        <Text accessibilityRole="header" style={[styles.modalTitle, { color: c.ink }]}>Delete local data?</Text>
        <Text style={[styles.recordMeta, { color: c.muted, marginTop: 8 }]}>This permanently removes follow-ups, preferences and any local profile from this installation. Calendar events and original files remain where you saved them.</Text>
        {!!deleteError && <Text accessibilityRole="alert" style={{ color: c.red, marginTop: 8 }}>{deleteError}</Text>}
        <View style={styles.modalActions}>
          <Action label="Cancel" outline c={c} onPress={() => { if (!deleting) setDeleteOpen(false); }} />
          <Action label={deleting ? 'Deleting…' : 'Delete permanently'} c={c} onPress={deleteAccountAndWorkspace} />
        </View>
      </View></View>
    </Modal>
    <ItemForm key={formOpen ? (editing?.id || (sampleDraft ? 'sample' : prefill ? 'prefilled' : 'new')) : 'closed'} visible={formOpen} onClose={() => { setFormOpen(false); setEditing(null); setSampleDraft(null); setPrefill(null); }} initial={editing || sampleDraft || prefill} isEditing={!!editing} isSample={!!sampleDraft || !!editing?.isSample} categories={categories} c={c} fieldStyle={fieldStyle} onSave={saveRecord} attachDocument={attachDocument} attachScreenshot={attachScreenshot} />
    <Modal visible={noteOpen} transparent animationType="slide" onRequestClose={() => setNoteOpen(false)}>
      <View style={styles.modalShade}><KeyboardAvoidingView style={[styles.modalCard, { backgroundColor: c.card }]}>
        <ModalHeader title="Quick note" subtitle="Capture a thought and turn it into a follow-up." c={c} onClose={() => setNoteOpen(false)} />
        <TextInput accessibilityLabel="Quick note text" value={noteText} onChangeText={setNoteText} multiline maxLength={350}
          placeholder="What would you like to remember?" placeholderTextColor={c.muted} textAlignVertical="top"
          style={[fieldStyle, { minHeight: 100 }]} />
        <View style={styles.modalActions}>
          <Action label="Cancel" outline c={c} onPress={() => setNoteOpen(false)} />
          <Action label="Create follow-up" c={c} onPress={() => {
            if (!noteText.trim()) { showToast('Write a note first.'); return; }
            const text = noteText.trim();
            setNoteOpen(false); setNoteText(''); setEditing(null); setSampleDraft(null);
            setPrefill({ title: text.split('\n')[0].slice(0, 90), notes: text }); setFormOpen(true);
          }} />
        </View>
      </KeyboardAvoidingView></View>
    </Modal>
    <DetailsModal item={selected} onClose={() => setSelected(null)} c={c} dueText={dueText} onEdit={startEdit} onDraft={makeDraft} onComplete={complete} onStatus={updateStatus} onCalendar={addToCalendar} onShare={shareItem} onDelete={deleteItem} onLogContact={logContact} onAttachmentError={() => showToast('Could not open this attachment')} />
    <Modal visible={!!contactItem} transparent animationType="slide" onRequestClose={() => setContactItem(null)}>
      <View style={styles.modalShade}><KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.modalCard, { backgroundColor: c.card }]}>
        <ModalHeader title="Log a contact" subtitle="Record the update you received." c={c} onClose={() => setContactItem(null)} />
        <TextInput accessibilityLabel="Contact update" value={contactNote} onChangeText={setContactNote} placeholder="What happened or was promised?" placeholderTextColor={c.muted} multiline textAlignVertical="top" maxLength={350} style={[fieldStyle, { minHeight: 100 }]} />
        <View style={styles.modalActions}><Action label="Cancel" outline c={c} onPress={() => setContactItem(null)} /><Action label="Save contact" c={c} onPress={saveContact} /></View>
      </KeyboardAvoidingView></View>
    </Modal>
    {draftItem && <MessageComposer key={draftItem.id} item={draftItem} today={dateOnly()} c={c}
      onClose={() => setDraftItem(null)} onLog={logSentMessage} notify={showToast} />}
    <Modal visible={!!pendingBackup} transparent animationType="fade" onRequestClose={() => { if (!backupBusy) setPendingBackup(null); }}>
      <View style={styles.modalShade}><View style={[styles.modalCard, { backgroundColor: c.card }]}>
        <Text accessibilityRole="header" style={[styles.modalTitle, { color: c.ink }]}>Restore backup?</Text>
        <Text style={{ color: c.muted, marginTop: 8 }}>This backup contains {pendingBackup?.records.length || 0} follow-ups. Restore merges records, keeps existing edits, and copies conflicting IDs.</Text>
        {!!backupError && <Text accessibilityRole="alert" style={{ color: c.red }}>{backupError}</Text>}
        <View style={styles.modalActions}>
          <Action label="Cancel" outline c={c} onPress={() => { if (!backupBusy) setPendingBackup(null); }} />
          <Action label={backupBusy ? 'Restoring…' : 'Merge and restore'} c={c} onPress={restoreData} />
        </View>
      </View></View>
    </Modal>
  </SafeAreaView>;
}

function ModalHeader({ title, subtitle, c, onClose }) { return <View style={styles.modalHead}><View style={{ flex: 1 }}><Text style={[styles.modalTitle, { color: c.ink }]}>{title}</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 3 }]}>{subtitle}</Text></View><Pressable accessibilityRole="button" accessibilityLabel="Close dialog" onPress={onClose} style={[styles.close, { backgroundColor: c.subCard }]}><Text style={{ color: c.muted, fontSize: 22 }}>×</Text></Pressable></View>; }

function ItemForm({ visible, onClose, initial, isEditing, isSample, categories, c, fieldStyle, onSave, attachDocument, attachScreenshot }) {
  const [title, setTitle] = useState(initial?.title || ''); const [category, setCategory] = useState(initial?.category || 'Other'); const [contact, setContact] = useState(initial?.contact || ''); const [notes, setNotes] = useState(initial?.notes || ''); const [dueDate, setDueDate] = useState(initial?.dueDate || addDays(dateOnly(), 3)); const [lastContact, setLastContact] = useState(initial?.lastContact || ''); const [progress, setProgress] = useState(String(initial?.progress || 10)); const [repeatDays, setRepeatDays] = useState(String(initial?.repeatDays || 0)); const [attachments, setAttachments] = useState(initial?.attachments || []); const [showDate, setShowDate] = useState(false); const [dateValue, setDateValue] = useState(new Date(`${initial?.dueDate || addDays(dateOnly(), 3)}T12:00:00`));
  const [formError, setFormError] = useState('');
  const addFile = async fn => { const file = await fn(); if (file) setAttachments(prev => [...prev, file]); };
  function submit() { if (!title.trim()) { setFormError('Add a short title for this follow-up.'); return; } onSave({ title: title.trim(), category, contact: contact.trim(), notes: notes.trim(), dueDate, lastContact, progress: Math.max(0, Math.min(100, Number(progress) || 0)), repeatDays: Math.max(0, Number(repeatDays) || 0), attachments, status: initial?.status || 'waiting' }); }
  return <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}><View style={styles.modalShade}><KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.formModal, { backgroundColor: c.card }]}><ModalHeader title={isSample ? (isEditing ? 'Edit sample follow-up' : 'Sample follow-up') : (isEditing ? 'Edit follow-up' : 'New follow-up')} subtitle={isSample ? 'Fictional example. Save it to explore history and resolution. Samples do not schedule alerts.' : 'Capture what’s pending and decide when to check in.'} c={c} onClose={onClose} /><ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 16 }}>
    <FormField label="What are you waiting on? *" c={c}><TextInput value={title} onChangeText={value => { setTitle(value); if (value.trim()) setFormError(''); }} placeholder="e.g. Refund for duplicate payment" placeholderTextColor={c.muted} style={fieldStyle} maxLength={90} />{!!formError && <Text accessibilityRole="alert" style={{ color: c.red }}>{formError}</Text>}</FormField>
    <FormField label="Category" c={c}><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>{categories.map(x => <Pressable key={x} accessibilityRole="button" accessibilityLabel={`Category: ${x}`} accessibilityState={{ selected: category === x }} onPress={() => setCategory(x)} style={[styles.chip, { borderColor: category === x ? c.accent : c.line, backgroundColor: category === x ? c.accentSoft : c.card }]}><Text style={{ color: category === x ? c.accent : c.muted, fontWeight: '700', fontSize: 12 }}>{x}</Text></Pressable>)}</ScrollView></FormField>
    <FormField label="Person or organization" c={c}><TextInput value={contact} onChangeText={setContact} placeholder="e.g. Support team, recruiter, repair shop" placeholderTextColor={c.muted} style={fieldStyle} /></FormField>
    <FormField label="Next check-in date *" c={c}><Pressable accessibilityRole="button" accessibilityHint="Change next check-in date" onPress={() => { setDateValue(new Date(`${dueDate}T12:00:00`)); setShowDate(true); }} style={[fieldStyle, styles.dateInput]}><Text style={{ color: c.ink, fontWeight: '700' }}>{prettyDate(dueDate, { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })}</Text><Text style={{ color: c.accent, fontWeight: '700' }}>Change</Text></Pressable><View style={styles.dateChips}>{[['Today', 0], ['Tomorrow', 1], ['In 3 days', 3], ['Next week', 7]].map(([label, n]) => <Pressable key={label} accessibilityRole="button" accessibilityLabel={`Set check-in: ${label}`} accessibilityState={{ selected: dueDate === addDays(dateOnly(), n) }} onPress={() => setDueDate(addDays(dateOnly(), n))} style={[styles.smallChip, { backgroundColor: dueDate === addDays(dateOnly(), n) ? c.accentSoft : c.subCard, borderColor: c.line }]}><Text style={{ color: dueDate === addDays(dateOnly(), n) ? c.accent : c.muted, fontSize: 11, fontWeight: '700' }}>{label}</Text></Pressable>)}</View>{showDate && Platform.OS === 'web' && React.createElement('input', { type: 'date', 'aria-label': 'Next check-in date', value: dueDate, min: dateOnly(), onChange: event => { if (messages.validDate(event.target.value)) { setDueDate(event.target.value); setShowDate(false); } }, style: { minHeight: 44, padding: 10, border: '1px solid ' + c.line, borderRadius: 10, color: c.ink, backgroundColor: c.card, fontSize: 16 } })}{showDate && Platform.OS !== 'web' && <DateTimePicker value={dateValue} mode="date" display={Platform.OS === 'ios' ? 'spinner' : 'default'} minimumDate={new Date()} onChange={(event, date) => { if (Platform.OS === 'android') setShowDate(false); if (date) { setDateValue(date); setDueDate(dateOnly(date)); } }} />}{showDate && Platform.OS === 'ios' && <Action label="Use this date" small c={c} onPress={() => setShowDate(false)} />}</FormField>
    <View style={styles.twoFields}><View style={{ flex: 1 }}><FormField label="Last contact (optional)" c={c}><TextInput value={lastContact} onChangeText={setLastContact} placeholder="YYYY-MM-DD" placeholderTextColor={c.muted} style={fieldStyle} /></FormField></View><View style={{ flex: 1 }}><FormField label="Progress %" c={c}><TextInput value={progress} onChangeText={setProgress} keyboardType="number-pad" placeholder="10" placeholderTextColor={c.muted} style={fieldStyle} /></FormField></View></View>
    <FormField label="Context or reference" c={c}><TextInput value={notes} onChangeText={setNotes} placeholder="What was promised? Any useful reference number?" placeholderTextColor={c.muted} multiline textAlignVertical="top" style={[fieldStyle, { minHeight: 78 }]} maxLength={350} /></FormField>
    <View style={styles.twoFields}><View style={{ flex: 1 }}><FormField label="Repeat after (days)" c={c}><TextInput value={repeatDays} onChangeText={setRepeatDays} keyboardType="number-pad" placeholder="0 = no repeat" placeholderTextColor={c.muted} style={fieldStyle} /></FormField></View><View style={{ flex: 1 }}><FormField label="Reminder" c={c}><View style={[fieldStyle, styles.reminderPill]}><Text style={{ color: c.green, fontWeight: '800' }}> {Platform.OS === 'web' ? 'Date only on web' : '◷  9:00 AM local'}</Text></View></FormField></View></View>
    <FormField label="Documents & screenshots" c={c}><View style={{ flexDirection: 'row', gap: 8 }}><Action label="＋ Document" outline small c={c} onPress={() => addFile(attachDocument)} /><Action label="＋ Screenshot" outline small c={c} onPress={() => addFile(attachScreenshot)} /></View>{attachments.map((file, i) => <View key={`${file.name}-${i}`} style={[styles.attachmentRow, { backgroundColor: c.subCard }]}><Text style={{ color: c.accent }}>{file.kind === 'image' ? '▧' : '▤'}</Text><Text numberOfLines={1} style={{ flex: 1, color: c.ink, fontSize: 12 }}>{file.name}</Text><Pressable accessibilityRole="button" accessibilityLabel={`Remove attachment: ${file.name}`} accessibilityHint="Removes this file from the follow-up." onPress={() => setAttachments(prev => prev.filter((_, j) => j !== i))} style={{ minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: c.red, fontSize: 18 }}>×</Text></Pressable></View>)}</FormField>
    </ScrollView><View style={styles.modalActions}><Action label="Cancel" outline c={c} onPress={onClose} /><Action label={isEditing ? 'Save changes' : isSample ? 'Save sample' : 'Save follow-up'} c={c} onPress={submit} /></View></KeyboardAvoidingView></View></Modal>;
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

function DetailsModal({ item, onClose, c, dueText, onEdit, onDraft, onComplete, onStatus, onCalendar, onShare, onDelete, onLogContact, onAttachmentError }) {
  if (!item) return null;
  const due = dueText(item);
  return <Modal visible={!!item} transparent animationType="slide" onRequestClose={onClose}><View style={styles.modalShade}><View style={[styles.formModal, { backgroundColor: c.card }]}><ModalHeader title="Follow-up details" subtitle="Your next step, all in one place." c={c} onClose={onClose} /><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 12 }}>
    <View style={[styles.detailHero, { backgroundColor: c.accentSoft }]}><Text style={[styles.overline, { color: c.accent }]}>{item.category.toUpperCase()}</Text><Text style={[styles.pageTitle, { color: c.ink, marginTop: 5 }]}>{item.title}{item.isSample || legacySamples.isLegacySampleId(item.id) ? ' · Sample' : ''}</Text><Text style={[styles.recordMeta, { color: c.muted, marginTop: 5 }]}>{item.contact || 'No contact added'}</Text><View style={{ marginTop: 12, flexDirection: 'row', gap: 7 }}><Tag bg={due.bg} color={due.color}>{due.text}</Tag><Tag bg={c.card} color={c.muted}>{item.progress || 0}% progress</Tag></View></View>
    <View style={styles.detailGrid}><DetailCell label="NEXT CHECK-IN" value={prettyDate(item.dueDate, { month: 'long', day: 'numeric', year: 'numeric' })} c={c} /><DetailCell label="LAST CONTACT" value={prettyDate(item.lastContact)} c={c} /><DetailCell label="STATUS" value={item.status === 'follow-up' ? 'Needs follow-up' : item.status === 'done' ? 'Resolved' : 'Waiting'} c={c} /><DetailCell label="REPEAT" value={item.repeatDays ? `Every ${item.repeatDays} days` : 'No repeat'} c={c} /></View>
    {!item.isSample && <DeviceReminderCheck key={item.id} itemId={item.id} c={c} waitForIdle={remindersController.waitForIdle} />}
    {item.notes ? <View style={{ marginTop: 18 }}><Label c={c}>CONTEXT</Label><Text style={[styles.detailText, { color: c.ink }]}>{item.notes}</Text></View> : null}
    {item.attachments?.length ? <View style={{ marginTop: 18 }}><Label c={c}>ATTACHMENTS</Label>{item.attachments.map((f, i) => (f.dataUrl || (Platform.OS !== 'web' && f.uri)) ? <Pressable key={i} accessibilityRole="button" accessibilityLabel={`Download ${f.name}`} onPress={() => Promise.resolve().then(() => downloadAttachment(f)).catch(onAttachmentError)} style={{ minHeight: 44, justifyContent: 'center' }}><Text style={[styles.recordMeta, { color: c.accent }]}>{f.kind === 'image' ? '▧ ' : '▤ '}{f.name} ↓</Text></Pressable> : <Text key={i} style={[styles.recordMeta, { color: c.ink, marginTop: 7 }]}>{f.kind === 'image' ? '▧ ' : '▤ '}{f.name}</Text>)}<Text style={[styles.recordMeta, { color: c.muted, marginTop: 5 }]}>Screenshot extraction needs an AI service connection.</Text></View> : null}
    <View style={{ marginTop: 18 }}><Label c={c}>ACTIVITY</Label><View style={{ marginTop: 10, gap: 10 }}>{(item.events || []).map(event => <View key={event.id} style={{ flexDirection: 'row', gap: 9, alignItems: 'center' }}><View style={[styles.timelineDot, { backgroundColor: c.accent }]} /><View><Text style={{ color: c.ink, fontWeight: '600', fontSize: 12 }}>{event.label}</Text>{event.note ? <Text style={{ color: c.ink, fontSize: 12 }}>{event.note}</Text> : null}<Text style={{ color: c.muted, fontSize: 11 }}>{new Date(event.at).toLocaleString()}</Text></View></View>)}</View></View>
    <View style={[styles.infoBox, { backgroundColor: c.amberSoft, marginTop: 18 }]}><Text style={{ color: c.amber, fontWeight: '800', fontSize: 12 }}>Next-step suggestion</Text><Text style={[styles.recordMeta, { color: c.ink, marginTop: 4 }]}>{daysAway(item.dueDate) < -7 ? 'It has been over a week. Include your reference number and ask for a clear resolution date.' : daysAway(item.dueDate) < 0 ? 'Your check-in date passed. Send a short, polite status request.' : Platform.OS === 'web' ? 'Keep the next check-in date visible in your agenda.' : 'A 9:00 AM local reminder is available when reminders and permissions are enabled.'}</Text></View>
    <View style={styles.detailActions}><Action label="Edit" outline small c={c} onPress={() => onEdit(item)} /><Action label="Log contact" outline small c={c} onPress={() => onLogContact(item)} />{item.status !== 'done' && <Action label="Draft message" small c={c} onPress={() => onDraft(item)} />}{Platform.OS !== 'web' && <Action label="Calendar" outline small c={c} onPress={() => onCalendar(item)} />}<Action label="Share" outline small c={c} onPress={() => onShare(item)} /><Action label="Delete" outline small c={c} onPress={() => onDelete(item)} /></View>
    {item.status !== 'done' ? <><View style={styles.statusChoices}><Action label="Waiting" outline small c={c} onPress={() => onStatus(item, 'waiting')} /><Action label="Needs follow-up" outline small c={c} onPress={() => onStatus(item, 'follow-up')} /><Action label="Mark resolved ✓" small c={c} onPress={() => onComplete(item)} /></View></> : <Action label="Reopen follow-up" outline c={c} onPress={() => onStatus(item, 'waiting')} />}
  </ScrollView></View></View></Modal>;
}
function DetailCell({ label, value, c }) { return <View style={{ width: '48%', gap: 4 }}><Text style={{ color: c.muted, fontSize: 9, fontWeight: '800', letterSpacing: 0.6 }}>{label}</Text><Text numberOfLines={2} style={{ color: c.ink, fontWeight: '700', fontSize: 12 }}>{value}</Text></View>; }

const styles = StyleSheet.create({
  topbarInner: { minHeight: 64, width: '100%', maxWidth: 920, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  navInner: { width: '100%', maxWidth: 620, alignSelf: 'center', flexDirection: 'row', alignItems: 'center' },
  dashboardSectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionHeading: { fontFamily: 'InstrumentSerif', fontSize: 29, fontWeight: '400' },
  safe: { flex: 1 }, page: { paddingHorizontal: 20, paddingTop: 26, paddingBottom: 36, width: '100%', maxWidth: 960, alignSelf: 'center' },
  topbar: { minHeight: 64, paddingHorizontal: 20, borderBottomWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: '100%' },
  headerButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  summary: { minHeight: 235, borderRadius: 28, overflow: 'hidden', padding: 24, justifyContent: 'space-between', gap: 14 },
  summaryTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  summaryBottom: { flexDirection: 'row', alignItems: 'flex-end', gap: 16 },
  summaryStats: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, borderTopWidth: 1, borderTopColor: '#688169', paddingTop: 14 },
  searchBox: { borderWidth: 1, borderRadius: 28, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, minHeight: 44 },
  filterPill: { borderWidth: 1, borderRadius: 25, paddingHorizontal: 15, minHeight: 38, justifyContent: 'center' }, brand: { flexDirection: 'row', alignItems: 'center', gap: 10 }, brandIcon: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' }, brandName: { fontSize: 19, fontWeight: '800', letterSpacing: -0.6, lineHeight: 21 }, brandSub: { fontSize: 7, fontWeight: '800', letterSpacing: 0.5, marginTop: 2 }, profile: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  greeting: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, gap: 12 }, overline: { fontSize: 9, fontWeight: '800', letterSpacing: 1.1 }, heroTitle: { fontSize: 34, lineHeight: 36, fontWeight: '800', letterSpacing: -1.2, marginTop: 5 }, mutedStyle: { fontSize: 12, lineHeight: 18, marginTop: 6 }, addCircle: { width: 49, height: 49, borderRadius: 17, alignItems: 'center', justifyContent: 'center' }, heroCard: { borderRadius: 19, padding: 18, minHeight: 130, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', overflow: 'hidden', borderWidth: 1, borderColor: '#21354A' }, heroCardOver: { color: '#70DDB5', fontSize: 9, fontWeight: '800', letterSpacing: 1 }, heroCardTitle: { color: '#fff', fontSize: 17, fontWeight: '800', marginTop: 7, maxWidth: 245 }, heroCardSub: { color: '#C5D2D5', fontSize: 11, marginTop: 6 }, heroArtwork: { width: 138, height: 84, marginLeft: 8 },
  statRow: { flexDirection: 'row', gap: 10, marginTop: 14 }, card: { borderWidth: 1, borderRadius: 15 }, statCard: { flex: 1, minHeight: 106, padding: 13 }, statIcon: { width: 28, height: 28, borderRadius: 9, alignItems: 'center', justifyContent: 'center' }, statNumber: { fontSize: 24, fontWeight: '800', letterSpacing: -0.7, marginTop: 7 }, statLabel: { fontSize: 10, fontWeight: '600', marginTop: 1 }, sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 27, marginBottom: 11 }, sectionTitle: { fontSize: 16, fontWeight: '800', letterSpacing: -0.3 }, chips: { flexDirection: 'row', gap: 7, paddingVertical: 2 }, chip: { borderWidth: 1, borderRadius: 20, paddingHorizontal: 11, paddingVertical: 8, minHeight: 44, justifyContent: 'center' }, input: { borderWidth: 1, borderRadius: 11, paddingHorizontal: 12, paddingVertical: 11, minHeight: 44, fontSize: 13 }, searchInput: { marginTop: 12, borderRadius: 11 }, recordCard: { padding: 13, flexDirection: 'row', gap: 10, alignItems: 'center' }, recordIcon: { width: 39, height: 39, borderRadius: 13, alignItems: 'center', justifyContent: 'center' }, recordTitle: { fontSize: 16, fontWeight: '600', letterSpacing: -0.2 }, recordMeta: { fontSize: 13, lineHeight: 19 }, recordFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 }, tag: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8, alignSelf: 'flex-start' }, chevron: { fontSize: 22, marginLeft: 1 }, empty: { alignItems: 'center', padding: 25, gap: 8 }, voiceCard: { borderRadius: 15, padding: 13, marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 11 }, voiceIcon: { width: 35, height: 35, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, pageTitle: { fontFamily: 'InstrumentSerif', fontSize: 32, fontWeight: '400' }, agendaRow: { flexDirection: 'row', gap: 10, alignItems: 'stretch', marginBottom: 10 }, dateBlock: { width: 53, borderRadius: 13, alignItems: 'center', justifyContent: 'center', gap: 2 }, agendaCard: { flex: 1, padding: 13, flexDirection: 'row', alignItems: 'center' }, infoBox: { padding: 14, borderRadius: 13 }, timelineRow: { flexDirection: 'row', gap: 12 }, timelineRail: { width: 12, alignItems: 'center' }, timelineDot: { width: 8, height: 8, borderRadius: 4 }, timelineLine: { width: 1, flex: 1, minHeight: 25 }, insightGrid: { flexDirection: 'row', gap: 10 }, insightCard: { flex: 1, padding: 16, minHeight: 118 }, bigEmoji: { fontSize: 16 }, barRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }, barTrack: { flex: 1, height: 7, borderRadius: 9, overflow: 'hidden' }, barFill: { height: 7, borderRadius: 9 }, settingsCard: { padding: 17 }, settingRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13 }, categoryWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 }, integrationRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 11, borderBottomWidth: 1 }, challengeStage: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 }, challengeMarker: { width: 23, height: 23, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, challengeRubric: { borderWidth: 1, borderRadius: 12, padding: 12, marginTop: 16 }, rubricRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 5, borderTopWidth: 1, borderTopColor: '#D6CFBC' }, resetButton: { marginTop: 16, borderWidth: 1, borderRadius: 12, minHeight: 46, alignItems: 'center', justifyContent: 'center' }, bottomNav: { minHeight: 64, borderTopWidth: 1, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingBottom: Platform.OS === 'ios' ? 0 : 3 }, navItem: { flex: 1, minWidth: 54, minHeight: 64, alignItems: 'center', justifyContent: 'center', gap: 2 }, navIcon: { minWidth: 48, height: 30, borderRadius: 18, alignItems: 'center', justifyContent: 'center' }, navDot: { width: 4, height: 4, borderRadius: 2, position: 'absolute', bottom: 1 }, toast: { position: 'absolute', bottom: 73, left: 30, right: 30, minHeight: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  modalShade: { flex: 1, backgroundColor: '#193D2C88', justifyContent: Platform.OS === 'web' ? 'center' : 'flex-end', alignItems: 'center' }, formModal: { width: '100%', maxWidth: 760, maxHeight: '93%', borderTopLeftRadius: 23, borderTopRightRadius: 23, paddingHorizontal: 18, paddingTop: 15, paddingBottom: 20 }, modalCard: { width: '96%', maxWidth: 520, borderRadius: 20, padding: 17 }, modalHead: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }, modalTitle: { fontFamily: 'InstrumentSerif', fontSize: 30, fontWeight: '400' }, close: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, paddingTop: 12 }, action: { minHeight: 44, paddingHorizontal: 15, borderRadius: 11, borderWidth: 1, alignItems: 'center', justifyContent: 'center' }, actionSmall: { minHeight: 44, paddingHorizontal: 11, borderRadius: 9 }, dateInput: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, dateChips: { flexDirection: 'row', gap: 6, marginTop: 8, flexWrap: 'wrap' }, smallChip: { borderWidth: 1, borderRadius: 9, paddingHorizontal: 9, paddingVertical: 7, minHeight: 44, justifyContent: 'center' }, twoFields: { flexDirection: 'row', gap: 9 }, reminderPill: { justifyContent: 'center' }, attachmentRow: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 8, borderRadius: 9, marginTop: 7 }, detailHero: { padding: 15, borderRadius: 15 }, detailGrid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 14, marginTop: 17 }, detailText: { fontSize: 13, lineHeight: 19, marginTop: 7 }, detailActions: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 18 }, statusChoices: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 10 }, label: { fontSize: 9, letterSpacing: 0.8, fontWeight: '800' },
});
