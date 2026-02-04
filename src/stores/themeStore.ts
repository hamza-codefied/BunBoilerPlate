import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Theme } from '../types/index';

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  getEffectiveTheme: () => 'light' | 'dark';
}

const getSystemTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'system',
      setTheme: (theme) => {
        set({ theme });
        const effectiveTheme = theme === 'system' ? getSystemTheme() : theme;
        document.documentElement.classList.toggle('dark', effectiveTheme === 'dark');
      },
      getEffectiveTheme: () => {
        const { theme } = get();
        return theme === 'system' ? getSystemTheme() : theme;
      },
    }),
    {
      name: 'theme-storage',
    }
  )
);

if (typeof window !== 'undefined') {
  const store = useThemeStore.getState();
  const effectiveTheme = store.getEffectiveTheme();
  document.documentElement.classList.toggle('dark', effectiveTheme === 'dark');

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    const currentTheme = useThemeStore.getState().theme;
    if (currentTheme === 'system') {
      const effectiveTheme = useThemeStore.getState().getEffectiveTheme();
      document.documentElement.classList.toggle('dark', effectiveTheme === 'dark');
    }
  });
}

