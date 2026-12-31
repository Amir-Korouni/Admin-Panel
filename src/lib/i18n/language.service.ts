import i18n from "./i18n";
import type { LanguageCode } from "./language.config";
import { supportedLanguages } from "./language.config";

export async function changeLanguage(language: LanguageCode): Promise<void> {
  if (!supportedLanguages.includes(language)) {
    throw new Error(`Unsupported language: ${language}`);
  }

  await i18n.changeLanguage(language);
}

export async function getCurrentLanguage() {
  const currentLanguage = i18n.resolvedLanguage ?? i18n.language;

  return supportedLanguages.includes(currentLanguage as LanguageCode)
    ? (currentLanguage as LanguageCode)
    : "fa";
}

