import type { Language, TranslationDictionary } from "../types";
import { en } from "./en";
import { es } from "./es";

export const TRANSLATIONS: Record<Language, TranslationDictionary> = { en, es };
