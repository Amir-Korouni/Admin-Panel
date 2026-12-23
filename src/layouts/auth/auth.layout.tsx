
import { LanguageSwitcher } from "@/components/language-switcher/language-switcher";
import ThemeToggle from "@/components/theme-toggle/ThemeToggle";
import { Link, Outlet } from "@tanstack/react-router";
import { GalleryVerticalEnd, CalendarDays } from "lucide-react";
import { useTranslation } from "react-i18next";

const AuthLayout = () => {
    const { t, i18n } = useTranslation();
    return (
        <div className="relative flex min-h-svh flex-col bg-background">

            <header className="grid min-h-20 w-full grid-cols-[1fr_auto] items-center gap-4 border-b border-border/50 px-4 py-4 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-12">

                <Link
                    to="/auth/login"
                    className="flex items-center gap-2.5 font-semibold tracking-tight"
                >
                    <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                        <GalleryVerticalEnd className="size-5" />
                    </div>

                    <span className="text-lg">Beshinim</span>
                </Link>

                <div className="col-span-2 flex items-center gap-3 lg:col-span-1 lg:justify-center">
                    <div className="hidden size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground sm:flex">
                        <CalendarDays className="size-4" />
                    </div>

                    <div className="space-y-0.5">
                        <h2 className="text-sm font-semibold tracking-tight">
                            {t("auth.layout.title")}
                        </h2>

                        <p className="text-xs text-muted-foreground">
                            {t("auth.layout.description")}
                        </p>
                    </div>
                </div>

                <div className="row-start-1 col-start-2 lg:col-start-3 lg:justify-self-end">
                    <ThemeToggle />
                    <LanguageSwitcher />
                </div>
            </header>

            <main className="flex flex-1 items-stretch">
                <Outlet />
            </main>

            <footer className="border-t border-border/50 px-4 py-5 text-center text-xs text-muted-foreground">
                © {new Date().getFullYear()} Beshinim. All rights reserved.
            </footer>

        </div>
    );
};

export default AuthLayout;
