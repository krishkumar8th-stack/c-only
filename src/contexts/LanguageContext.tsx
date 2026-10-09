import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import { SupportedLanguage, SUPPORTED_LANGUAGES, getTranslation, LanguageMeta } from '../i18n/index';

interface LanguageContextType {
  currentLanguage: SupportedLanguage;
  currentMeta: LanguageMeta;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (key: string) => string;
  languages: LanguageMeta[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguageState] = useState<SupportedLanguage>(() => {
    return (localStorage.getItem('roblearn_lang') as SupportedLanguage) || 'en';
  });

  // Memoize language metadata lookup to avoid array searching on every render
  const currentMeta = useMemo(() => {
    return SUPPORTED_LANGUAGES.find(l => l.code === currentLanguage) || SUPPORTED_LANGUAGES[0];
  }, [currentLanguage]);

  useEffect(() => {
    localStorage.setItem('roblearn_lang', currentLanguage);
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentMeta.dir || 'ltr';
  }, [currentLanguage, currentMeta]);

  // Memoize handlers to prevent new function references on every provider render
  const setLanguage = useCallback((lang: SupportedLanguage) => {
    setCurrentLanguageState(lang);
  }, []);

  const t = useCallback((key: string) => {
    return getTranslation(key, currentLanguage);
  }, [currentLanguage]);

  // Performance Optimization: Memoize context value object to prevent unnecessary re-renders
  // of all language context consumers when parent providers re-render.
  const contextValue = useMemo(() => ({
    currentLanguage,
    currentMeta,
    setLanguage,
    t,
    languages: SUPPORTED_LANGUAGES
  }), [currentLanguage, currentMeta, setLanguage, t]);

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}
