import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import Svg, { Circle, Path, Rect, Defs, LinearGradient, Stop } from 'react-native-svg';

export const editorial = StyleSheet.create({
  serif: { fontFamily: 'InstrumentSerif', fontWeight: '400' },
  eyebrow: { fontSize: 12, letterSpacing: 2.1, fontWeight: '500' },
  heading: { fontFamily: 'InstrumentSerif', fontWeight: '400', fontSize: 43, lineHeight: 48 },
  subtitle: { fontSize: 16, lineHeight: 24, marginTop: 7 },
  empty: { borderWidth: 1, borderStyle: 'dashed', borderRadius: 26, minHeight: 174, padding: 24, alignItems: 'center', justifyContent: 'center', gap: 10 },
  emptyTitle: { fontFamily: 'InstrumentSerif', fontWeight: '400', fontSize: 27, lineHeight: 32, textAlign: 'center' },
  pill: { minHeight: 44, paddingHorizontal: 20, borderRadius: 30, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
});

export function Icon({ name, color, size = 22 }) {
  const paths = {
    dashboard: <><Rect x="3" y="3" width="7" height="9" rx="1.2" /><Rect x="14" y="3" width="7" height="5" rx="1.2" /><Rect x="3" y="16" width="7" height="5" rx="1.2" /><Rect x="14" y="12" width="7" height="9" rx="1.2" /></>,
    trackers: <><Path d="m3 6 2 2 4-4 M12 6h9 M3 14l2 2 4-4 M12 14h9 M12 20h9" /></>,
    agenda: <><Rect x="3" y="5" width="18" height="16" rx="2" /><Path d="M7 3v4 M17 3v4 M3 10h18 M7 14h1 M12 14h1 M17 14h1 M7 18h1 M12 18h1" /></>,
    insights: <Path d="M3 3v18h18 M8 16v-4 M13 16V6 M18 16V9" />,
    sun: <><Circle cx="12" cy="12" r="4" /><Path d="M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M19 5l-2 2 M7 17l-2 2" /></>,
    moon: <Path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z" />,
    user: <><Circle cx="12" cy="8" r="4" /><Path d="M4 21c0-5 3-8 8-8s8 3 8 8" /></>,
    search: <><Circle cx="10.5" cy="10.5" r="6.5" /><Path d="m16 16 5 5" /></>,
    plus: <Path d="M12 4v16 M4 12h16" />,
  };
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</Svg>;
}

export function PageHeading({ eyebrow, title, subtitle, c, action }) {
  return <View style={{ marginBottom: 26, gap: 3 }}>
    <Text style={[editorial.eyebrow, { color: c.muted }]}>{eyebrow}</Text>
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
      <Text accessibilityRole="header" style={[editorial.heading, { color: c.ink }]}>{title}</Text>{action}
    </View>
    {subtitle && <Text style={[editorial.subtitle, { color: c.muted }]}>{subtitle}</Text>}
  </View>;
}

export function EmptyPanel({ title, children, c, action }) {
  return <View style={[editorial.empty, { borderColor: c.line }]}>
    <Text style={[editorial.emptyTitle, { color: c.ink }]}>{title}</Text>
    <Text style={{ color: c.muted, fontSize: 16, lineHeight: 24, textAlign: 'center', maxWidth: 440 }}>{children}</Text>
    {action}
  </View>;
}

export function PillButton({ label, onPress, c }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [editorial.pill, { backgroundColor: c.button, opacity: pressed ? 0.75 : 1 }]}>
    <Icon name="plus" color={c.buttonInk} size={19} /><Text style={{ color: c.buttonInk, fontSize: 15, fontWeight: '600' }}>{label}</Text>
  </Pressable>;
}

export function SummaryBackdrop({ dark }) {
  return <View pointerEvents="none" style={StyleSheet.absoluteFill}>
    <Svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100">
      <Defs><LinearGradient id="wash" x1="0" y1="1" x2="1" y2="0"><Stop offset="0" stopColor={dark ? '#2d2b28' : '#f0e9dd'} /><Stop offset=".55" stopColor={dark ? '#2d2b28' : '#f0e9dd'} /><Stop offset="1" stopColor={dark ? '#573c2d' : '#e6c6ac'} /></LinearGradient></Defs>
      <Rect width="100" height="100" fill="url(#wash)" />
    </Svg>
  </View>;
}

export function DotMark({ color }) {
  return <View style={{ alignItems: 'flex-end', gap: 4 }}>
    {[4, 3, 2, 1].map(count => <View key={count} style={{ flexDirection: 'row', gap: 4 }}>{Array.from({ length: count }, (_, index) => <View key={index} style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: color }} />)}</View>)}
  </View>;
}
