import { Task, Priority } from '../types';

export const filterTasks = (tasks: Task[], filter: Priority | 'all'): Task[] => {
  if (filter === 'all') return tasks;
  return tasks.filter(task => task.priority === filter);
};

export const getPriorityColor = (priority: Priority): string => {
  switch (priority) {
    case 'high':
      return '#ff4444';
    case 'medium':
      return '#ffaa00';
    case 'low':
      return '#44ff44';
    default:
      return '#666666';
  }
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};
