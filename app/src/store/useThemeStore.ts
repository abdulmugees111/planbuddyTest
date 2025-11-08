import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeMode = 'light' | 'dark' | 'auto';

interface ThemeState {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      themeMode: 'auto',
      
      setThemeMode: (mode: ThemeMode) => {
        set({ themeMode: mode });
      },
      
      toggleTheme: () => {
        const { themeMode } = get();
        if (themeMode === 'auto') {
          set({ themeMode: 'dark' });
        } else if (themeMode === 'dark') {
          set({ themeMode: 'light' });
        } else {
          set({ themeMode: 'auto' });
        }
      },
    }),
    {
      name: 'theme-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);