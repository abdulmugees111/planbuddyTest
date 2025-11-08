import { NavigatorScreenParams } from '@react-navigation/native';

export type Priority = 'low' | 'medium' | 'high';

export type Task = {
  id: string;
  title: string;
  dueDate: string;
  priority: Priority;
  notes?: string;
  emoji?: string;
  completed?: boolean;
};

export type Plan = {
  tasks: Task[];
};

export type Horizon = 'today' | 'week';

export type RootStackParamList = {
  CreatePlan: undefined;
  Plan: undefined;
};