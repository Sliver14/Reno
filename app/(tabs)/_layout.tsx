// app/(tabs)/_layout.tsx
// import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  // ---- TAB BAR HEIGHT -------------------------------------------------
  // 80 = 56 (icon+label) + 12 top + 12 bottom
  // On Android we add the system nav height (insets.bottom)
  const tabBarHeight = 80 + (Platform.OS === 'android' ? insets.bottom : 0);

  // ---- TAB BAR STYLES -------------------------------------------------
  const tabBarStyle = StyleSheet.flatten([
    {
      backgroundColor: Colors.dark,          // #090B02
      borderTopColor: '#4A4A4A',
      borderTopWidth: 1,
      height: tabBarHeight,
      paddingTop: 12,
      // borderRadius: 30,
      // Android: push the bar above the system nav
      paddingBottom: Platform.OS === 'android' ? insets.bottom : 30,
    },
  ]);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle,
        tabBarLabelStyle: {
          fontFamily: 'Sora_600SemiBold',
          fontSize: 10,
          marginTop: 4,
        },
        tabBarActiveTintColor: Colors.primary,   // #e3c82e
        tabBarInactiveTintColor: '#A0A0A0',
      }}
    >
      {/* ---------- HOME ---------- */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Feather name="home" size={24} color={color} />,
          // tabBarButton: (props) => <HapticTab {...props} />,
        }}
      />

      {/* ---------- SWAP ---------- */}
      <Tabs.Screen
        name="swap"
        options={{
          title: 'Swap',
          tabBarIcon: ({ color }) => <Feather name="refresh-cw" size={24} color={color} />,
          // tabBarButton: (props) => <HapticTab {...props} />,
        }}
      />

      {/* ---------- WALLETS ---------- */}
      <Tabs.Screen
        name="wallets"
        options={{
          title: 'Wallets',
          tabBarIcon: ({ color }) => <Feather name="credit-card" size={24} color={color} />,
          // tabBarButton: (props) => <HapticTab {...props} />,
        }}
      />

      {/* ---------- EARN ---------- */}
      <Tabs.Screen
        name="invest"
        options={{
          title: 'Earn',
          tabBarIcon: ({ color }) => <Feather name="trending-up" size={24} color={color} />,
          // tabBarButton: (props) => <HapticTab {...props} />,
        }}
      />

      {/* ---------- PROFILE ---------- */}
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <Feather name="user" size={24} color={color} />,
          // tabBarButton: (props) => <HapticTab {...props} />,
        }}
      />
    </Tabs>
  );
}