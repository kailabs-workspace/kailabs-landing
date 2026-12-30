import React, { createContext, useContext } from "react";
import { DEFAULT_LANGUAGE } from "./locale";
import { TRANSLATIONS } from "./translations";
import type { Language, TranslationDictionary } from "./types";

interface I18nContextType {
  lang: Language;
  t: TranslationDictionary;
}

const DEFAULT_CONTEXT: I18nContextType = {
  lang: DEFAULT_LANGUAGE,
  t: TRANSLATIONS[DEFAULT_LANGUAGE],
};

const I18nContext = createContext<I18nContextType>(DEFAULT_CONTEXT);

/** `lang` comes from the URL. To change it, navigate to the other locale's URL. */
export function I18nProvider({ lang, children }: { lang: Language; children: React.ReactNode }) {
  return (
    <I18nContext.Provider value={{ lang, t: TRANSLATIONS[lang] }}>{children}</I18nContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): I18nContextType {
  return useContext(I18nContext);
}
