import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useThemeStore } from '../store/useThemeStore';
import { Task } from '../types';
import { getPriorityColor, formatDate } from '../utils';

interface TaskItemProps {
  task: Task;
  onToggle: (taskId: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle }) => {
  const theme = useTheme();
  const { themeMode } = useThemeStore();
  
  const isDarkMode = themeMode === 'dark' || (themeMode === 'auto' && theme.dark);
  const styles = createStyles(isDarkMode);

  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={() => onToggle(task.id)}
      activeOpacity={0.7}
    >
      <View style={styles.checkbox}>
        {task.completed && <View style={styles.checkboxInner} />}
      </View>
      
      <View style={styles.content}>
        <Text style={[
          styles.title,
          task.completed && styles.completedTitle
        ]}>
          {task.emoji && `${task.emoji} `}{task.title}
        </Text>
        
        {task.notes && (
          <Text style={styles.notes}>{task.notes}</Text>
        )}
        
        <View style={styles.meta}>
          <Text style={styles.date}>
            {formatDate(task.dueDate)}
          </Text>
          <View style={[
            styles.priorityBadge,
            { backgroundColor: getPriorityColor(task.priority) }
          ]}>
            <Text style={styles.priorityText}>
              {task.priority.toUpperCase()}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const createStyles = (isDarkMode: boolean) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: isDarkMode ? '#1c1c1e' : 'white',
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: isDarkMode ? 0.3 : 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#007AFF',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkboxInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#007AFF',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
    color: isDarkMode ? '#ffffff' : '#333333',
    lineHeight: 20,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: isDarkMode ? '#888888' : '#666666',
  },
  notes: {
    fontSize: 14,
    color: isDarkMode ? '#cccccc' : '#666666',
    marginBottom: 8,
    lineHeight: 18,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 12,
    color: isDarkMode ? '#888888' : '#999999',
    fontWeight: '500',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 10,
    color: 'white',
    fontWeight: 'bold',
  },
});

// import React from 'react';
// import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
// import { Task } from '../types';
// import { getPriorityColor, formatDate } from '../utils';

// interface TaskItemProps {
//   task: Task;
//   onToggle: (taskId: string) => void;
// }

// export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle }) => {
//   return (
//     <TouchableOpacity 
//       style={styles.container}
//       onPress={() => onToggle(task.id)}
//     >
//       <View style={styles.checkbox}>
//         {task.completed && <View style={styles.checkboxInner} />}
//       </View>
      
//       <View style={styles.content}>
//         <Text style={[
//           styles.title,
//           task.completed && styles.completedTitle
//         ]}>
//           {task.emoji && `${task.emoji} `}{task.title}
//         </Text>
        
//         {task.notes && (
//           <Text style={styles.notes}>{task.notes}</Text>
//         )}
        
//         <View style={styles.meta}>
//           <Text style={styles.date}>
//             {formatDate(task.dueDate)}
//           </Text>
//           <View style={[
//             styles.priorityBadge,
//             { backgroundColor: getPriorityColor(task.priority) }
//           ]}>
//             <Text style={styles.priorityText}>
//               {task.priority.toUpperCase()}
//             </Text>
//           </View>
//         </View>
//       </View>
//     </TouchableOpacity>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     padding: 16,
//     backgroundColor: 'white',
//     marginVertical: 4,
//     marginHorizontal: 16,
//     borderRadius: 8,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   checkbox: {
//     width: 20,
//     height: 20,
//     borderRadius: 10,
//     borderWidth: 2,
//     borderColor: '#007AFF',
//     marginRight: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   checkboxInner: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     backgroundColor: '#007AFF',
//   },
//   content: {
//     flex: 1,
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: '500',
//     marginBottom: 4,
//   },
//   completedTitle: {
//     textDecorationLine: 'line-through',
//     color: '#666',
//   },
//   notes: {
//     fontSize: 14,
//     color: '#666',
//     marginBottom: 8,
//   },
//   meta: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   date: {
//     fontSize: 12,
//     color: '#999',
//   },
//   priorityBadge: {
//     paddingHorizontal: 8,
//     paddingVertical: 2,
//     borderRadius: 12,
//   },
//   priorityText: {
//     fontSize: 10,
//     color: 'white',
//     fontWeight: 'bold',
//   },
// });
