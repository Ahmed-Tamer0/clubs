import React from 'react';
import { Search, Globe, Sun, Moon, Monitor, LogOut, ShieldCheck, Trophy } from 'lucide-react';
import { useTranslation } from '../i18n';
import { useTheme } from '../services/theme';
import { useAuth } from '../context/AuthContext';
import { ThemeMode } from '../types';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onOpenImport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ searchQuery, setSearchQuery, onOpenImport }) => {
  const { t, lang, setLanguage } = useTranslation();
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 dark:border-dark-border bg-white/80 dark:bg-dark-card/90 px-4 md:px-6 backdrop-blur-md transition-colors">
      {/* Brand & Mobile Logo */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red text-white shadow-lg shadow-brand-red/20 font-bold text-xl">
          <Trophy className="h-5 w-5 stroke-[2.5]" />
        </div>
        <div>
          <h1 className="font-extrabold tracking-tight text-lg text-gray-900 dark:text-white flex items-center gap-2">
            Match<span className="text-brand-red">Flow</span>
            <span className="hidden sm:inline-block rounded-full bg-brand-red/10 dark:bg-brand-red/20 px-2.5 py-0.5 text-xs font-semibold text-brand-red">
              PRO
            </span>
          </h1>
          <p className="text-xs text-gray-500 dark:text-dark-muted hidden md:block">
            Saudi Arabia Football Fixture & Design Management
          </p>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="relative max-w-md flex-1 mx-4 hidden sm:block">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 dark:text-dark-muted rtl:left-auto rtl:right-0 rtl:pr-3">
          <Search className="h-4 w-4" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('nav.searchPlaceholder')}
          className="w-full rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-bg pl-9 pr-4 py-2 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-dark-muted focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red rtl:pl-4 rtl:pr-9 transition-colors"
        />
      </div>

      {/* Actions & Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Quick Import Button */}
        <button
          onClick={onOpenImport}
          className="hidden sm:flex items-center gap-2 rounded-xl bg-brand-red px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-brand-red/20 hover:bg-brand-darkRed active:scale-95 transition-all"
        >
          <span>+</span> {t('nav.importFixtures')}
        </button>

        {/* Language Switcher */}
        <button
          onClick={() => setLanguage(lang === 'en' ? 'ar' : 'en')}
          className="flex h-9 items-center gap-1.5 rounded-lg border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-hover px-2.5 text-xs font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-dark-border transition-colors"
          title="Switch Language"
        >
          <Globe className="h-3.5 w-3.5 text-brand-red" />
          <span className="uppercase">{lang === 'en' ? 'العربية' : 'English'}</span>
        </button>

        {/* Theme Switcher */}
        <div className="flex items-center rounded-lg border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-hover p-0.5 text-xs text-gray-600 dark:text-gray-300">
          <button
            onClick={() => setTheme('light')}
            className={`p-1.5 rounded-md transition-colors ${theme === 'light' ? 'bg-white dark:bg-dark-card text-brand-red shadow-sm' : 'hover:text-gray-900 dark:hover:text-white'}`}
            title="Light Mode"
          >
            <Sun className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setTheme('dark')}
            className={`p-1.5 rounded-md transition-colors ${theme === 'dark' ? 'bg-white dark:bg-dark-card text-brand-red shadow-sm' : 'hover:text-gray-900 dark:hover:text-white'}`}
            title="Dark Mode"
          >
            <Moon className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setTheme('system')}
            className={`p-1.5 rounded-md transition-colors ${theme === 'system' ? 'bg-white dark:bg-dark-card text-brand-red shadow-sm' : 'hover:text-gray-900 dark:hover:text-white'}`}
            title="System Mode"
          >
            <Monitor className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* User Profile / Logout */}
        {user && (
          <div className="flex items-center gap-2 pl-2 border-l border-gray-200 dark:border-dark-border rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-2">
            <div className="hidden lg:block text-right rtl:text-left">
              <p className="text-xs font-semibold text-gray-900 dark:text-white leading-tight">
                {user.name || 'Graphic Designer'}
              </p>
              <p className="text-[10px] text-gray-500 dark:text-dark-muted">{user.email}</p>
            </div>
            <button
              onClick={logout}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-hover text-gray-500 dark:text-dark-muted hover:text-brand-red hover:bg-gray-100 dark:hover:bg-dark-border transition-colors"
              title={t('auth.logout')}
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
