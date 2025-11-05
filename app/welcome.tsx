// app/welcome.tsx
import { Sora_700Bold, useFonts } from '@expo-google-fonts/sora';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
  const [fontsLoaded] = useFonts({ Sora_700Bold });
  const router = useRouter();

  useEffect(() => {
    if (!fontsLoaded) return;
    const timer = setTimeout(() => {
      router.replace('/onboarding');
    }, 2500);
    return () => clearTimeout(timer);
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        {/* Replace Lottie with static logo */}
        <Image
          source={require('../assets/images/icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        {/* <Text style={styles.title}>Reno</Text> */}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090B02', // Dark theme background
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Sora_700Bold',
    color: '#CEE540', // Your accent color
    marginTop: 16,
  },
});
