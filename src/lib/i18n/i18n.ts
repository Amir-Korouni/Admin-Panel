import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "@/locales/en/language.en.json";
import fa from "@/locales/fa/language.fa.json";
import de from "@/locales/de/language.de.json";

import { supportedLanguages } from "./language.config";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: en,
      },

      fa: {
        translation: fa,
      },

      de: {
        translation: de,
      },
    },

    fallbackLng: "fa",

    supportedLngs: supportedLanguages,

    defaultNS: "translation",

    interpolation: {
      escapeValue: false,
    },

    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });

export default i18n;
