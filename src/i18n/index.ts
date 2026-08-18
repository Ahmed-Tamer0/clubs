import { useState, useEffect } from 'react';
import { Language } from '../types';
import { en } from './locales/en';
import { ar } from './locales/ar';

const translations = { en, ar };

export function getLanguage(): Language {
  const saved = localStorage.getItem('matchflow_lang') as Language;
  return saved || 'en';
}

export function setLanguage(lang: Language): void {
  localStorage.setItem('matchflow_lang', lang);
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  window.dispatchEvent(new Event('languageChange'));
}

export function useTranslation() {
  const [lang, setLangState] = useState<Language>(getLanguage());

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;

    const handleLangChange = () => {
      const current = getLanguage();
      setLangState(current);
      document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = current;
    };

    window.addEventListener('languageChange', handleLangChange);
    return () => window.removeEventListener('languageChange', handleLangChange);
  }, [lang]);

  const t = (path: string, params?: Record<string, string | number>): string => {
    const keys = path.split('.');
    let current: any = translations[lang];

    for (const key of keys) {
      if (current && current[key] !== undefined) {
        current = current[key];
      } else {
        // Fallback to English if key missing
        let fallback: any = translations.en;
        for (const fk of keys) {
          if (fallback && fallback[fk] !== undefined) fallback = fallback[fk];
          else return path;
        }
        current = fallback;
        break;
      }
    }

    if (typeof current === 'string' && params) {
      let str = current;
      Object.keys(params).forEach((pKey) => {
        str = str.replace(new RegExp(`{{${pKey}}}`, 'g'), String(params[pKey]));
      });
      return str;
    }

    return typeof current === 'string' ? current : path;
  };

  return { t, lang, setLanguage };
}
