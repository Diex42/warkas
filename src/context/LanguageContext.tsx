import { createContext, useState, useContext, type ReactNode } from 'react';
import { tr, type TranslationType } from '../translations/tr';
import { en } from '../translations/en';
import { de } from '../translations/de';
import { es } from '../translations/es';
import { fr } from '../translations/fr';
import { ru } from '../translations/ru';
import { ar } from '../translations/ar';

// Desteklenen dillerin tiplerini belirliyoruz
export type LocaleType = 'tr' | 'en' | 'de' | 'es' | 'fr' | 'ru' | 'ar';

const translations: Record<LocaleType, TranslationType> = {
  tr,
  en,
  de,
  es,
  fr,
  ru,
  ar
};

// Context'in sahip olacağı verilerin tipi
interface LanguageContextType {
  locale: LocaleType;
  changeLanguage: (newLang: LocaleType) => void;
  t: TranslationType;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  // localStorage'dan gelen veriyi 'LocaleType' olarak cast ediyoruz, yoksa varsayılan 'tr'
  const savedLanguage = (localStorage.getItem('site_lang') as LocaleType) || 'tr';
  const [locale, setLocale] = useState<LocaleType>(savedLanguage);

  const changeLanguage = (newLang: LocaleType) => {
    setLocale(newLang);
    localStorage.setItem('site_lang', newLang);
  };

  const t = translations[locale];

  return (
    <LanguageContext.Provider value={{ locale, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom Hook: Context undefined ise hata fırlatarak güvenliği artırıyoruz
export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};