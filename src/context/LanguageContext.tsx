import React, { createContext, useContext, useState } from 'react';

export type WeddingLanguage = 'gu' | 'hi' | 'en';

interface LanguageContextValue {
  lang: WeddingLanguage;
  setLang: (lang: WeddingLanguage) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<WeddingLanguage>(() => {
    try {
      const saved = localStorage.getItem('pv_wedding_lang');
      if (saved === 'gu' || saved === 'hi' || saved === 'en') return saved;
    } catch {
      // ignore storage errors
    }
    return 'gu';
  });

  const setLang = (next: WeddingLanguage) => {
    setLangState(next);
    try {
      localStorage.setItem('pv_wedding_lang', next);
    } catch {
      // ignore
    }
  };

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};
