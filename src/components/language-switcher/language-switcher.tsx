import { useTranslation } from "react-i18next";
import { Languages, Check } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";

import {
  languageStrategies,
  getLanguageStrategy,
  type LanguageCode,
} from "@/lib/i18n/language.config";

import { languageService } from "@/lib/i18n/language.service";

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const currentLanguage = getLanguageStrategy(
    i18n.resolvedLanguage ?? i18n.language,
  ).code;

  const changeLanguage = async (language: LanguageCode) => {
    if (currentLanguage === language) return;

    await languageService.changeLanguage(language);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="outline" size="icon" aria-label={t("app.language")}>
            <Languages className="size-4" />
          </Button>
        }
      />

      <DropdownMenuContent align="end" className="min-w-36">
        {Object.values(languageStrategies).map((language) => (
          <DropdownMenuItem
            key={language.code}
            onClick={() => changeLanguage(language.code)}
          >
            <span>{language.name}</span>

            {currentLanguage === language.code && (
              <Check className="ms-auto size-4" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
