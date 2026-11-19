'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Theme } from '@/types';

interface UseThemeReturn {
  theme: Theme;
  toggleTheme: () => void;
  isDark: boolean;
  setTheme: (theme: Theme) => void;
}

export function useTheme(): UseThemeReturn {
  const [theme, setThemeState] = useState<Theme>('dark');

  // Synchronize document classes and style with current theme
  const applyTheme = useCallback((targetTheme: Theme) => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;

    if (targetTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.style.colorScheme = targetTheme;
  }, []);

  // Initialize theme from localStorage on mount (client-side only)
  useEffect(() => {
    try {
      const stored = localStorage.getItem('theme') as Theme | null;
      if (stored === 'light' || stored === 'dark') {
        setThemeState(stored);
        applyTheme(stored);
      } else {
        // Default to dark mode
        setThemeState('dark');
        applyTheme('dark');
        localStorage.setItem('theme', 'dark');
      }
    } catch {
      // In case localStorage is blocked or throws
      applyTheme('dark');
    }
  }, [applyTheme]);

  const setTheme = useCallback(
    (newTheme: Theme) => {
      setThemeState(newTheme);
      applyTheme(newTheme);
      try {
        localStorage.setItem('theme', newTheme);
      } catch {}
    },
    [applyTheme]
  );

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const nextTheme: Theme = current === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      try {
        localStorage.setItem('theme', nextTheme);
      } catch {}
      return nextTheme;
    });
  }, [applyTheme]);

  return {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
    setTheme,
  };
}

export default useTheme;
