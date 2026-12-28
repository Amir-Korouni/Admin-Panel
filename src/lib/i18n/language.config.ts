export type LanguageCode = "fa" | "en" | "de";

interface LanguageStrategy {
  code: LanguageCode;
  direction: "rtl" | "ltr";
  name: string;
}

export const languageStrategies: Record<LanguageCode, LanguageStrategy> = {
  fa: {
    code: "fa",
    direction: "rtl",
    name: "Persian",
  },

  en: {
    code: "en",
    direction: "ltr",
    name: "English",
  },

  de: {
    code: "de",
    direction: "ltr",
    name: "German",
  },
};

export const supportedLanguages = Object.keys(
  languageStrategies,
) as LanguageCode[];

export function getLanguageStrategy(language: string): LanguageStrategy {
  const languageCode = language.split("-")[0] as LanguageCode;

  return languageStrategies[languageCode] ?? languageStrategies.fa;
}
