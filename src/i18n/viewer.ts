import type { Language } from "./types";

import es from "./locales/es/viewer";
import en from "./locales/en/viewer";

const viewerTranslations = {
  es,
  en,
};

export function getViewerTranslations(language: Language) {
  return viewerTranslations[language];
}