// app/(tabs)/profile.tsx
import { Sora_400Regular, Sora_600SemiBold, Sora_700Bold, useFonts } from '@expo-google-fonts/sora';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ProfileScreen = ({ navigation }) => {
  let [fontsLoaded] = useFonts({
    Sora_400Regular,
    Sora_600SemiBold,
    Sora_700Bold,
  });

  const insets = useSafeAreaInsets();

  if (!fontsLoaded) return null;

  const user = {
    name: 'John Doe',
    email: 'john.doe@reno.app',
    kyc: 'Verified', // or "Pending"
  };

  const menuItems = [
    {
      title: 'Personal Info',
      icon: 'user',
      onPress: () => navigation.navigate('personal-info'),
    },
    {
      title: 'KYC Verification',
      icon: 'shield',
      badge: user.kyc === 'Verified' ? 'Verified' : 'Pending',
      onPress: () => navigation.navigate('kyc'),
    },
    {
      title: 'Security',
      icon: 'lock',
      onPress: () => navigation.navigate('security'),
    },
    {
      title: 'Notifications',
      icon: 'bell',
      onPress: () => navigation.navigate('notifications'),
    },
    {
      title: 'Help & Support',
      icon: 'help-circle',
      onPress: () => Linking.openURL('https://reno.app/support'),
    },
    {
      title: 'Rate App',
      icon: 'star',
      onPress: () => Linking.openURL('https://play.google.com/store/apps/details?id=com.reno'),
    },
    {
      title: 'Logout',
      icon: 'log-out',
      danger: true,
      onPress: () => navigation.navigate('logout'),
    },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Profile</Text>
            <Text style={styles.subtitle}>Manage your account & security</Text>
          </View>

          {/* User Card */}
          <View style={styles.userCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>JD</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
              <View style={styles.kycBadge}>
                <Feather name="check-circle" size={14} color="#090B02" />
                <Text style={styles.kycText}>{user.kyc}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.editBtn}>
              <Feather name="edit-2" size={18} color="#e3c82e" />
            </TouchableOpacity>
          </View>

          {/* Menu */}
          <View style={styles.menu}>
            {menuItems.map((item, i) => (
              <TouchableOpacity
                key={i}
                style={styles.menuItem}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  item.onPress();
                }}
                activeOpacity={0.8}
              >
                <View style={styles.menuLeft}>
                  <Feather name={item.icon} size={20} color={item.danger ? '#FF3B30' : '#e3c82e'} />
                  <Text style={[styles.menuTitle, item.danger && styles.dangerText]}>
                    {item.title}
                  </Text>
                </View>
                <View style={styles.menuRight}>
                  {item.badge && (
                    <View style={[
                      styles.badge,
                      item.badge === 'Verified' ? styles.verifiedBadge : styles.pendingBadge
                    ]}>
                      <Text style={[
                        styles.badgeText,
                        item.badge === 'Verified' ? styles.verifiedText : styles.pendingText
                      ]}>
                        {item.badge}
                      </Text>
                    </View>
                  )}
                  <Feather name="chevron-right" size={20} color="#A0A0A0" />
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* App Version */}
          <Text style={styles.version}>Reno v1.0.0</Text>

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
  userCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
    backgroundColor: '#e3c82e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontFamily: 'Sora_700Bold',
    color: '#090B02',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontFamily: 'Sora_700Bold',
    color: '#FDFDFD',
  },
  userEmail: {
    fontSize: 14,
    fontFamily: 'Sora_400Regular',
    color: '#A0A0A0',
    marginTop: 2,
  },
  kycBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e3c82e',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 8,
  },
  kycText: {
    fontSize: 12,
    fontFamily: 'Sora_600SemiBold',
    color: '#090B02',
    marginLeft: 4,
  },
  editBtn: {
    padding: 8,
  },
  menu: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#4A4A4A',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuTitle: {
    fontSize: 16,
    fontFamily: 'Sora_600SemiBold',
    color: '#FDFDFD',
  },
  dangerText: {
    color: '#FF3B30',
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  verifiedBadge: {
    backgroundColor: '#e3c82e',
  },
  pendingBadge: {
    backgroundColor: '#FFBD00',
  },
  badgeText: {
    fontSize: 10,
    fontFamily: 'Sora_600SemiBold',
  },
  verifiedText: {
    color: '#090B02',
  },
  pendingText: {
    color: '#090B02',
  },
  version: {
    fontSize: 12,
    fontFamily: 'Sora_400Regular',
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
});

export default ProfileScreen;