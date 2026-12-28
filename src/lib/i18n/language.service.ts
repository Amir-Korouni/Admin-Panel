import i18n from "./i18n";
import type { LanguageCode } from "./language.config";
import { supportedLanguages } from "./language.config";

class LanguageService {
  async changeLanguage(language: LanguageCode): Promise<void> {
    if (!supportedLanguages.includes(language)) {
      throw new Error(`Unsupported language: ${language}`);
    }

    await i18n.changeLanguage(language);
  }

  getCurrentLanguage(): LanguageCode {
    const currentLanguage = i18n.resolvedLanguage ?? i18n.language;

    return supportedLanguages.includes(currentLanguage as LanguageCode)
      ? (currentLanguage as LanguageCode)
      : "fa";
  }
}

export const languageService = new LanguageService();
