
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";

import {
  ArrowRight,
  EyeIcon,
  EyeOffIcon,
  GalleryVerticalEnd,
  GitBranch,
  Loader2Icon,
  ShieldCheck,
} from "lucide-react";

import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { LoginSchema, type LoginType } from "@/app/api/service/schema/login.schema";
import { safeParse } from "zod";
import { useTranslation } from "react-i18next";

type LoginFormProp = {
  className?: string;
  LoginUrl?: string;
  onSubmit?: (data: LoginType) => Promise<unknown>;
};

export function LoginForm({ className, onSubmit }: LoginFormProp) {
  const { t, i18n } = useTranslation();

  const isPersian = i18n.language.startsWith("fa");

  const [showPass, setShowPass] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof LoginType, string>>
  >({});

  const onFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const data: LoginType = {
      email: e.currentTarget.email.value as string,
      password: e.currentTarget.password.value as string,
    };

    const validate = LoginSchema.safeParse(data);

    if (!validate.success) {
      const fieldErrors = validate.error.flatten().fieldErrors;

      setErrors({
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      });

      return;
    }

    setErrors({});

    setLoading(true);

    try {
      await onSubmit?.(data)
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={onFormSubmit}
      className={cn("mt-20 flex w-full flex-col gap-6", className)}
    >
      <Card className="overflow-hidden border-border/60 bg-card shadow-xl shadow-black/5">
        <CardContent className="grid p-0 lg:grid-cols-2">
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <FieldGroup>
              <div className="mb-4 flex flex-col gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GalleryVerticalEnd className="size-5" />
                </div>

                <div className="space-y-2">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {t("auth.login.title")}
                  </h1>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("auth.login.description")}
                  </p>
                </div>
              </div>

              <Field>
                <FieldLabel htmlFor="email">
                  {t("auth.login.emailLabel")}
                </FieldLabel>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder={t("auth.login.emailPlaceholder")}
                  autoComplete="email"
                  required
                  disabled={loading}
                />
              </Field>
              <div id="input-email" aria-live="polite">
                {errors.email && (
                  <p className="text-sm text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>

              <Field>
                <div className="flex items-center justify-between">
                  <FieldLabel htmlFor="password">
                    {t("auth.login.passwordLabel")}
                  </FieldLabel>

                  <Link
                    to="/auth/forgot-password"
                    className="text-xs font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {t("auth.login.forgotPassword")}
                  </Link>
                </div>

                <div className="relative w-full">
                  <Input
                    id="password"
                    name="password"
                    type={showPass ? "text" : "password"}
                    required
                    disabled={loading}
                    aria-describedby="input-password"
                    className={cn("pr-11", isPersian && "pl-11 pr-3")}
                  />
                  <button
                    type="button"
                    className={cn(
                      "absolute top-0 bottom-0 my-auto flex h-8 w-8 items-center justify-center",
                      isPersian ? "left-3" : "right-3"
                    )}
                    onClick={() => setShowPass((prev) => !prev)}
                    aria-label={
                      showPass
                        ? t("auth.login.hidePassword")
                        : t("auth.login.showPassword")
                    }
                  >
                    {showPass ? (
                      <EyeIcon className="size-4" />
                    ) : (
                      <EyeOffIcon className="size-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-destructive">
                    {errors.password}
                  </p>
                )}
              </Field>

              <Field>
                <Button type="submit" className="h-11 w-full">
                  {loading ? (
                    <Loader2Icon className="animate-spin" />
                  ) : (
                    <>
                      {t("auth.login.signIn")}
                      <ArrowRight
                        className={cn("size-4", isPersian ? "mr-2 rotate-180" : "ml-2")}
                      />
                    </>
                  )}
                </Button>
              </Field>

              <FieldSeparator className="my-1">
                {t("auth.login.orContinueWith")}
              </FieldSeparator>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" type="button" className="h-11">
                  <GitBranch className="mr-2 size-4" />
                  {t("auth.login.github")}
                </Button>

                <Button variant="outline" type="button" className="h-11">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="mr-2 size-4"
                  >
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.05 5.05 0 0 1-2.2 3.31v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 4.37c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 4.37 12 4.37z"
                      fill="#EA4335"
                    />
                  </svg>

                  {t("auth.login.google")}
                </Button>
              </div>

              <FieldDescription className="pt-2 text-center">
                {t("auth.login.noAccount")}{" "}
                <Link
                  to="/auth/register"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {t("auth.login.createAccount")}
                </Link>
              </FieldDescription>
            </FieldGroup>
          </div>

          <div className="relative hidden min-h-[580px] overflow-hidden bg-black text-white lg:flex lg:flex-col lg:justify-between">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/beshinim2.png')",
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/60 to-black/75" />

            <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />

            <div className="absolute -bottom-40 -left-32 size-96 rounded-full bg-blue-500/20 blur-[100px]" />
            <div className="absolute -right-32 -top-32 size-96 rounded-full bg-violet-500/20 blur-[100px]" />

            <div className="relative z-10 flex items-center gap-2 p-10">
              <GalleryVerticalEnd className="size-6" />

              <span className="text-lg font-semibold tracking-tight">
                Beshinim
              </span>
            </div>

            <div className="relative z-10 space-y-6 px-10 pb-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                <ShieldCheck className="size-4" />
                {t("auth.login.brandingBadge")}
              </div>

              <h2 className="max-w-sm text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
                {t("auth.login.brandingTitle")}
              </h2>

              <p className="max-w-sm text-sm leading-7 text-white/75">
                {t("auth.login.brandingDescription")}
              </p>
            </div>

            <div className="relative z-10 border-t border-white/15 px-10 py-6">
              <p className="text-xs text-white/60">
                {t("auth.login.copyright", {
                  year: new Date().getFullYear(),
                })}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <FieldDescription className="px-4 text-center text-xs leading-6">
        {t("auth.login.termsAgreement")}{" "}
        <a href="#" className="underline underline-offset-4 hover:text-foreground">
          {t("auth.login.termsOfService")}
        </a>{" "}
        {t("auth.login.and")}{" "}
        <a href="#" className="underline underline-offset-4 hover:text-foreground">
          {t("auth.login.privacyPolicy")}
        </a>.
      </FieldDescription>
    </form>
  );
}
