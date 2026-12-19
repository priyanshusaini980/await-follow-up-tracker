import React, { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { createAwaitAccount, signInAwaitAccount } from '../lib/auth';
import dateOfBirth from '../lib/date-of-birth';
import { welcomePalette } from '../theme';
import { BrandMark } from './EditorialUI';

const c = welcomePalette;
const ink = c.ink;
const muted = c.muted;
const green = c.accent;

export default function AuthFlow({ mode, onClose, onAuthenticated, onSwitchMode }) {
  const creating = mode === 'create';
  const [profile, setProfile] = useState({ name: '', phone: '', email: '', username: '', dateOfBirth: '' });
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  function updateProfile(key, value) {
    setProfile(current => ({ ...current, [key]: value }));
    setError('');
  }

  async function createAccount() {
    if (Object.values(profile).some(value => !value.trim()) || !password) {
      setError('Complete each field to create your account.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(profile.email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    const phoneDigits = profile.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setError('Enter a phone number with 7–15 digits.');
      return;
    }
    if (!dateOfBirth.validDateOfBirth(profile.dateOfBirth)) {
      setError('Enter a valid date of birth in MM/DD/YYYY format.');
      return;
    }
    if (password.length < 8) {
      setError('Use a password with at least 8 characters.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const data = await createAwaitAccount({
        profile: { ...profile, name: profile.name.trim(), phone: profile.phone.trim(), email: profile.email.trim() },
        username: profile.username.trim(),
        password,
      });
      await onAuthenticated?.({ data, created: true });
    } catch (e) {
      setError(e.message || 'Could not create the account on this device.');
    } finally {
      setBusy(false);
    }
  }

  async function signIn() {
    if (!username.trim() || !loginPassword) {
      setError('Enter your username and password.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const data = await signInAwaitAccount({ username: username.trim(), password: loginPassword });
      await onAuthenticated?.({ data, created: false });
    } catch (e) {
      setError(e.message || 'Could not sign in. Check your username and password.');
    } finally {
      setBusy(false);
    }
  }

  function field(label, value, onChangeText, options = {}) {
    return <View style={styles.fieldWrap} key={label}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChangeText}
        placeholder={options.placeholder || label}
        placeholderTextColor={c.muted}
        style={styles.input}
        autoCapitalize={options.autoCapitalize || 'words'}
        autoCorrect={false}
        autoComplete={options.autoComplete}
        keyboardType={options.keyboardType || 'default'}
        secureTextEntry={options.secureTextEntry}
        textContentType={options.textContentType}
        returnKeyType="next"
        editable={!busy}
      />
    </View>;
  }

  function primary(label, onPress) {
    return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: busy }} disabled={busy} onPress={onPress} style={({ pressed }) => [styles.primary, pressed && styles.pressed, busy && styles.disabled]}>
      {busy ? <ActivityIndicator color={c.buttonInk} /> : <Text style={styles.primaryText}>{label}</Text>}
    </Pressable>;
  }

  return <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.shell}>
    <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
      <View style={styles.topline}>
        <View style={styles.brandMark}><BrandMark size={28} /></View>
        <Pressable accessibilityRole="button" accessibilityLabel="Close account screen" onPress={onClose} style={styles.close}>
          <Text style={styles.closeText}>×</Text>
        </Pressable>
      </View>

      <Text style={styles.eyebrow}>{creating ? 'NEW TO AWAIT' : 'YOUR AWAIT ACCOUNT'}</Text>
      <Text style={styles.title}>{creating ? 'Create a local account.' : 'Welcome back.'}</Text>
      <Text style={styles.subtitle}>{creating ? 'Your account stays on this device. Cloud sync is not connected.' : 'Sign in to the account on this device.'}</Text>

      {creating ? <>
        {field('Name', profile.name, value => updateProfile('name', value), { autoComplete: 'name' })}
        {field('Phone number', profile.phone, value => updateProfile('phone', value), { autoCapitalize: 'none', autoComplete: 'tel', keyboardType: 'phone-pad' })}
        {field('Email address', profile.email, value => updateProfile('email', value), { autoCapitalize: 'none', autoComplete: 'email', keyboardType: 'email-address' })}
        {field('Create a username', profile.username, value => updateProfile('username', value), { placeholder: 'Letters, numbers, . or _', autoCapitalize: 'none', autoComplete: 'username' })}
        {field('Date of birth', profile.dateOfBirth, value => updateProfile('dateOfBirth', dateOfBirth.formatDateOfBirth(value)), { placeholder: 'MM/DD/YYYY', autoCapitalize: 'none', keyboardType: 'numbers-and-punctuation' })}
        {field('Set a password', password, setPassword, { autoCapitalize: 'none', autoComplete: 'new-password', secureTextEntry: true, textContentType: 'newPassword' })}
        <Text style={styles.helper}>At least 8 characters. Your account is stored on this device.</Text>
      </> : <>
        {field('Username', username, value => { setUsername(value); setError(''); }, { placeholder: 'Your username', autoCapitalize: 'none', autoComplete: 'username' })}
        {field('Password', loginPassword, value => { setLoginPassword(value); setError(''); }, { autoCapitalize: 'none', autoComplete: 'current-password', secureTextEntry: true, textContentType: 'password' })}
      </>}

      {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
      {primary(creating ? 'Create account' : 'Log in', creating ? createAccount : signIn)}

      {onSwitchMode && <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>{creating ? 'Already have an account?' : 'New to Await?'}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel={creating ? 'Log in' : 'Sign up'} onPress={onSwitchMode}>
          <Text style={styles.switchLink}>{creating ? 'Log in' : 'Sign up'}</Text>
        </Pressable>
      </View>}
      <View style={styles.security}>
        <Text style={styles.securityMark}>◈</Text>
        <Text style={styles.securityText}>Profile encrypted on this device · never synced</Text>
      </View>
    </ScrollView>
  </KeyboardAvoidingView>;
}

