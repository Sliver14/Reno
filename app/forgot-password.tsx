// app/forgot-password.tsx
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
  View,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ForgotPasswordScreen() {
  const [fontsLoaded] = useFonts({ Sora_700Bold, Sora_600SemiBold, Sora_400Regular });
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  if (!fontsLoaded) return null;

  const handleSend = () => {
    if (!email.includes('@')) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSent(true);
    setTimeout(() => router.back(), 2000);
  };

  return (
    <SafeAreaProvider>
      <KeyboardAvoidingView
        style={[styles.container, { paddingTop: insets.top }]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Forgot Password?</Text>
          <Text style={styles.subtitle}>
            {sent ? 'Check your email for reset link' : 'Enter your email to reset password'}
          </Text>
        </View>

        {!sent ? (
          <>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#666"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
              <Text style={styles.sendText}>Send Reset Link</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.success}>
            <Text style={styles.successText}>Email sent!</Text>
          </View>
        )}

        <TouchableOpacity style={styles.backLink} onPress={() => router.back()}>
          <Text style={styles.backText}>Back to Sign In</Text>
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
  input: {
    backgroundColor: '#1E1E1E',
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    fontFamily: 'Sora_400Regular',
    color: '#FDFDFD',
    marginBottom: 24,
  },
  sendBtn: { backgroundColor: '#e3c82e', padding: 16, borderRadius: 12, alignItems: 'center' },
  sendText: { fontSize: 16, fontFamily: 'Sora_700Bold', color: '#090B02' },
  success: { backgroundColor: '#1E3D1E', padding: 20, borderRadius: 12, alignItems: 'center' },
  successText: { color: '#e3c82e', fontSize: 16, fontFamily: 'Sora_600SemiBold' },
  backLink: { alignItems: 'center', marginTop: 24 },
  backText: { color: '#e3c82e', fontFamily: 'Sora_600SemiBold', fontSize: 14 },
});