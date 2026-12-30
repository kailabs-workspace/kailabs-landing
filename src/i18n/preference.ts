import type { Language } from "./types";

const STORAGE_KEY = "kai_lang_pref";

export function saveLanguagePreference(lang: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignore localStorage errors (e.g. sandboxed iframe or disabled cookies)
  }
}

/** The language picked earlier in the selector or, on a first visit, the browser's. Client only. */
export function getPreferredLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "es") return saved;
  } catch {
    // ignore localStorage errors (e.g. sandboxed iframe or disabled cookies)
  }

  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
}
