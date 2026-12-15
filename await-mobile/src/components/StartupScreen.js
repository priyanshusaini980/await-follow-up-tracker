import React from 'react';
import { Image, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { StatusBar } from 'expo-status-bar';

export default function StartupScreen({ ready = false, progress = 0, onOpen }) {
  const { width, height } = useWindowDimensions();
  const markWidth = Math.min(280, width * 0.62, height * 0.36);
  const content = <>
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <Defs>
          <RadialGradient id="startupCream" cx="50%" cy="42%" rx="68%" ry="75%">
            <Stop offset="0" stopColor="#FFFAF0" />
            <Stop offset=".45" stopColor="#F7F0E2" />
            <Stop offset="1" stopColor="#EEE4D2" />
          </RadialGradient>
        </Defs>
        <Rect width="1440" height="900" fill="url(#startupCream)" />
        <Path
          d="M-160 610C60 590 160 710 260 846S440 1030 620 1010 M-160 630C46 610 144 724 243 858S430 1050 620 1030 M-160 650C32 630 128 738 226 870S420 1070 620 1050 M-160 670C18 650 112 752 209 882S410 1090 620 1070 M1600 290C1380 310 1280 190 1180 54S1000 -130 820 -110 M1600 270C1394 290 1296 176 1197 42S1010 -150 820 -130 M1600 250C1408 270 1312 162 1214 30S1020 -170 820 -150 M1600 230C1422 250 1328 148 1231 18S1030 -190 820 -170"
          stroke="#D1C4A9" strokeWidth="1" opacity=".38" fill="none"
        />
      </Svg>
    </View>
    <View style={styles.content}>
      <Image source={require('../../assets/startup-mark.png')} resizeMode="contain" style={{ width: markWidth, height: markWidth * 690 / 905, marginBottom: 20 }} />
      <Text accessibilityRole="header" style={styles.wordmark}>await</Text>
      <View style={styles.loading}>
        <View
          accessibilityRole="progressbar"
          accessibilityLabel="Startup progress"
          accessibilityValue={{ min: 0, max: 100, now: progress }}
          style={styles.track}
        >
          <View style={[styles.fill, { width: `${Math.max(0, Math.min(100, progress))}%` }]} />
        </View>
        <Text style={styles.label}>My Financial Records</Text>
        {ready && <Text style={styles.hint}>Tap anywhere to open</Text>}
      </View>
    </View>
  </>;

  return <View style={styles.screen}>
    <StatusBar style="dark" />
    {ready
      ? <Pressable accessibilityRole="button" accessibilityLabel="Open Await" accessibilityHint="Opens your existing workspace" onPress={onOpen} style={styles.surface}>{content}</Pressable>
      : <View style={styles.surface} accessibilityLiveRegion="polite">{content}</View>}
  </View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F2EBDC' },
  surface: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { alignItems: 'center', paddingHorizontal: 24, paddingBottom: 36 },
  wordmark: { color: '#183E2B', fontSize: 68, fontWeight: '500', letterSpacing: -4, lineHeight: 72 },
  loading: { width: 208, marginTop: 35, alignItems: 'center' },
  track: { height: 4, width: '100%', borderRadius: 8, overflow: 'hidden', backgroundColor: '#DEDBC9' },
  fill: { height: '100%', borderRadius: 8, backgroundColor: '#356347' },
  label: { color: '#56634E', fontSize: 14, fontWeight: '500', marginTop: 14 },
  hint: { color: '#356347', fontSize: 13, fontWeight: '600', marginTop: 9 },
});
