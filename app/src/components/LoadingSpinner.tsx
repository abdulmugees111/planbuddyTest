import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useThemeStore } from '../store/useThemeStore';

export const LoadingSpinner: React.FC = () => {
  const [dots, setDots] = useState('');
  const theme = useTheme();
  const { themeMode } = useThemeStore();
  
  const isDarkMode = themeMode === 'dark' || (themeMode === 'auto' && theme.dark);

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? '#000000' : '#f5f5f5' }]}>
      <ActivityIndicator size="large" color="#007AFF" />
      <Text style={[styles.text, { color: isDarkMode ? '#ffffff' : '#666666' }]}>
        AI is generating your plan{dots}
      </Text>
      <Text style={[styles.subtext, { color: isDarkMode ? '#cccccc' : '#999999' }]}>
        This may take a few seconds
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  text: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: '600',
  },
  subtext: {
    marginTop: 8,
    fontSize: 14,
  },
});
