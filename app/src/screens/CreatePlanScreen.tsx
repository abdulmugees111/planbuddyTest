import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useNavigation, useTheme } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { usePlanStore } from '../store/usePlanStore';
import { useThemeStore } from '../store/useThemeStore';
import { LoadingSpinner } from '../components/LoadingSpinner';
import type { Horizon, RootStackParamList } from '../types';

type CreatePlanScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CreatePlan'>;

export const CreatePlanScreen: React.FC = () => {
  const [goal, setGoal] = useState('');
  const [horizon, setHorizon] = useState<Horizon>('today');
  const navigation = useNavigation<CreatePlanScreenNavigationProp>();
  const theme = useTheme();
  const { themeMode } = useThemeStore();
  
  const { generatePlan, loading, error, clearError, currentPlan } = usePlanStore();

  const isDarkMode = themeMode === 'dark' || (themeMode === 'auto' && theme.dark);

  const styles = createStyles(isDarkMode);

  const handleGeneratePlan = async () => {
    if (!goal.trim()) {
      Alert.alert('Error', 'Please enter a goal');
      return;
    }

    await generatePlan(goal.trim(), horizon);
  };

  const handleViewPlan = () => {
    navigation.navigate('Plan');
  };

  React.useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
      clearError();
    }
  }, [error, clearError]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Create Your Plan</Text>
        <Text style={styles.subtitle}>
          Turn your goals into actionable tasks
        </Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>What's your goal?</Text>
          <TextInput
            style={styles.textInput}
            placeholder="e.g., Get ready to launch an ecommerce store"
            placeholderTextColor={isDarkMode ? '#888' : '#999'}
            value={goal}
            onChangeText={setGoal}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Time Horizon</Text>
          <View style={styles.horizonContainer}>
            <TouchableOpacity
              style={[
                styles.horizonButton,
                horizon === 'today' && styles.horizonButtonActive,
              ]}
              onPress={() => setHorizon('today')}
            >
              <Text
                style={[
                  styles.horizonButtonText,
                  horizon === 'today' && styles.horizonButtonTextActive,
                ]}
              >
                Today
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.horizonButton,
                horizon === 'week' && styles.horizonButtonActive,
              ]}
              onPress={() => setHorizon('week')}
            >
              <Text
                style={[
                  styles.horizonButtonText,
                  horizon === 'week' && styles.horizonButtonTextActive,
                ]}
              >
                This Week
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.generateButton,
            (!goal.trim() || loading) && styles.generateButtonDisabled,
          ]}
          onPress={handleGeneratePlan}
          disabled={!goal.trim() || loading}
        >
          <Text style={styles.generateButtonText}>
            Generate Plan
          </Text>
        </TouchableOpacity>

        {/* View Plan Button - Only show if there's a current plan */}
        {currentPlan && (
          <TouchableOpacity
            style={styles.viewPlanButton}
            onPress={handleViewPlan}
          >
            <Text style={styles.viewPlanButtonText}>
              View My Plan →
            </Text>
          </TouchableOpacity>
        )}     
      </View>
    </ScrollView>
  );
};

const createStyles = (isDarkMode: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDarkMode ? '#000000' : '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: isDarkMode ? '#ffffff' : '#333333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    color: isDarkMode ? '#cccccc' : '#666666',
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: isDarkMode ? '#ffffff' : '#333333',
  },
  textInput: {
    backgroundColor: isDarkMode ? '#1c1c1e' : 'white',
    borderWidth: 1,
    borderColor: isDarkMode ? '#38383a' : '#dddddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 80,
    color: isDarkMode ? '#ffffff' : '#333333',
  },
  horizonContainer: {
    flexDirection: 'row',
    borderRadius: 8,
    backgroundColor: isDarkMode ? '#2c2c2e' : '#f0f0f0',
    padding: 4,
  },
  horizonButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  horizonButtonActive: {
    backgroundColor: isDarkMode ? '#38383a' : 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  horizonButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: isDarkMode ? '#888888' : '#666666',
  },
  horizonButtonTextActive: {
    color: '#007AFF',
  },
  generateButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 12,
  },
  generateButtonDisabled: {
    backgroundColor: isDarkMode ? '#38383a' : '#cccccc',
  },
  generateButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  viewPlanButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#007AFF',
    marginBottom: 12,
  },
  viewPlanButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
