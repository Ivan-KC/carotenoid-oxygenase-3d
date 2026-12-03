import type { Language } from "./types";

import esHeader from "./locales/es/header";
import enHeader from "./locales/en/header";

import esStructure from "./locales/es/structure";
import enStructure from "./locales/en/structure";

import esFooter from "./locales/es/footer";
import enFooter from "./locales/en/footer";

import esViewer from "./locales/es/viewer";
import enViewer from "./locales/en/viewer";

import esSimulation from "./locales/es/simulation";
import enSimulation from "./locales/en/simulation";

import esProteinStructure from "./locales/es/proteinStructure";
import enProteinStructure from "./locales/en/proteinStructure";

const translations = {
  es: {
    header: esHeader,
    structure: esStructure,
    footer: esFooter,
    viewer: esViewer,
    simulation: esSimulation,
    proteinStructure: esProteinStructure,
  },
  en: {
    header: enHeader,
    structure: enStructure,
    footer: enFooter,
    viewer: enViewer,
    simulation: enSimulation,
    proteinStructure: enProteinStructure,
  },
};

export function getTranslations(language: Language) {
  return translations[language];
}

export type AppTranslations = typeof translations.es;