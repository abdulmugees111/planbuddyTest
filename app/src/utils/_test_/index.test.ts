import { filterTasks, getPriorityColor, formatDate } from '../index';
import { Task, Priority } from '../../types';

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'High priority task',
    dueDate: '2024-01-01',
    priority: 'high',
    notes: 'This is important',
    emoji: '🚨',
    completed: false
  },
  {
    id: '2',
    title: 'Medium priority task',
    dueDate: '2024-01-02',
    priority: 'medium',
    notes: 'This is moderately important',
    emoji: '⚠️',
    completed: false
  },
  {
    id: '3',
    title: 'Low priority task',
    dueDate: '2024-01-03',
    priority: 'low',
    notes: 'This can wait',
    emoji: '💤',
    completed: true
  },
  {
    id: '4',
    title: 'Another high priority',
    dueDate: '2024-01-04',
    priority: 'high',
    notes: 'Very important',
    emoji: '🔥',
    completed: false
  }
];

describe('filterTasks', () => {
  test('returns all tasks when filter is "all"', () => {
    const result = filterTasks(mockTasks, 'all');
    expect(result).toHaveLength(4);
    expect(result).toEqual(mockTasks);
  });

  test('filters tasks by high priority', () => {
    const result = filterTasks(mockTasks, 'high');
    expect(result).toHaveLength(2);
    expect(result.every(task => task.priority === 'high')).toBe(true);
    expect(result[0].title).toBe('High priority task');
    expect(result[1].title).toBe('Another high priority');
  });

  test('filters tasks by medium priority', () => {
    const result = filterTasks(mockTasks, 'medium');
    expect(result).toHaveLength(1);
    expect(result[0].priority).toBe('medium');
    expect(result[0].title).toBe('Medium priority task');
  });

  test('filters tasks by low priority', () => {
    const result = filterTasks(mockTasks, 'low');
    expect(result).toHaveLength(1);
    expect(result[0].priority).toBe('low');
    expect(result[0].title).toBe('Low priority task');
  });

  test('returns empty array when no tasks match filter', () => {
    const emptyTasks: Task[] = [];
    const result = filterTasks(emptyTasks, 'high');
    expect(result).toHaveLength(0);
    expect(result).toEqual([]);
  });

  test('handles tasks with missing priority gracefully', () => {
    const tasksWithMissingPriority = [
      ...mockTasks,
      {
        id: '5',
        title: 'No priority task',
        dueDate: '2024-01-05',
        priority: 'unknown' as Priority,
        completed: false
      }
    ];
    
    const result = filterTasks(tasksWithMissingPriority, 'high');
    expect(result).toHaveLength(2);
    expect(result.every(task => task.priority === 'high')).toBe(true);
  });
});

describe('getPriorityColor', () => {
  test('returns correct color for high priority', () => {
    expect(getPriorityColor('high')).toBe('#ff4444');
  });

  test('returns correct color for medium priority', () => {
    expect(getPriorityColor('medium')).toBe('#ffaa00');
  });

  test('returns correct color for low priority', () => {
    expect(getPriorityColor('low')).toBe('#44ff44');
  });

  test('returns default color for unknown priority', () => {
    // @ts-ignore - Testing invalid input
    expect(getPriorityColor('unknown')).toBe('#666666');
  });
});

describe('formatDate', () => {
  test('formats valid date correctly', () => {
    expect(formatDate('2024-01-15')).toBe('Jan 15');
    expect(formatDate('2024-12-25')).toBe('Dec 25');
    expect(formatDate('2024-06-01')).toBe('Jun 1');
  });

  test('handles different date formats', () => {
    expect(formatDate('2024-02-14')).toBe('Feb 14');
  });

  test('returns "Invalid Date" for invalid date strings', () => {
    expect(formatDate('invalid-date')).toBe('Invalid Date');
    expect(formatDate('2024-13-45')).toBe('Invalid Date');
    expect(formatDate('')).toBe('Invalid Date');
  });

  test('handles edge cases', () => {
    expect(formatDate('2024-03-05')).toBe('Mar 5');
    expect(formatDate('2024-12-31')).toBe('Dec 31');
  });
});

describe('Task completion statistics', () => {
  test('can calculate completion rates', () => {
    const completedCount = mockTasks.filter(task => task.completed).length;
    const totalCount = mockTasks.length;
    const completionRate = (completedCount / totalCount) * 100;
    
    expect(completedCount).toBe(1);
    expect(totalCount).toBe(4);
    expect(completionRate).toBe(25);
  });
}); 