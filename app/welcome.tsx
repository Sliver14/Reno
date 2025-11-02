// app/welcome.tsx
import { Sora_700Bold, useFonts } from '@expo-google-fonts/sora';
import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function WelcomeScreen() {
  const [fontsLoaded] = useFonts({ Sora_700Bold });
  const router = useRouter();

  // Auto-advance after animation (2.5 s)
  useEffect(() => {
    if (!fontsLoaded) return;
    const timer = setTimeout(() => {
      router.replace('/onboarding');
    }, 2500);
    return () => clearTimeout(timer);
  }, [fontsLoaded, router]);

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <LottieView
        source={require('../assets/lottie/reno-logo.json')}
        autoPlay
        loop={false}
        style={styles.lottie}
      />
      <Text style={styles.title}>Reno</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090B02',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lottie: { width: 200, height: 200 },
  title: {
    fontSize: 32,
    fontFamily: 'Sora_700Bold',
    color: '#CEE540',
    marginTop: 16,
  },
});