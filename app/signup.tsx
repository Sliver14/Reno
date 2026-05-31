// app/signup.tsx
import { Sora_400Regular, Sora_600SemiBold, Sora_700Bold, useFonts } from '@expo-google-fonts/sora';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function SignUpScreen() {
  const [fontsLoaded] = useFonts({ Sora_700Bold, Sora_600SemiBold, Sora_400Regular });
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; confirm?: string }>({});

  if (!fontsLoaded) return null;

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!email.includes('@')) newErrors.email = 'Enter a valid email';
    if (password.length < 6) newErrors.password = 'Password must be 6+ characters';
    if (password !== confirmPassword) newErrors.confirm = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = () => {
    if (!validate()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaProvider>
      <KeyboardAvoidingView
        style={[styles.container, { paddingTop: insets.top }]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join Reno today</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={[styles.input, errors.email && styles.inputError]}
            placeholder="Email"
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

          <TextInput
            style={[styles.input, errors.password && styles.inputError]}
            placeholder="Password"
            placeholderTextColor="#666"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

          <TextInput
            style={[styles.input, errors.confirm && styles.inputError]}
            placeholder="Confirm Password"
            placeholderTextColor="#666"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />
          {errors.confirm && <Text style={styles.errorText}>{errors.confirm}</Text>}

          <TouchableOpacity style={styles.signUpBtn} onPress={handleSignUp}>
            <Text style={styles.signUpText}>Sign Up</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.or}>OR</Text>
          <View style={styles.line} />
        </View>

        <TouchableOpacity style={styles.googleBtn}>
          <IconSymbol name="google" size={20} color="#FDFDFD" />
          <Text style={styles.googleText}>Continue with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.appleBtn}>
          <IconSymbol name="apple" size={20} color="#FDFDFD" />
          <Text style={styles.appleText}>Continue with Apple</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.signinLink} onPress={() => router.push('/signin')}>
          <Text style={styles.signinText}>Already have an account? <Text style={{ color: '#e3c82e' }}>Sign In</Text></Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#090B02', paddingHorizontal: 24 },
  header: { marginTop: 60, marginBottom: 40 },
  title: { fontSize: 28, fontFamily: 'Sora_700Bold', color: '#FDFDFD' },
  subtitle: { fontSize: 16, fontFamily: 'Sora_400Regular', color: '#A0A0A0', marginTop: 8 },
  form: { gap: 12, marginBottom: 24 },
  input: {
    backgroundColor: '#1E1E1E',
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    fontFamily: 'Sora_400Regular',
    color: '#FDFDFD',
  },
  inputError: { borderColor: '#FF3B30', borderWidth: 1 },
  errorText: { color: '#FF3B30', fontSize: 12, fontFamily: 'Sora_400Regular', marginLeft: 4 },
  signUpBtn: { backgroundColor: '#e3c82e', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  signUpText: { fontSize: 16, fontFamily: 'Sora_700Bold', color: '#090B02' },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 24 },
  line: { flex: 1, height: 1, backgroundColor: '#4A4A4A' },
  or: { color: '#A0A0A0', marginHorizontal: 16, fontFamily: 'Sora_400Regular' },
  googleBtn: {
    flexDirection: 'row',
    backgroundColor: '#2A2A2A',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 12,
  },
  googleText: { color: '#FDFDFD', fontFamily: 'Sora_600SemiBold', fontSize: 16 },
  appleBtn: {
    flexDirection: 'row',
    backgroundColor: '#2A2A2A',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 24,
  },
  appleText: { color: '#FDFDFD', fontFamily: 'Sora_600SemiBold', fontSize: 16 },
  signinLink: { alignItems: 'center' },
  signinText: { color: '#A0A0A0', fontFamily: 'Sora_400Regular', fontSize: 14 },
});