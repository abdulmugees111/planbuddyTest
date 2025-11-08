import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Plan, Task, Priority } from '../types';
import { createPlan } from '../api';

export const usePlanStore = create<PlanState>()(
  persist(
    (set, get) => ({
      currentPlan: null,
      loading: false,
      error: null,
      filter: 'all',

      generatePlan: async (goal: string, horizon: 'today' | 'week') => {
        set({ loading: true, error: null });
        
        try {
          const plan = await createPlan(goal, horizon);
          const tasksWithCompletion = plan.tasks.map(task => ({
            ...task,
            completed: false,
          }));
          
          set({ 
            currentPlan: { tasks: tasksWithCompletion },
            loading: false,
          });
        } catch (error: any) {
          set({ 
            error: error.message || 'Failed to generate plan',
            loading: false,
          });
        }
      },

      toggleTask: (taskId: string) => {
        const { currentPlan } = get();
        if (!currentPlan) return;

        const updatedTasks = currentPlan.tasks.map(task =>
          task.id === taskId 
            ? { ...task, completed: !task.completed }
            : task
        );

        set({ 
          currentPlan: { tasks: updatedTasks } 
        });
      },

      setFilter: (filter: Priority | 'all') => {
        set({ filter });
      },

      clearError: () => {
        set({ error: null });
      },

      clearPlan: () => {
        set({ currentPlan: null });
      },
    }),
    {
      name: 'plan-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

interface PlanState {
  currentPlan: Plan | null;
  loading: boolean;
  error: string | null;
  filter: Priority | 'all';
  generatePlan: (goal: string, horizon: 'today' | 'week') => Promise<void>;
  toggleTask: (taskId: string) => void;
  setFilter: (filter: Priority | 'all') => void;
  clearError: () => void;
  clearPlan: () => void;
}
