import type { Language } from "./types";

export const LANGUAGES: readonly Language[] = ["en", "es"];

/** Served without a URL prefix, so the original English URLs never change. */
export const DEFAULT_LANGUAGE: Language = "en";

/** Value for the `{-$locale}` route param: `undefined` for the unprefixed default language. */
export function toLocaleParam(lang: Language): string | undefined {
  return lang === DEFAULT_LANGUAGE ? undefined : lang;
}

/** Only prefixed languages are valid params: `/en/...` is not a page, `/...` is. */
export function isValidLocaleParam(locale: string | undefined): boolean {
  return locale === undefined || LANGUAGES.some((lang) => toLocaleParam(lang) === locale);
}

/** The URL is the single source of truth for the language, on the server and in the browser. */
export function getLanguageFromPathname(pathname: string): Language {
  const firstSegment = pathname.split("/")[1];
  return LANGUAGES.find((lang) => toLocaleParam(lang) === firstSegment) ?? DEFAULT_LANGUAGE;
}

/** `/es/pricing` -> `/pricing`, `/es` -> `/`. Paths without a prefix are returned as they are. */
export function stripLocale(pathname: string): string {
  const locale = toLocaleParam(getLanguageFromPathname(pathname));
  return locale ? pathname.slice(locale.length + 1) || "/" : pathname;
}

/** Returns the same page in `lang`: (`/pricing`, `es`) -> `/es/pricing`. */
export function localizePath(pathname: string, lang: Language): string {
  const path = stripLocale(pathname);
  const locale = toLocaleParam(lang);
  if (!locale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
