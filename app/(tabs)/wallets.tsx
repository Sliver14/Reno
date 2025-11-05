// app/(tabs)/wallets.tsx
import { Sora_400Regular, Sora_600SemiBold, Sora_700Bold, useFonts } from '@expo-google-fonts/sora';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const WalletsScreen = ({ navigation }) => {
  let [fontsLoaded] = useFonts({
    Sora_400Regular,
    Sora_600SemiBold,
    Sora_700Bold,
  });

  const insets = useSafeAreaInsets();

  if (!fontsLoaded) return null;

  const wallets = [
    {
      name: 'Naira Wallet',
      symbol: 'NGN',
      balance: 125000.00,
      iconName: 'dollar-sign',
      iconColor: '#e3c82e',
      deposit: true,
      withdraw: true,
    },
    {
      name: 'Bitcoin Wallet',
      symbol: 'BTC',
      balance: 0.00215,
      usd: 147.09,
      iconName: 'circle',
      iconColor: '#F7931A',
      deposit: true,
      withdraw: true,
    },
    {
      name: 'Ethereum Wallet',
      symbol: 'ETH',
      balance: 0.085,
      usd: 290.70,
      iconName: 'circle',
      iconColor: '#627EEA',
      deposit: true,
      withdraw: true,
    },
  ];

  const handleAction = (action: string, symbol: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate('wallet-action', { action, symbol });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>My Wallets</Text>
            <Text style={styles.subtitle}>Deposit, Withdraw, or Swap Instantly</Text>
          </View>

          {/* Wallet List */}
          <View style={styles.walletList}>
            {wallets.map((wallet, i) => (
              <View key={i} style={styles.walletCard}>
                <View style={styles.walletInfo}>
                  <View style={[styles.walletIcon, { backgroundColor: wallet.iconColor }]}>
                    <Feather name={wallet.iconName} size={24} color="#FFFFFF" />
                  </View>
                  <View>
                    <Text style={styles.walletName}>{wallet.name}</Text>
                    <Text style={styles.walletSymbol}>{wallet.symbol}</Text>
                  </View>
                </View>

                <View style={styles.walletBalance}>
                  <Text style={styles.balanceMain}>
                    {wallet.symbol === 'NGN'
                      ? `₦${wallet.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
                      : `${wallet.balance.toFixed(6)} ${wallet.symbol}`}
                  </Text>
                  {wallet.usd && (
                    <Text style={styles.balanceUSD}>≈ ${wallet.usd.toFixed(2)}</Text>
                  )}
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                  {wallet.deposit && (
                    <TouchableOpacity
                      style={styles.actionBtn}
                      onPress={() => handleAction('deposit', wallet.symbol)}
                    >
                      <Feather name="arrow-down-left" size={16} color="#e3c82e" />
                      <Text style={styles.actionText}>Deposit</Text>
                    </TouchableOpacity>
                  )}
                  {wallet.withdraw && (
                    <TouchableOpacity
                      style={styles.actionBtn}
                      onPress={() => handleAction('withdraw', wallet.symbol)}
                    >
                      <Feather name="arrow-up-right" size={16} color="#e3c82e" />
                      <Text style={styles.actionText}>Withdraw</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </View>

          {/* Add Wallet */}
          <TouchableOpacity style={styles.addWalletBtn}>
            <Feather name="plus" size={20} color="#e3c82e" />
            <Text style={styles.addWalletText}>Add New Wallet</Text>
          </TouchableOpacity>

          <View style={{ height: 100 }} />
        </ScrollView>
      </View>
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
  walletList: {
    gap: 16,
    marginBottom: 24,
  },
  walletCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'column',
    gap: 16,
  },
  walletInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  walletIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  walletName: {
    fontSize: 16,
    fontFamily: 'Sora_600SemiBold',
    color: '#FDFDFD',
  },
  walletSymbol: {
    fontSize: 12,
    fontFamily: 'Sora_400Regular',
    color: '#A0A0A0',
  },
  walletBalance: {
    alignItems: 'flex-end',
  },
  balanceMain: {
    fontSize: 18,
    fontFamily: 'Sora_700Bold',
    color: '#FDFDFD',
  },
  balanceUSD: {
    fontSize: 12,
    fontFamily: 'Sora_400Regular',
    color: '#A0A0A0',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A2A2A',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  actionText: {
    fontSize: 12,
    fontFamily: 'Sora_600SemiBold',
    color: '#e3c82e',
  },
  addWalletBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E1E1E',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#4A4A4A',
    borderStyle: 'dashed',
    gap: 8,
  },
  addWalletText: {
    fontSize: 14,
    fontFamily: 'Sora_600SemiBold',
    color: '#e3c82e',
  },
});

export default WalletsScreen;