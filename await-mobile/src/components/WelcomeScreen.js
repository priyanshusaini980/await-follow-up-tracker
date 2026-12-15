import React, { useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AuthFlow from './AuthFlow';
import { DotMark, editorial, SummaryBackdrop } from './EditorialUI';

export default function WelcomeScreen({ onAuthenticated }) {
  const [authMode, setAuthMode] = useState(null);
  const { width } = useWindowDimensions();
  const wide = Platform.OS === 'web' && width >= 850;
  return <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={styles.safe}>
    <View style={styles.nav}>
      <View style={styles.brand}><View style={styles.mark}><Text style={styles.letter}>a</Text></View><Text style={styles.wordmark}>Await</Text></View>
      <Text style={styles.navNote}>A quieter way to follow up</Text>
    </View>
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={[styles.hero, { flexDirection: wide ? 'row' : 'column' }]}>
        <View style={styles.copy}>
          <Text style={[editorial.eyebrow, styles.eyebrow]}>YOUR WAITING SPACE</Text>
          <Text accessibilityRole="header" style={[styles.title, { fontSize: wide ? 76 : 52, lineHeight: wide ? 80 : 56 }]}>Keep what’s waiting in view.</Text>
          <Text style={styles.body}>Refunds, replies, repairs and applications. Give every open loop a place and a next step.</Text>
          <View style={styles.actions}>
            <Pressable accessibilityRole="button" accessibilityLabel="Create an account" onPress={() => setAuthMode('create')} style={styles.primary}><Text style={styles.primaryText}>Create account</Text></Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Sign in" onPress={() => setAuthMode('signin')} style={styles.secondary}><Text style={styles.secondaryText}>Sign in</Text></Pressable>
          </View>
          <Text style={styles.privacy}>Private by design. Your list stays on this device.</Text>
        </View>
        <View style={styles.preview}>
          <SummaryBackdrop dark />
          <View style={styles.previewTop}><Text style={styles.previewLabel}>AWAIT / FIELD NOTES</Text><DotMark color="#D27343" /></View>
          <Text style={styles.previewTitle}>A little more room to think.</Text>
          <Text style={styles.body}>One thoughtful reminder at a time.</Text>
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
  safe: { flex: 1, backgroundColor: '#161615' },
  nav: { minHeight: 64, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#3C3934', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  mark: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#F1EFE8', alignItems: 'center', justifyContent: 'center' },
  letter: { fontFamily: 'InstrumentSerif', fontSize: 25, color: '#191817' },
  wordmark: { fontFamily: 'InstrumentSerif', fontSize: 28, color: '#F1EFE8' },
  navNote: { color: '#B2AA9D', fontSize: 12 },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24, width: '100%', maxWidth: 1200, alignSelf: 'center' },
  hero: { alignItems: 'center', gap: 30 },
  copy: { flex: 1, width: '100%', gap: 14 },
  eyebrow: { color: '#B2AA9D' },
  title: { fontFamily: 'InstrumentSerif', color: '#F1EFE8', fontWeight: '400', maxWidth: 560 },
  body: { color: '#B2AA9D', fontSize: 17, lineHeight: 26, maxWidth: 480 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 8 },
  primary: { minHeight: 46, paddingHorizontal: 22, borderRadius: 25, backgroundColor: '#F1EFE8', justifyContent: 'center' },
  primaryText: { color: '#191817', fontSize: 15, fontWeight: '600' },
  secondary: { minHeight: 46, paddingHorizontal: 22, borderRadius: 25, borderWidth: 1, borderColor: '#3C3934', justifyContent: 'center' },
  secondaryText: { color: '#F1EFE8', fontSize: 15, fontWeight: '600' },
  privacy: { color: '#B2AA9D', fontSize: 13 },
  preview: { flex: 1, width: '100%', minHeight: 240, borderRadius: 28, padding: 26, overflow: 'hidden', justifyContent: 'space-between', gap: 12 },
  previewTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  previewLabel: { color: '#B2AA9D', fontSize: 11, letterSpacing: 2 },
  previewTitle: { color: '#F1EFE8', fontFamily: 'InstrumentSerif', fontSize: 38 },
  shade: { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'center', alignItems: 'center', padding: 16 },
});
