// app/(tabs)/index.tsx
import { Sora_400Regular, Sora_600SemiBold, Sora_700Bold, useFonts } from '@expo-google-fonts/sora';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // Fixed deprecation

// Use Expo Vector Icons instead
import { Feather } from '@expo/vector-icons';

const HomeScreen = ({ navigation }) => {
  let [fontsLoaded] = useFonts({
    Sora_400Regular,
    Sora_600SemiBold,
    Sora_700Bold,
  });

  const insets = useSafeAreaInsets();

  if (!fontsLoaded) return null;

  const totalBalance = 0.00;
  const assets = [
    { name: 'Naira', symbol: 'NGN', balance: 0.00, iconName: 'dollar-sign', iconColor: '#e3c82e' },
    { name: 'Bitcoin', symbol: 'BTC', balance: 0.0000, iconName: 'circle', iconColor: '#F7931A' },
    { name: 'Ethereum', symbol: 'ETH', balance: 0.0000, iconName: 'circle', iconColor: '#627EEA' },
  ];

  const quickActions = [
    { label: 'Swap', name: 'refresh-cw', onPress: () => navigation.navigate('swap') },
    { label: 'Deposit', name: 'arrow-down-left', onPress: () => console.log('Deposit') },
    { label: 'Bills', name: 'file-text', onPress: () => navigation.navigate('bills') }, // Fixed icon
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.balanceLabel}>Total Balance</Text>
              <Text style={styles.balance}>₦{totalBalance.toFixed(2)}</Text>
            </View>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>JD</Text>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.actionsGrid}>
            {quickActions.map((action, i) => (
              <TouchableOpacity key={i} style={styles.actionCard} onPress={action.onPress}>
                <Feather name={action.name} size={24} color="#e3c82e" />
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* My Assets */}
          <Text style={styles.sectionTitle}>My Assets</Text>
          <View style={styles.assetsContainer}>
            {assets.map((asset, i) => (
              <View key={i} style={styles.assetRow}>
                <View style={styles.assetInfo}>
                  <View style={[styles.assetIcon, { backgroundColor: asset.iconColor }]}>
                    <Feather name={asset.iconName} size={20} color="#FFFFFF" />
                  </View>
                  <View>
                    <Text style={styles.assetName}>{asset.name}</Text>
                    <Text style={styles.assetSymbol}>{asset.symbol}</Text>
                  </View>
                </View>
                <View style={styles.assetBalance}>
                  <Text style={styles.assetBalanceMain}>
                    {asset.symbol === 'NGN'
                      ? `₦${asset.balance.toFixed(2)}`
                      : `${asset.balance.toFixed(4)} ${asset.symbol}`}
                  </Text>
                  <Text style={styles.assetBalanceUSD}>$0.00</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Bottom Navigation (handled by Tabs, but if custom: */}
        {/* ... */}
      </View>
  );
};

// Styles (same as before)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#090B02' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 32, paddingBottom: 24 },
  balanceLabel: { fontSize: 14, color: '#A0A0A0', fontFamily: 'Sora_400Regular' },
  balance: { fontSize: 32, fontWeight: '700', color: '#FDFDFD', fontFamily: 'Sora_700Bold' },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#2A2A2A', justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 18, fontWeight: 'bold', color: '#FDFDFD', fontFamily: 'Sora_700Bold' },
  actionsGrid: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 32 },
  actionCard: { backgroundColor: '#1E1E1E', padding: 16, borderRadius: 12, alignItems: 'center', flex: 1, marginHorizontal: 6 },
  actionLabel: { marginTop: 8, fontSize: 13, color: '#FDFDFD', fontFamily: 'Sora_600SemiBold' },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#FDFDFD', paddingHorizontal: 24, marginBottom: 16, fontFamily: 'Sora_600SemiBold' },
  assetsContainer: { paddingHorizontal: 24, paddingBottom: 100 },
  assetRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1E1E1E', padding: 16, borderRadius: 12, marginBottom: 12 },
  assetInfo: { flexDirection: 'row', alignItems: 'center' },
  assetIcon: { width: 40, height: 40, borderRadius: 20, marginRight: 12, justifyContent: 'center', alignItems: 'center' },
  assetName: { fontSize: 16, color: '#FDFDFD', fontFamily: 'Sora_600SemiBold' },
  assetSymbol: { fontSize: 12, color: '#A0A0A0', fontFamily: 'Sora_400Regular' },
  assetBalance: { alignItems: 'flex-end' },
  assetBalanceMain: { fontSize: 16, color: '#FDFDFD', fontFamily: 'Sora_600SemiBold' },
  assetBalanceUSD: { fontSize: 12, color: '#A0A0A0', fontFamily: 'Sora_400Regular' },
});

export default HomeScreen;

