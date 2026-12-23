import { useEffect } from "react";
import { useTranslation } from "react-i18next";

function I18nProvider({ children }: { children: React.ReactNode }) {
    const { i18n } = useTranslation();

    useEffect(() => {
        const isPersian = i18n.language.startsWith("fa");

        document.documentElement.dir = isPersian ? "rtl" : "ltr";
        document.documentElement.lang = isPersian ? "fa" : "en";
    }, [i18n.language]);

    return <>{children}</>;
}

export default I18nProvider;
