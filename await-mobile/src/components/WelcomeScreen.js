import React, { useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AuthFlow from './AuthFlow';
import InstallApp from './InstallApp';
import { welcomePalette } from '../theme';
import { BrandMark, DotMark, editorial, SummaryBackdrop } from './EditorialUI';

const c = welcomePalette;

export default function WelcomeScreen({ onAuthenticated }) {
  const [authMode, setAuthMode] = useState(null);
  const { width } = useWindowDimensions();
  const wide = Platform.OS === 'web' && width >= 850;
  return <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={styles.safe}>
    <View style={styles.nav}>
      <View style={styles.brand}><View style={styles.mark}><BrandMark size={27} /></View><Text style={styles.wordmark}>Await</Text></View>
      <Text style={styles.navNote}>A quieter way to follow up</Text>
    </View>
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={[styles.hero, { flexDirection: wide ? 'row' : 'column' }]}>
        <View style={[styles.copy, wide ? { flex: 1 } : styles.mobileCopy]}>
          <Text style={[editorial.eyebrow, styles.eyebrow]}>YOUR WAITING SPACE</Text>
          <Text accessibilityRole="header" style={[styles.title, { fontSize: wide ? 76 : 52, lineHeight: wide ? 80 : 56 }]}>Keep what’s waiting in view.</Text>
          <Text style={styles.body}>Track what someone else owes you. Keep check-ins and contact history together, then draft a follow-up in a few taps.</Text>
          <View style={styles.actions}>
            <Pressable accessibilityRole="button" accessibilityLabel="Create account" onPress={() => setAuthMode('create')} style={styles.primary}><Text style={styles.primaryText}>Create account</Text></Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Sign in" onPress={() => setAuthMode('signin')} style={styles.secondary}><Text style={styles.secondaryText}>Sign in</Text></Pressable>
          </View>
          <Text style={styles.privacy}>Local accounts and follow-ups stay on this device. Cloud sync is not connected.</Text>
          <InstallApp c={c} />
        </View>
        <View style={[styles.preview, wide ? { flex: 1 } : styles.mobilePreview]}>
          <SummaryBackdrop />
          <View style={styles.previewTop}><Text style={styles.previewLabel}>AWAIT / FIELD NOTES</Text><DotMark color={c.heroAccent} /></View>
          <Text style={styles.previewTitle}>A little more room to think.</Text>
          <Text style={styles.previewBody}>One thoughtful reminder at a time.</Text>
        </View>
      </View>
    </ScrollView>
    <Modal visible={Boolean(authMode)} transparent animationType="fade" onRequestClose={() => setAuthMode(null)}>
      <View style={styles.shade}>
        <AuthFlow key={authMode} mode={authMode} onClose={() => setAuthMode(null)} onAuthenticated={async result => { setAuthMode(null); await onAuthenticated?.(result); }} onSwitchMode={() => setAuthMode(authMode === 'create' ? 'signin' : 'create')} />
      </View>
    </Modal>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: c.bg },
  nav: { minHeight: 64, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: c.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  mark: { width: 36, height: 36, borderRadius: 12, backgroundColor: c.accentSoft, alignItems: 'center', justifyContent: 'center' },
  wordmark: { fontFamily: 'InstrumentSerif', fontSize: 28, color: c.ink },
  navNote: { color: c.muted, fontSize: 12 },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24, width: '100%', maxWidth: 1200, alignSelf: 'center' },
  hero: { alignItems: 'center', gap: 30 },
  copy: { width: '100%', gap: 14 },
  mobileCopy: { flexShrink: 0 },
  eyebrow: { color: c.muted },
  title: { fontFamily: 'InstrumentSerif', color: c.ink, fontWeight: '400', maxWidth: 560 },
  body: { color: c.muted, fontSize: 17, lineHeight: 26, maxWidth: 480 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 8 },
  primary: { minHeight: 46, paddingHorizontal: 22, borderRadius: 25, backgroundColor: c.button, justifyContent: 'center' },
  primaryText: { color: c.buttonInk, fontSize: 15, fontWeight: '600' },
  secondary: { minHeight: 46, paddingHorizontal: 22, borderRadius: 25, borderWidth: 1, borderColor: c.line, justifyContent: 'center' },
  secondaryText: { color: c.ink, fontSize: 15, fontWeight: '600' },
  privacy: { color: c.muted, fontSize: 13 },
  preview: { width: '100%', minHeight: 240, borderRadius: 28, padding: 26, overflow: 'hidden', justifyContent: 'space-between', gap: 12 },
  mobilePreview: { marginTop: 16, flexShrink: 0 },
  previewTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  previewLabel: { color: c.heroMuted, fontSize: 11, letterSpacing: 2 },
  previewTitle: { color: c.heroInk, fontFamily: 'InstrumentSerif', fontSize: 38 },
  previewBody: { color: c.heroMuted, fontSize: 16, lineHeight: 24 },
  shade: { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'center', alignItems: 'center', padding: 16 },
});
