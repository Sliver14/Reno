// app/(tabs)/swap.tsx
import { Sora_400Regular, Sora_600SemiBold, Sora_700Bold, useFonts } from '@expo-google-fonts/sora';
import * as Haptics from 'expo-haptics';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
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

const MOCK_RATES = {
  BTC: { price: 68420.00, symbol: 'BTC' },
  ETH: { price: 3420.00, symbol: 'ETH' },
  NGN: { price: 1 / 1600, symbol: 'NGN' }, // ~1 USD = 1600 NGN
};

const SwapScreen = () => {
  let [fontsLoaded] = useFonts({
    Sora_400Regular,
    Sora_600SemiBold,
    Sora_700Bold,
  });

  const insets = useSafeAreaInsets();
  const [fromAsset, setFromAsset] = useState('NGN');
  const [toAsset, setToAsset] = useState('BTC');
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [loading, setLoading] = useState(false);

  // Swap assets
  const handleSwap = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setFromAsset(toAsset);
    setToAsset(fromAsset);
    setFromAmount(toAmount);
    setToAmount('');
  };

  // Calculate conversion
  useEffect(() => {
    if (!fromAmount || isNaN(parseFloat(fromAmount))) {
      setToAmount('');
      return;
    }

    const amount = parseFloat(fromAmount);
    const fromRate = fromAsset === 'NGN' ? MOCK_RATES.NGN.price : MOCK_RATES[fromAsset].price;
    const toRate = toAsset === 'NGN' ? MOCK_RATES.NGN.price : MOCK_RATES[toAsset].price;

    const usdValue = amount * fromRate;
    const converted = usdValue / toRate;

    setLoading(true);
    setTimeout(() => {
      setToAmount(converted.toFixed(toAsset === 'NGN' ? 2 : 6));
      setLoading(false);
    }, 300);
  }, [fromAmount, fromAsset, toAsset]);

  if (!fontsLoaded) return null;

  const assets = ['NGN', 'BTC', 'ETH'];

  return (
    <SafeAreaProvider>
      <KeyboardAvoidingView
        style={[styles.container, { paddingTop: insets.top }]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Swap</Text>
          <Text style={styles.subtitle}>Instant Crypto Swap. Zero Delay.</Text>
        </View>

        <View style={styles.swapCard}>
          {/* From */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>You Pay</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.amountInput}
                placeholder="0.00"
                placeholderTextColor="#666"
                keyboardType="numeric"
                value={fromAmount}
                onChangeText={setFromAmount}
              />
              <TouchableOpacity style={styles.assetSelector}>
                <Text style={styles.assetText}>{fromAsset}</Text>
                <Icon name="chevron-down" size={16} color="#FDFDFD" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Swap Button */}
          <TouchableOpacity style={styles.swapButton} onPress={handleSwap}>
            <Icon name="refresh-cw" size={20} color="#090B02" />
          </TouchableOpacity>

          {/* To */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>You Receive</Text>
            <View style={styles.inputRow}>
              <View style={styles.amountOutput}>
                {loading ? (
                  <ActivityIndicator size="small" color="#CEE540" />
                ) : (
                  <Text style={styles.amountText}>{toAmount || '0.00'}</Text>
                )}
              </View>
              <TouchableOpacity style={styles.assetSelector}>
                <Text style={styles.assetText}>{toAsset}</Text>
                <Icon name="chevron-down" size={16} color="#FDFDFD" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Rate */}
          {fromAmount && toAmount && (
            <View style={styles.rateContainer}>
              <Text style={styles.rateText}>
                1 {fromAsset} ≈ {(parseFloat(toAmount) / parseFloat(fromAmount)).toFixed(6)} {toAsset}
              </Text>
            </View>
          )}
        </View>

        {/* Swap Button */}
        <TouchableOpacity
          style={[
            styles.actionButton,
            (!fromAmount || parseFloat(fromAmount) <= 0) && styles.actionButtonDisabled,
          ]}
          disabled={!fromAmount || parseFloat(fromAmount) <= 0}
          onPress={() => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            // TODO: Execute swap
          }}
        >
          <Text style={styles.actionButtonText}>Swap Now</Text>
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </KeyboardAvoidingView>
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
  swapCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#A0A0A0',
    fontFamily: 'Sora_600SemiBold',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amountInput: {
    fontSize: 28,
    fontFamily: 'Sora_700Bold',
    color: '#FDFDFD',
    flex: 1,
    paddingVertical: 8,
  },
  amountOutput: {
    flex: 1,
    justifyContent: 'center',
  },
  amountText: {
    fontSize: 28,
    fontFamily: 'Sora_700Bold',
    color: '#FDFDFD',
  },
  assetSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A2A2A',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  assetText: {
    fontSize: 16,
    fontFamily: 'Sora_600SemiBold',
    color: '#FDFDFD',
    marginRight: 4,
  },
  swapButton: {
    alignSelf: 'center',
    backgroundColor: '#CEE540',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
  },
  rateContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#4A4A4A',
  },
  rateText: {
    fontSize: 12,
    color: '#A0A0A0',
    fontFamily: 'Sora_400Regular',
    textAlign: 'center',
  },
  actionButton: {
    backgroundColor: '#CEE540',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionButtonDisabled: {
    backgroundColor: '#2A2A2A',
  },
  actionButtonText: {
    fontSize: 16,
    fontFamily: 'Sora_700Bold',
    color: '#090B02',
  },
});

export default SwapScreen;