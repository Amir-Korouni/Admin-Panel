import { useTranslation } from "react-i18next";
import { Languages, Check } from "lucide-react";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
    const { i18n } = useTranslation();

    const currentLanguage = i18n.language.startsWith("fa") ? "fa" : "en";

    const changeLanguage = (language: "en" | "fa") => {
        if (currentLanguage !== language) {
            i18n.changeLanguage(language);
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={
                <Button
                    variant="outline"
                    size="icon"
                    aria-label="Change language"
                >
                    <Languages className="size-4" />
                </Button>
            }>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="min-w-36">
                <DropdownMenuItem onClick={() => changeLanguage("en")}>
                    <span>English</span>
                    {currentLanguage === "en" && (
                        <Check className="ml-auto size-4" />
                    )}
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => changeLanguage("fa")}>
                    <span>فارسی</span>
                    {currentLanguage === "fa" && (
                        <Check className="ml-auto size-4" />
                    )}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}