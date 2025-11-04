
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import es from '@/locales/es.json';
import en from '@/locales/en.json';

const translations = { es, en };

type Language = 'es' | 'en';

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, replacements?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

function getNestedTranslation(lang: Language, key: string): string | object {
    const langFile = translations[lang];
    return key.split('.').reduce((obj: any, k: string) => {
      return obj?.[k];
    }, langFile);
}
  
function replacePlaceholders(text: string, replacements?: Record<string, string | number>): string {
    if (!replacements) {
        return text;
    }
    return text.replace(/\{\{(\w+)\}\}/g, (_, key) => {
        return replacements[key]?.toString() || `{{${key}}}`;
    });
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('es');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'es' || savedLang === 'en')) {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string, replacements?: Record<string, string | number>): string => {
    const value = getNestedTranslation(language, key);
    if (typeof value === 'string') {
        return replacePlaceholders(value, replacements);
    }
    console.warn(`Translation key '${key}' not found or is not a string.`);
    return key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}
