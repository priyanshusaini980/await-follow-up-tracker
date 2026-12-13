import React, { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { authConfigured, createAwaitAccount, resendAwaitSignupCode, signInAwaitAccount, verifyAwaitAccount } from '../lib/auth';

const ink = '#17211F';
const muted = '#687571';
const green = '#087F68';

export default function AuthFlow({ mode, onClose, onAuthenticated, onSwitchMode }) {
  const [step, setStep] = useState(mode === 'create' ? 'details' : 'signin');
  const [profile, setProfile] = useState({ name: '', email: '', phone: '', state: '', city: '', address: '' });
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  function updateProfile(key, value) {
    setProfile(current => ({ ...current, [key]: value }));
    setError('');
  }

  function continueToPassword() {
    const required = ['name', 'email', 'phone', 'state', 'city', 'address'];
    if (required.some(key => !profile[key].trim())) { setError('Please complete each field to continue.'); return; }
    if (!/^\S+@\S+\.\S+$/.test(profile.email.trim())) { setError('Enter a valid email address.'); return; }
    setError('');
    setStep('password');
  }

  async function sendCode() {
    if (password.length < 8) { setError('Use at least 8 characters for your password.'); return; }
    if (password !== confirmPassword) { setError('Those passwords do not match.'); return; }
    setBusy(true); setError(''); setNotice('');
    try {
      await createAwaitAccount({ email: profile.email.trim().toLowerCase(), password, profile: {
        full_name: profile.name.trim(), phone: profile.phone.trim(), state: profile.state.trim(), city: profile.city.trim(), address: profile.address.trim(),
      } });
      setStep('verify');
      setNotice(`A verification code was sent to ${profile.email.trim()}.`);
    } catch (e) { setError(e.message || 'Could not send the verification code. Please try again.'); }
    finally { setBusy(false); }
  }

  async function verifyCode() {
    if (!/^\d{6}$/.test(code.trim())) { setError('Enter the 6-digit code from your email.'); return; }
    setBusy(true); setError(''); setNotice('');
    try {
      const data = await verifyAwaitAccount({ email: profile.email.trim().toLowerCase(), token: code.trim() });
      await onAuthenticated?.({ data, created: true });
    } catch (e) { setError(e.message || 'That code could not be verified. Check it and try again.'); }
    finally { setBusy(false); }
  }

  async function resendCode() {
    setBusy(true); setError(''); setNotice('');
    try { await resendAwaitSignupCode(profile.email.trim().toLowerCase()); setNotice(`A new code was sent to ${profile.email.trim()}.`); }
    catch (e) { setError(e.message || 'Could not resend the code. Please try again.'); }
    finally { setBusy(false); }
  }

  async function signIn() {
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail) || !loginPassword) { setError('Enter your email address and password.'); return; }
    setBusy(true); setError('');
    try { const data = await signInAwaitAccount({ email: normalizedEmail, password: loginPassword }); await onAuthenticated?.({ data, created: false }); }
    catch (e) { setError(e.message || 'We couldn’t sign you in. Check your details and try again.'); }
    finally { setBusy(false); }
  }

  const title = step === 'details' ? 'Create your account.' : step === 'password' ? 'Set your password.' : step === 'verify' ? 'Check your email.' : 'Welcome back.';
  const subtitle = step === 'details' ? 'A few details to make your Await space yours.' : step === 'password' ? 'Choose a password you have not used elsewhere.' : step === 'verify' ? `Enter the 6-digit code sent to ${profile.email}.` : 'Sign in with the email and password for your Await account.';

  function field(label, value, onChangeText, options = {}) {
    return <View style={styles.fieldWrap} key={label}>
      <Text style={styles.label}>{label}</Text>
      <TextInput accessibilityLabel={label} value={value} onChangeText={onChangeText} placeholder={options.placeholder || label} placeholderTextColor="#8A9692" style={styles.input} autoCapitalize={options.autoCapitalize || 'words'} autoComplete={options.autoComplete} keyboardType={options.keyboardType || 'default'} secureTextEntry={options.secureTextEntry} textContentType={options.textContentType} returnKeyType={options.returnKeyType || 'next'} editable={!busy} />
    </View>;
  }

  function primary(label, onPress) {
    return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: busy }} disabled={busy} onPress={onPress} style={({ pressed }) => [styles.primary, pressed && styles.pressed, busy && styles.disabled]}>
      {busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryText}>{label}</Text>}
    </Pressable>;
  }

  return <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.shell}>
    <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <View style={styles.header}>
        <View style={styles.brandMark}><Text style={styles.brandLetter}>a</Text></View>
        <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} style={styles.close}><Text style={styles.closeText}>×</Text></Pressable>
      </View>
      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>

      {step === 'details' && <>
        {field('Full name', profile.name, value => updateProfile('name', value), { autoComplete: 'name', textContentType: 'name' })}
        {field('Email address', profile.email, value => updateProfile('email', value), { autoCapitalize: 'none', autoComplete: 'email', textContentType: 'emailAddress', keyboardType: 'email-address' })}
        {field('Phone number', profile.phone, value => updateProfile('phone', value), { autoCapitalize: 'none', autoComplete: 'tel', textContentType: 'telephoneNumber', keyboardType: 'phone-pad' })}
        <View style={styles.twoFields}>
          <View style={styles.half}>{field('State', profile.state, value => updateProfile('state', value), { autoComplete: 'address-level1' })}</View>
          <View style={styles.half}>{field('City', profile.city, value => updateProfile('city', value), { autoComplete: 'address-level2' })}</View>
        </View>
        {field('Address', profile.address, value => updateProfile('address', value), { autoComplete: 'street-address', textContentType: 'fullStreetAddress' })}
        <Text style={styles.privacy}>Your account details are sent to Await’s authentication provider when you continue. Passwords are handled by that provider and are never saved in your local follow-up list.</Text>
        {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
        {primary('Continue', continueToPassword)}
      </>}

      {step === 'password' && <>
        {field('Create password', password, setPassword, { autoCapitalize: 'none', autoComplete: 'new-password', textContentType: 'newPassword', secureTextEntry: true })}
        {field('Confirm password', confirmPassword, setConfirmPassword, { autoCapitalize: 'none', autoComplete: 'new-password', textContentType: 'newPassword', secureTextEntry: true })}
        <Text style={styles.privacy}>Use at least 8 characters. We’ll email a one-time code to verify your address.</Text>
        {!authConfigured && <Text style={styles.configNotice}>Email verification is not connected in this release. No account will be created and no email will be sent until the authentication service is configured.</Text>}
        {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
        {primary('Send verification code', sendCode)}
        <Pressable accessibilityRole="button" accessibilityLabel="Back to details" onPress={() => setStep('details')} style={styles.backButton}><Text style={styles.backText}>Back to details</Text></Pressable>
      </>}

      {step === 'verify' && <>
        {field('6-digit verification code', code, value => { setCode(value.replace(/\D/g, '').slice(0, 6)); setError(''); }, { autoCapitalize: 'none', keyboardType: 'number-pad', autoComplete: 'one-time-code', textContentType: 'oneTimeCode', placeholder: '000000' })}
        {!!notice && <Text accessibilityRole="status" style={styles.notice}>{notice}</Text>}
        {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
        {primary('Verify email and create account', verifyCode)}
        <Pressable accessibilityRole="button" accessibilityLabel="Send a new verification code" accessibilityState={{ disabled: busy }} disabled={busy} onPress={resendCode} style={styles.backButton}><Text style={styles.backText}>Send a new code</Text></Pressable>
      </>}

      {step === 'signin' && <>
        {field('Email address', email, setEmail, { autoCapitalize: 'none', autoComplete: 'email', textContentType: 'emailAddress', keyboardType: 'email-address' })}
        {field('Password', loginPassword, setLoginPassword, { autoCapitalize: 'none', autoComplete: 'current-password', textContentType: 'password', secureTextEntry: true })}
        {!authConfigured && <Text style={styles.configNotice}>Sign in is not connected in this release. Configure the authentication service before customers enter account details.</Text>}
        {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
        {primary('Sign in', signIn)}
      </>}

      {step !== 'verify' && <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>{step === 'signin' ? 'New to Await?' : 'Already have an account?'}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel={step === 'signin' ? 'Create account' : 'Sign in'} onPress={onSwitchMode}><Text style={styles.switchLink}>{step === 'signin' ? 'Create account' : 'Sign in'}</Text></Pressable>
      </View>}
      <View style={styles.security}><Text style={styles.securityMark}>◈</Text><Text style={styles.securityText}>Private account access · Follow-up records remain on this device</Text></View>
    </ScrollView>
  </KeyboardAvoidingView>;
}

const styles = StyleSheet.create({
  shell: { width: '100%', maxHeight: '92%', maxWidth: 500, borderRadius: 28, backgroundColor: '#FFF', overflow: 'hidden' },
  scrollContent: { padding: 26, paddingBottom: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 23 },
  brandMark: { width: 42, height: 42, borderRadius: 15, backgroundColor: green, alignItems: 'center', justifyContent: 'center' },
  brandLetter: { color: '#fff', fontSize: 24, fontWeight: '700', letterSpacing: -1 },
  close: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F2F6F3' },
  closeText: { color: muted, fontSize: 25, lineHeight: 27 },
  title: { color: ink, fontSize: 28, lineHeight: 34, fontWeight: '600', letterSpacing: -1 },
  subtitle: { color: muted, fontSize: 14, lineHeight: 21, marginTop: 6, marginBottom: 19 },
  fieldWrap: { marginBottom: 12, width: '100%' },
  label: { color: '#4C5A55', fontSize: 12, fontWeight: '700', marginBottom: 6 },
  input: { minHeight: 49, borderWidth: 1, borderColor: '#DDE5E0', borderRadius: 13, paddingHorizontal: 14, color: ink, fontSize: 14, backgroundColor: '#FCFDFC' },
  twoFields: { flexDirection: 'row', gap: 10 },
  half: { flex: 1, minWidth: 0 },
  privacy: { color: muted, fontSize: 11, lineHeight: 17, marginTop: 1, marginBottom: 14 },
  configNotice: { color: '#77501C', backgroundColor: '#FFF4DF', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 12, lineHeight: 18, marginBottom: 13 },
  error: { color: '#A12E3A', fontSize: 12, lineHeight: 17, marginBottom: 12 },
  notice: { color: green, fontSize: 12, lineHeight: 17, marginBottom: 12 },
  primary: { minHeight: 52, borderRadius: 16, backgroundColor: green, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, marginTop: 2 },
  primaryText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.7 },
  backButton: { minHeight: 44, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  backText: { color: green, fontSize: 13, fontWeight: '700' },
  switchRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 5, marginTop: 17 },
  switchLabel: { color: muted, fontSize: 12 },
  switchLink: { color: green, fontSize: 12, fontWeight: '700', padding: 7 },
  security: { borderTopWidth: 1, borderTopColor: '#E8EDE9', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, marginTop: 17, paddingTop: 13 },
  securityMark: { color: green, fontSize: 13, fontWeight: '800' },
  securityText: { color: muted, fontSize: 10, textAlign: 'center' },
});
