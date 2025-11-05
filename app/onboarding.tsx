// app/onboarding.tsx
import { Sora_400Regular, Sora_600SemiBold, Sora_700Bold, useFonts } from '@expo-google-fonts/sora';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { FlatList } from 'react-native-gesture-handler';

const { width } = Dimensions.get('window');

const slides = [
  {
    title: 'Instant Crypto Swap. Zero Delay.',
    subtitle: 'Swap NGN to BTC, ETH in seconds.',
    image: 'https://images.unsplash.com/photo-1621508036316-2f20ecb364ab?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Simplifying crypto payments for Africa.',
    subtitle: 'Pay bills, airtime, data with crypto.',
    image: 'https://images.unsplash.com/photo-1620325867502-221cfb5faa5f?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Earn High-Yield on Your Savings',
    subtitle: 'Up to 12% APY on NGN & crypto.',
    image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=600&q=80',
  },
];


export default function OnboardingScreen() {
  const [fontsLoaded] = useFonts({ Sora_700Bold, Sora_600SemiBold, Sora_400Regular });
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const flatListRef = React.useRef(null);

  if (!fontsLoaded) return null;

  const renderItem = ({ item }) => (
    <View style={styles.slide}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </View>
  );

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      router.replace('/signin');
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, currentIndex === i && styles.activeDot]}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextText}>
            {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
          <Feather name="arrow-right" size={20} color="#090B02" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#090B02' },
  slide: { width, paddingHorizontal: 40, justifyContent: 'center' },
  image: { width: 300, height: 300, borderRadius: 20, alignSelf: 'center' },
  title: { fontSize: 24, fontFamily: 'Sora_700Bold', color: '#FDFDFD', textAlign: 'center', marginTop: 32 },
  subtitle: { fontSize: 16, fontFamily: 'Sora_400Regular', color: '#A0A0A0', textAlign: 'center', marginTop: 12 },
  footer: { position: 'absolute', bottom: 60, left: 0, right: 0, alignItems: 'center' },
  dots: { flexDirection: 'row', marginBottom: 24 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#4A4A4A', marginHorizontal: 4 },
  activeDot: { backgroundColor: '#e3c82e', width: 24 },
  nextBtn: { backgroundColor: '#e3c82e', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 14, borderRadius: 12, gap: 8 },
  nextText: { fontSize: 16, fontFamily: 'Sora_700Bold', color: '#090B02' },
});