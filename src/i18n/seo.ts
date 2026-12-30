import { DEFAULT_LANGUAGE, LANGUAGES, localizePath } from "./locale";
import { TRANSLATIONS } from "./translations";
import type { Language, PageMeta, SeoPage } from "./types";

const SITE_URL = "https://kailabsv.com";

const PAGE_PATHS: Record<SeoPage, string> = {
  home: "/",
  services: "/services",
  integrations: "/integrations",
  cases: "/cases",
  pricing: "/pricing",
  dashboard: "/dashboard",
};

const OG_LOCALES: Record<Language, string> = { en: "en_US", es: "es_LA" };

function buildMetaTags(meta: PageMeta, lang: Language) {
  const ogDescription = meta.ogDescription ?? meta.description;
  const twitterDescription = meta.twitterDescription ?? meta.description;

  return [
    { title: meta.title },
    { name: "description", content: meta.description },
    { property: "og:title", content: meta.title },
    { property: "og:description", content: ogDescription },
    { property: "og:locale", content: OG_LOCALES[lang] },
    { property: "og:image", content: "/isotipo.svg" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: meta.title },
    { name: "twitter:description", content: twitterDescription },
  ];
}

/** Site-wide fallback tags, used when no page matches (for example a 404). */
export function getDefaultMetaTags(lang: Language) {
  return buildMetaTags(TRANSLATIONS[lang].meta.default, lang);
}

/** Head for an indexable page: translated tags plus the hreflang links between its versions. */
export function getPageHead(page: SeoPage, lang: Language) {
  const urlFor = (target: Language) =>
    new URL(localizePath(PAGE_PATHS[page], target), SITE_URL).href;

  return {
    meta: buildMetaTags(TRANSLATIONS[lang].meta[page], lang),
    links: [
      ...LANGUAGES.map((target) => ({
        rel: "alternate",
        hrefLang: target as string,
        href: urlFor(target),
      })),
      { rel: "alternate", hrefLang: "x-default", href: urlFor(DEFAULT_LANGUAGE) },
    ],
  };
}
