import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  useColorScheme,
} from 'react-native';
import { useNavigation, useTheme } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { usePlanStore } from '../store/usePlanStore';
import { useThemeStore } from '../store/useThemeStore';
import { TaskItem } from '../components/TaskItem';
import type { Priority, RootStackParamList } from '../types';

type PlanScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Plan'>;

export const PlanScreen: React.FC = () => {
  const { 
    currentPlan, 
    toggleTask, 
    filter, 
    setFilter, 
    clearPlan 
  } = usePlanStore();
  
  const { themeMode } = useThemeStore();
  const navigation = useNavigation<PlanScreenNavigationProp>();
  const theme = useTheme();
  const systemColorScheme = useColorScheme();
  
  const isDarkMode = themeMode === 'dark' || (themeMode === 'auto' && theme.dark);
  const styles = createStyles(isDarkMode);

  const filteredTasks = currentPlan?.tasks.filter(task => 
    filter === 'all' || task.priority === filter
  ) || [];

  const handleClearPlan = () => {
    Alert.alert(
      'Clear Plan',
      'Are you sure you want to clear the current plan?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: clearPlan },
      ]
    );
  };

  const handleCreateNewPlan = () => {
    navigation.navigate('CreatePlan');
  };

  if (!currentPlan) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          No plan generated yet.{'\n'}
          Create a plan to get started!
        </Text>
        <TouchableOpacity
          style={styles.createPlanButton}
          onPress={handleCreateNewPlan}
        >
          <Text style={styles.createPlanButtonText}>
            Create New Plan
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Plan</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity 
            style={styles.createNewButton}
            onPress={handleCreateNewPlan}
          >
            <Text style={styles.createNewButtonText}>New Plan</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleClearPlan}>
            <Text style={styles.clearButton}>Clear</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.filterContainer}>
        {(['all', 'high', 'medium', 'low'] as const).map(priority => (
          <TouchableOpacity
            key={priority}
            style={[
              styles.filterButton,
              filter === priority && styles.filterButtonActive,
            ]}
            onPress={() => setFilter(priority)}
          >
            <Text
              style={[
                styles.filterButtonText,
                filter === priority && styles.filterButtonTextActive,
              ]}
            >
              {priority === 'all' ? 'All' : priority.charAt(0).toUpperCase() + priority.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={toggleTask} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No tasks match the current filter.
            </Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <View style={styles.stats}>
          <Text style={styles.statsText}>
            {currentPlan.tasks.filter(t => t.completed).length} of {currentPlan.tasks.length} tasks completed
          </Text>
        </View>
        
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleCreateNewPlan}
        >
          <Text style={styles.backButtonText}>
            ← Create New Plan
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const createStyles = (isDarkMode: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDarkMode ? '#000000' : '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 0,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: isDarkMode ? '#ffffff' : '#333333',
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  createNewButton: {
    backgroundColor: 'transparent',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  createNewButtonText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
  },
  clearButton: {
    color: '#ff4444',
    fontSize: 16,
    fontWeight: '500',
  },
  filterContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: isDarkMode ? '#2c2c2e' : '#f0f0f0',
  },
  filterButtonActive: {
    backgroundColor: '#007AFF',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: isDarkMode ? '#888888' : '#666666',
  },
  filterButtonTextActive: {
    color: 'white',
  },
  listContent: {
    paddingBottom: 120,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: isDarkMode ? '#cccccc' : '#666666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
  createPlanButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  createPlanButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: isDarkMode ? '#1c1c1e' : 'white',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: isDarkMode ? '#38383a' : '#eeeeee',
  },
  stats: {
    marginBottom: 12,
  },
  statsText: {
    textAlign: 'center',
    fontSize: 14,
    color: isDarkMode ? '#cccccc' : '#666666',
    fontWeight: '500',
  },
  backButton: {
    backgroundColor: 'transparent',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    marginBottom: 15,
    borderColor: isDarkMode ? '#38383a' : '#dddddd',
  },
  backButtonText: {
    color: isDarkMode ? '#ffffff' : '#666666',
    fontSize: 16,
    fontWeight: '500',
  },
});
