import React, { useEffect, useState } from 'react';
import {
  Animated, Image, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ink = '#17211F';
const muted = '#687571';
const green = '#087F68';

export default function WelcomeScreen({ onContinue }) {
  const [authMode, setAuthMode] = useState(null);
  const [progress] = useState(() => new Animated.Value(0));
  const { width } = useWindowDimensions();
  const wide = Platform.OS === 'web' && width >= 900;

  useEffect(() => {
    const entrance = Animated.timing(progress, {
      toValue: 1,
      duration: 720,
      easing: value => value * (2 - value),
      useNativeDriver: Platform.OS !== 'web',
    });
    entrance.start();
    return () => entrance.stop();
  }, [progress]);

  const reveal = {
    opacity: progress,
    transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }],
  };

  return <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={styles.safe}>
    <View style={styles.nav}>
      <View style={styles.brand}>
        <View style={styles.mark}><Text style={styles.markLetter}>a</Text></View>
        <Text style={styles.wordmark}>await</Text>
      </View>
      <Text style={styles.navNote}>A little more room to think.</Text>
    </View>

    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={[styles.hero, { flexDirection: wide ? 'row' : 'column', gap: wide ? 64 : 27 }]}>
        <Animated.View style={[styles.copy, reveal, { alignItems: wide ? 'flex-start' : 'center', maxWidth: wide ? 540 : 600 }]}>
          <Text style={[styles.eyebrow, { alignSelf: wide ? 'flex-start' : 'center' }]}>A QUIETER WAY TO FOLLOW UP</Text>
          <Text accessibilityRole="header" style={[styles.title, { fontSize: wide ? 64 : 46, lineHeight: wide ? 69 : 51, letterSpacing: wide ? -3.7 : -2.4, textAlign: wide ? 'left' : 'center' }]}>Keep what’s{ '\n' }waiting in view.</Text>
          <Text style={[styles.body, { textAlign: wide ? 'left' : 'center' }]}>Refunds, replies, repairs and applications—gathered in one calm place, with a clear next step.</Text>

          <View style={[styles.actions, { justifyContent: wide ? 'flex-start' : 'center' }]}>
            <Pressable accessibilityRole="button" accessibilityLabel="Create an account (preview)" onPress={() => setAuthMode('create')} style={({ pressed }) => [styles.primary, pressed && styles.pressed]}>
              <Text style={styles.primaryText}>Create account</Text><Text style={styles.arrow}>↗</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Sign in (preview)" onPress={() => setAuthMode('signin')} style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}>
              <Text style={styles.secondaryText}>Sign in</Text>
            </Pressable>
          </View>
          <Pressable accessibilityRole="button" onPress={onContinue} style={styles.continueLink}>
            <Text style={styles.continueText}>Continue on this device</Text><Text style={styles.continueArrow}>→</Text>
          </Pressable>
          <View style={styles.privacyLine}>
            <Text style={styles.lock}>◈</Text>
            <Text style={styles.privacy}>Private by design. Your list stays on this device.</Text>
          </View>
        </Animated.View>

        <Animated.View style={[styles.visualColumn, reveal, { maxWidth: wide ? 545 : 600 }]}>
          <View style={[styles.visual, { minHeight: wide ? 440 : 350 }]}>
            <View style={styles.visualGlow} />
            <View style={styles.visualTopline}><View style={styles.liveDot} /><Text style={styles.visualOverline}>YOUR NEXT CHAPTER</Text></View>
            <Image source={require('../../assets/await-hero-v2.png')} resizeMode="contain" style={[styles.art, { height: wide ? 250 : 195 }]} accessibilityLabel="A calendar and message connected by a check mark" />
            <View style={styles.floatingCard}>
              <View style={styles.floatingIcon}><Text style={styles.floatingCheck}>✓</Text></View>
              <View style={{ flex: 1 }}><Text style={styles.floatingTitle}>A next step, when it matters</Text><Text style={styles.floatingSub}>One thoughtful reminder at a time</Text></View>
              <Text style={styles.floatingChevron}>↗</Text>
            </View>
            <Text style={styles.visualFoot}>Less mental bookkeeping. More room for the rest of your day.</Text>
          </View>
          <View style={styles.captionRow}><Text style={styles.captionDot}>✳</Text><Text style={styles.caption}>For the things that take their time.</Text></View>
        </Animated.View>
      </View>

      <Animated.View style={[styles.footer, reveal, { flexDirection: wide ? 'row' : 'column', alignItems: wide ? 'center' : 'flex-start' }]}>
        <Text style={styles.footerLabel}>MADE FOR THE IN-BETWEEN</Text>
        <Text style={styles.footerCopy}>The refund that hasn’t landed. The repair that needs a reply. The application you don’t want to forget.</Text>
      </Animated.View>
    </ScrollView>

    <Modal visible={Boolean(authMode)} transparent animationType="fade" onRequestClose={() => setAuthMode(null)}>
      <View style={styles.modalShade}>
        <View style={styles.modalCard}>
          <Pressable accessibilityRole="button" accessibilityLabel="Close account information" onPress={() => setAuthMode(null)} style={styles.close}><Text style={styles.closeText}>×</Text></Pressable>
          <View style={styles.modalMark}><Text style={styles.markLetter}>a</Text></View>
          <Text accessibilityRole="header" style={styles.modalTitle}>{authMode === 'create' ? 'Start with a little less to carry.' : 'Welcome back to Await.'}</Text>
          <Text style={styles.modalBody}>Account sign-up and sign-in aren’t connected in this preview. Your follow-ups are stored only on this device, with no cloud sync.</Text>
          <Pressable accessibilityRole="button" onPress={() => { setAuthMode(null); onContinue(); }} style={({ pressed }) => [styles.primary, styles.modalContinue, pressed && styles.pressed]}>
            <Text style={styles.primaryText}>Continue without an account</Text><Text style={styles.arrow}>→</Text>
          </Pressable>
          <Text style={styles.modalFoot}>No password needed. Your list stays here.</Text>
        </View>
      </View>
    </Modal>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F8F6' },
  nav: { width: '100%', maxWidth: 1240, alignSelf: 'center', minHeight: 76, paddingHorizontal: 26, borderBottomWidth: 1, borderBottomColor: '#E4EAE7', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  mark: { width: 38, height: 38, borderRadius: 14, backgroundColor: green, alignItems: 'center', justifyContent: 'center' },
  markLetter: { color: '#fff', fontSize: 22, fontWeight: '700', letterSpacing: -1 },
  wordmark: { color: ink, fontSize: 21, fontWeight: '700', letterSpacing: -1.2 },
  navNote: { color: muted, fontSize: 13, letterSpacing: 0.1 },
  content: { width: '100%', maxWidth: 1240, alignSelf: 'center', paddingHorizontal: 26, paddingTop: 45, paddingBottom: 28 },
  hero: { flexDirection: Platform.OS === 'web' ? 'row' : 'column', alignItems: 'center', gap: Platform.OS === 'web' ? 64 : 27 },
  copy: { flex: 1, width: '100%', alignItems: Platform.OS === 'web' ? 'flex-start' : 'center', maxWidth: Platform.OS === 'web' ? 540 : 600, paddingVertical: 14 },
  eyebrow: { alignSelf: Platform.OS === 'web' ? 'flex-start' : 'center', color: green, fontSize: 10, fontWeight: '800', letterSpacing: 1.7, marginBottom: 19 },
  title: { color: ink, fontSize: Platform.OS === 'web' ? 64 : 46, lineHeight: Platform.OS === 'web' ? 69 : 51, fontWeight: '600', letterSpacing: Platform.OS === 'web' ? -3.7 : -2.4, textAlign: Platform.OS === 'web' ? 'left' : 'center', maxWidth: 540 },
  body: { color: muted, fontSize: 16, lineHeight: 25, textAlign: Platform.OS === 'web' ? 'left' : 'center', maxWidth: 455, marginTop: 19 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 11, marginTop: 29, justifyContent: Platform.OS === 'web' ? 'flex-start' : 'center', width: '100%' },
  primary: { minHeight: 54, borderRadius: 17, backgroundColor: green, paddingHorizontal: 21, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 18, shadowColor: '#0B5B4B', shadowOpacity: 0.14, shadowRadius: 14, shadowOffset: { width: 0, height: 7 }, elevation: 3 },
  primaryText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  arrow: { color: '#D6FFF2', fontSize: 18, lineHeight: 20 },
  secondary: { minHeight: 54, minWidth: 112, borderRadius: 17, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E1E8E4', paddingHorizontal: 21, justifyContent: 'center', alignItems: 'center' },
  secondaryText: { color: ink, fontSize: 14, fontWeight: '700' },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  continueLink: { minHeight: 44, flexDirection: 'row', gap: 7, alignItems: 'center', marginTop: 10 },
  continueText: { color: green, fontSize: 13, fontWeight: '700' },
  continueArrow: { color: green, fontSize: 15 },
  privacyLine: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 18 },
  lock: { color: green, fontSize: 15, fontWeight: '800' },
  privacy: { color: muted, fontSize: 11 },
  visualColumn: { flex: 1, width: '100%', maxWidth: 545 },
  visual: { minHeight: Platform.OS === 'web' ? 440 : 350, borderRadius: 34, overflow: 'hidden', backgroundColor: '#E4F1EB', alignItems: 'center', justifyContent: 'center', padding: 22, position: 'relative' },
  visualGlow: { position: 'absolute', width: 380, height: 380, borderRadius: 190, backgroundColor: '#D0EADF', top: -125, right: -112 },
  visualTopline: { zIndex: 1, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: green },
  visualOverline: { color: '#426C60', fontSize: 9, fontWeight: '800', letterSpacing: 1.4 },
  art: { width: '100%', height: Platform.OS === 'web' ? 250 : 195, maxWidth: 420, marginTop: 2 },
  floatingCard: { zIndex: 1, width: '100%', maxWidth: 420, minHeight: 67, borderRadius: 18, borderWidth: 1, borderColor: '#FFFFFF', backgroundColor: 'rgba(255,255,255,0.9)', paddingHorizontal: 13, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 10, shadowColor: '#255448', shadowOpacity: 0.08, shadowRadius: 14, shadowOffset: { width: 0, height: 7 }, elevation: 2 },
  floatingIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: '#DDF3E9', alignItems: 'center', justifyContent: 'center' },
  floatingCheck: { color: green, fontSize: 19, fontWeight: '800' },
  floatingTitle: { color: ink, fontSize: 12, fontWeight: '700' },
  floatingSub: { color: muted, fontSize: 10, marginTop: 3 },
  floatingChevron: { color: green, fontSize: 18, paddingHorizontal: 3 },
  visualFoot: { color: '#557269', fontSize: 11, textAlign: 'center', marginTop: 16 },
  captionRow: { alignSelf: 'center', flexDirection: 'row', gap: 8, alignItems: 'center', marginTop: 14 },
  captionDot: { color: green, fontSize: 12 },
  caption: { color: muted, fontSize: 11 },
  footer: { borderTopWidth: 1, borderTopColor: '#E4EAE7', marginTop: 42, paddingTop: 20, flexDirection: Platform.OS === 'web' ? 'row' : 'column', alignItems: Platform.OS === 'web' ? 'center' : 'flex-start', justifyContent: 'space-between', gap: 12 },
  footerLabel: { color: green, fontSize: 9, fontWeight: '800', letterSpacing: 1.3 },
  footerCopy: { color: muted, fontSize: 12, lineHeight: 19, maxWidth: 580 },
  modalShade: { flex: 1, backgroundColor: 'rgba(14,27,23,0.38)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  modalCard: { width: '100%', maxWidth: 430, borderRadius: 28, backgroundColor: '#FFF', padding: 26, alignItems: 'center', shadowColor: '#102620', shadowOpacity: 0.2, shadowRadius: 24, shadowOffset: { width: 0, height: 14 }, elevation: 8 },
  close: { position: 'absolute', top: 13, right: 13, width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22, backgroundColor: '#F4F7F5' },
  closeText: { color: muted, fontSize: 25, lineHeight: 26 },
  modalMark: { width: 46, height: 46, borderRadius: 16, backgroundColor: green, alignItems: 'center', justifyContent: 'center', marginBottom: 17 },
  modalTitle: { color: ink, fontSize: 25, lineHeight: 30, fontWeight: '600', letterSpacing: -0.8, textAlign: 'center', maxWidth: 330 },
  modalBody: { color: muted, fontSize: 14, lineHeight: 22, textAlign: 'center', marginTop: 10 },
  modalContinue: { width: '100%', marginTop: 23 },
  modalFoot: { color: muted, fontSize: 11, marginTop: 15 },
});
