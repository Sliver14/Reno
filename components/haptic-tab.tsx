// components/haptic-tab.tsx
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Platform, TouchableOpacity } from 'react-native';

export function HapticTab(props: any) {
  return (
    <TouchableOpacity
      {...props}
      onPress={(e) => {
        if (Platform.OS !== 'web') {
          Haptics.selectionAsync();
        }
        props.onPress?.(e);
      }}
    />
  );
}