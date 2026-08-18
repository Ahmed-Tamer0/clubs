import { useState, useEffect } from 'react';
import { ThemeMode } from '../types';

export function getTheme(): ThemeMode {
  const saved = localStorage.getItem('matchflow_theme') as ThemeMode;
  return saved || 'dark';
}

export function setTheme(mode: ThemeMode): void {
  localStorage.setItem('matchflow_theme', mode);
  applyTheme(mode);
  window.dispatchEvent(new Event('themeChange'));
}

export function applyTheme(mode: ThemeMode): void {
  const root = document.documentElement;
  const isDarkSystem = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (mode === 'dark' || (mode === 'system' && isDarkSystem)) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>(getTheme());

  useEffect(() => {
    applyTheme(theme);

    const handleThemeChange = () => {
      const current = getTheme();
      setThemeState(current);
      applyTheme(current);
    };

    window.addEventListener('themeChange', handleThemeChange);
    return () => window.removeEventListener('themeChange', handleThemeChange);
  }, [theme]);

  return { theme, setTheme };
}
