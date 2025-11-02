// app/onboarding.tsx
import { Sora_400Regular, Sora_600SemiBold, Sora_700Bold, useFonts } from '@expo-google-fonts/sora';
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
import Icon from 'react-native-vector-icons/Feather';

const { width } = Dimensions.get('window');

const slides = [
  {
    title: 'Instant Crypto Swap. Zero Delay.',
    subtitle: 'Swap NGN to BTC, ETH in seconds.',
    image: 'https://placehold.co/300x300/090B02/CEE540?text=Swap',
  },
  {
    title: 'Simplifying crypto payments for Africa.',
    subtitle: 'Pay bills, airtime, data with crypto.',
    image: 'https://placehold.co/300x300/090B02/FFBD00?text=Pay',
  },
  {
    title: 'Earn High-Yield on Your Savings',
    subtitle: 'Up to 12% APY on NGN & crypto.',
    image: 'https://placehold.co/300x300/F7931A/FFFFFF?text=Earn',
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
          <Icon name="arrow-right" size={20} color="#090B02" />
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
  activeDot: { backgroundColor: '#CEE540', width: 24 },
  nextBtn: { backgroundColor: '#CEE540', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 14, borderRadius: 12, gap: 8 },
  nextText: { fontSize: 16, fontFamily: 'Sora_700Bold', color: '#090B02' },
});