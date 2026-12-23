import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "@/locales/en/language.en.json";
import fa from "@/locales/fa/language.fa.json";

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
    },

    lng: "fa",
    
    fallbackLng: "en",

    supportedLngs: ["en", "fa"],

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
