import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('aurevia_lang') || 'en';
  });

  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem('aurevia_currency') || 'USD';
  });

  useEffect(() => {
    localStorage.setItem('aurevia_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (lang === 'ar') {
      document.body.style.fontFamily = "'Cairo', system-ui, sans-serif";
    } else {
      document.body.style.fontFamily = "'Plus Jakarta Sans', system-ui, sans-serif";
    }
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('aurevia_currency', currency);
  }, [currency]);

  const toggleLanguage = () => {
    setLang(prev => (prev === 'en' ? 'ar' : 'en'));
  };

  const t = (key) => {
    if (translations[lang] && translations[lang][key]) {
      return translations[lang][key];
    }
    if (translations.en && translations.en[key]) {
      return translations.en[key];
    }
    return key;
  };

  const formatPrice = (usdAmount) => {
    switch (currency) {
      case 'EUR':
        return `€${Math.round(usdAmount * 0.93)}`;
      case 'EGP':
        return `${(usdAmount * 49).toLocaleString()} EGP`;
      case 'GBP':
        return `£${Math.round(usdAmount * 0.79)}`;
      case 'USD':
      default:
        return `$${usdAmount}`;
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLanguage,
        isRTL: lang === 'ar',
        currency,
        setCurrency,
        formatPrice,
        t
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
