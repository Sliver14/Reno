// app/(tabs)/invest.tsx
import { Sora_400Regular, Sora_600SemiBold, Sora_700Bold, useFonts } from '@expo-google-fonts/sora';
import * as Haptics from 'expo-haptics';
import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Feather';

const EarnScreen = ({ navigation }) => {
  let [fontsLoaded] = useFonts({
    Sora_400Regular,
    Sora_600SemiBold,
    Sora_700Bold,
  });

  const insets = useSafeAreaInsets();

  if (!fontsLoaded) return null;

  const savingsPlans = [
    {
      id: 1,
      title: 'Fixed Savings',
      subtitle: 'Lock funds for 30–365 days',
      apy: '12%',
      min: '₦10,000',
      icon: 'https://placehold.co/56x56/090B02/CEE540?text=FS',
      color: '#CEE540',
    },
    {
      id: 2,
      title: 'Flexible Savings',
      subtitle: 'Earn daily, withdraw anytime',
      apy: '8%',
      min: '₦1,000',
      icon: 'https://placehold.co/56x56/090B02/FFBD00?text=FX',
      color: '#FFBD00',
    },
    {
      id: 3,
      title: 'Crypto Staking',
      subtitle: 'Stake BTC/ETH, earn rewards',
      apy: '6%',
      min: '0.001 BTC',
      icon: 'https://placehold.co/56x56/F7931A/FFFFFF?text=ST',
      color: '#F7931A',
    },
  ];

  const totalEarned = 28450.00;
  const activePlans = 2;

  const handlePlanPress = (plan) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate('plan-details', { plan });
  };

  return (
    <SafeAreaProvider>
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Earn</Text>
            <Text style={styles.subtitle}>Grow your money with high-yield savings</Text>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>₦{totalEarned.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Total Earned</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{activePlans}</Text>
              <Text style={styles.statLabel}>Active Plans</Text>
            </View>
          </View>

          {/* Savings Plans */}
          <Text style={styles.sectionTitle}>Available Plans</Text>
          <View style={styles.plansContainer}>
            {savingsPlans.map((plan) => (
              <TouchableOpacity
                key={plan.id}
                style={styles.planCard}
                onPress={() => handlePlanPress(plan)}
                activeOpacity={0.8}
              >
                <View style={styles.planHeader}>
                  <Image source={{ uri: plan.icon }} style={styles.planIcon} />
                  <View>
                    <Text style={styles.planTitle}>{plan.title}</Text>
                    <Text style={styles.planSubtitle}>{plan.subtitle}</Text>
                  </View>
                </View>

                <View style={styles.planDetails}>
                  <View>
                    <Text style={styles.apyLabel}>APY</Text>
                    <Text style={styles.apyValue}>{plan.apy}</Text>
                  </View>
                  <View style={styles.divider} />
                  <View>
                    <Text style={styles.minLabel}>Min. Deposit</Text>
                    <Text style={styles.minValue}>{plan.min}</Text>
                  </View>
                </View>

                <View style={[styles.startButton, { backgroundColor: plan.color }]}>
                  <Text style={styles.startButtonText}>Start Earning</Text>
                  <Icon name="arrow-right" size={16} color="#090B02" />
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Referral */}
          <TouchableOpacity style={styles.referralCard}>
            <Icon name="gift" size={32} color="#CEE540" />
            <View style={styles.referralText}>
              <Text style={styles.referralTitle}>Invite & Earn</Text>
              <Text style={styles.referralSubtitle}>Get ₦500 per friend</Text>
            </View>
            <Icon name="chevron-right" size={20} color="#A0A0A0" />
          </TouchableOpacity>

          <View style={{ height: 100 }} />
        </ScrollView>
      </View>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090B02',
    paddingHorizontal: 24,
  },
  header: {
    marginTop: 32,
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Sora_700Bold',
    color: '#FDFDFD',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Sora_400Regular',
    color: '#A0A0A0',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statCard: {
    backgroundColor: '#1E1E1E',
    padding: 16,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 6,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontFamily: 'Sora_700Bold',
    color: '#FDFDFD',
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Sora_400Regular',
    color: '#A0A0A0',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Sora_600SemiBold',
    color: '#FDFDFD',
    marginBottom: 16,
  },
  plansContainer: {
    gap: 16,
    marginBottom: 32,
  },
  planCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    gap: 16,
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  planIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 16,
  },
  planTitle: {
    fontSize: 16,
    fontFamily: 'Sora_600SemiBold',
    color: '#FDFDFD',
  },
  planSubtitle: {
    fontSize: 12,
    fontFamily: 'Sora_400Regular',
    color: '#A0A0A0',
  },
  planDetails: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  apyLabel: {
    fontSize: 12,
    color: '#A0A0A0',
    fontFamily: 'Sora_400Regular',
  },
  apyValue: {
    fontSize: 18,
    fontFamily: 'Sora_700Bold',
    color: '#CEE540',
  },
  divider: {
    width: 1,
    height: 32,
    backgroundColor: '#4A4A4A',
  },
  minLabel: {
    fontSize: 12,
    color: '#A0A0A0',
    fontFamily: 'Sora_400Regular',
  },
  minValue: {
    fontSize: 14,
    fontFamily: 'Sora_600SemiBold',
    color: '#FDFDFD',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  startButtonText: {
    fontSize: 14,
    fontFamily: 'Sora_700Bold',
    color: '#090B02',
  },
  referralCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderWidth: 1,
    borderColor: '#4A4A4A',
    borderStyle: 'dashed',
  },
  referralText: {
    flex: 1,
  },
  referralTitle: {
    fontSize: 16,
    fontFamily: 'Sora_600SemiBold',
    color: '#FDFDFD',
  },
  referralSubtitle: {
    fontSize: 12,
    fontFamily: 'Sora_400Regular',
    color: '#A0A0A0',
  },
});

export default EarnScreen;