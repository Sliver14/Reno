// app/signin.tsx
import { Sora_400Regular, Sora_600SemiBold, Sora_700Bold, useFonts } from '@expo-google-fonts/sora';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React from 'react';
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
import Icon from 'react-native-vector-icons/Feather';

export default function SignInScreen() {
  const [fontsLoaded] = useFonts({ Sora_700Bold, Sora_600SemiBold, Sora_400Regular });
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  if (!fontsLoaded) return null;

  const handleSignIn = () => {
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
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#666"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity style={styles.forgot}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.signInBtn} onPress={handleSignIn}>
            <Text style={styles.signInText}>Sign In</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.or}>OR</Text>
          <View style={styles.line} />
        </View>

        <TouchableOpacity style={styles.googleBtn}>
          <Icon name="google" size={20} color="#FDFDFD" />
          <Text style={styles.googleText}>Continue with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.appleBtn}>
          <Icon name="apple" size={20} color="#FDFDFD" />
          <Text style={styles.appleText}>Continue with Apple</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.signupLink} onPress={() => router.push('/signup')}>
          <Text style={styles.signupText}>Don't have an account? <Text style={{ color: '#CEE540' }}>Sign Up</Text></Text>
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
  form: { gap: 16, marginBottom: 24 },
  input: {
    backgroundColor: '#1E1E1E',
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    fontFamily: 'Sora_400Regular',
    color: '#FDFDFD',
  },
  forgot: { alignSelf: 'flex-end' },
  forgotText: { color: '#CEE540', fontFamily: 'Sora_600SemiBold', fontSize: 14 },
  signInBtn: { backgroundColor: '#CEE540', padding: 16, borderRadius: 12, alignItems: 'center' },
  signInText: { fontSize: 16, fontFamily: 'Sora_700Bold', color: '#090B02' },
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
  signupLink: { alignItems: 'center' },
  signupText: { color: '#A0A0A0', fontFamily: 'Sora_400Regular', fontSize: 14 },
});