const styles = StyleSheet.create({
  shell: { width: '100%', maxWidth: 440, maxHeight: '92%', flexShrink: 1, backgroundColor: c.card, borderRadius: 26, overflow: 'hidden', borderWidth: 1, borderColor: c.line },
  content: { padding: 22, paddingBottom: 30 },
  topline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 23 },
  brandMark: { width: 38, height: 38, borderRadius: 13, backgroundColor: c.accentSoft, alignItems: 'center', justifyContent: 'center' },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  closeText: { color: muted, fontSize: 28, lineHeight: 32 },
  eyebrow: { color: green, fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 8 },
  title: { color: ink, fontFamily: 'InstrumentSerif', fontSize: 34, fontWeight: '400', letterSpacing: 0, marginBottom: 5 },
  subtitle: { color: muted, fontSize: 13, lineHeight: 19, marginBottom: 21 },
  fieldWrap: { marginBottom: 12, width: '100%' },
  label: { color: c.muted, fontSize: 12, fontWeight: '700', marginBottom: 6 },
  input: { minHeight: 49, borderWidth: 1, borderColor: c.line, borderRadius: 13, paddingHorizontal: 14, color: ink, fontSize: 14, backgroundColor: c.subCard },
  helper: { color: muted, fontSize: 11, lineHeight: 16, marginTop: -3, marginBottom: 14 },
  error: { color: c.red, fontSize: 12, lineHeight: 17, marginBottom: 12 },
  primary: { minHeight: 52, borderRadius: 16, backgroundColor: c.button, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, marginTop: 2 },
  primaryText: { color: c.buttonInk, fontSize: 14, fontWeight: '700' },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.7 },
  switchRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 5, marginTop: 17 },
  switchLabel: { color: muted, fontSize: 12 },
  switchLink: { color: green, fontSize: 12, fontWeight: '700', padding: 7 },
  security: { borderTopWidth: 1, borderTopColor: c.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, marginTop: 17, paddingTop: 13 },
  securityMark: { color: green, fontSize: 13, fontWeight: '800' },
  securityText: { color: muted, fontSize: 10, textAlign: 'center' },
});
