import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { getLanguageStrategy } from "../i18n/language.config";

function I18nProvider({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation();

  useEffect(() => {
    const language = i18n.resolvedLanguage ?? i18n.language;

    const strategy = getLanguageStrategy(language);

    document.documentElement.dir = strategy.direction;
    document.documentElement.lang = strategy.code;
  }, [i18n.language, i18n.resolvedLanguage]);

  return <>{children}</>;
}

export default I18nProvider;
