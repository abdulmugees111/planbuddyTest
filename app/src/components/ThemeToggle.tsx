import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import { useThemeStore } from '../store/useThemeStore';

export const ThemeToggle: React.FC = () => {
  const theme = useTheme();
  const { themeMode, toggleTheme } = useThemeStore();

  const getCurrentThemeIcon = () => {
    if (themeMode === 'auto') {
      return 'contrast' as const;
    } else if (themeMode === 'dark') {
      return 'moon' as const;
    } else {
      return 'sunny' as const;
    }
  };

  const getCurrentThemeColor = () => {
    if (themeMode === 'auto') {
      return theme.dark ? '#FFD700' : '#FFA500';
    } else if (themeMode === 'dark') {
      return '#BB86FC';
    } else {
      return '#FFA500';
    }
  };

  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={toggleTheme}
      accessibilityLabel="Toggle theme"
      accessibilityHint="Switch between light, dark, and auto theme modes"
    >
      <Ionicons 
        name={getCurrentThemeIcon()} 
        size={24} 
        color={getCurrentThemeColor()} 
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
    marginRight: 8,
    borderRadius: 8,
  },
});