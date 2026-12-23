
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
  CalendarDays,
  EyeIcon,
  EyeOffIcon,
  GalleryVerticalEnd,
  Loader2Icon,
  ShieldCheck,
  Users,
} from "lucide-react";

import { Link, useNavigate, } from "@tanstack/react-router";
import React, { useState } from "react";
import { RegisterSchema, type RegisterType } from "@/app/api/service/auth/schema/register.schema";
import { useTranslation } from "react-i18next";

type SignupType = {
  className?: string;
  RegisterUrl?: string;
  onSubmit?: (data: RegisterType) => Promise<unknown>;
};

export function SignupForm({ className, onSubmit }: SignupType) {
  const { t, i18n } = useTranslation();
  const isPersian = i18n.language.startsWith("fa");

  const [showPass, setShowPass] = useState<boolean>(false);
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterType, string>>>({})

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const data: RegisterType = {
      fullname: form.fullname.value,
      email: form.email.value,
      password: form.password.value,
      confirm_password: form.confirm_password.value,
    };

    const validation = RegisterSchema.safeParse(data);

    if (!validation.success) {
      /**
       * This line extracts validation errors from Zod and organizes them by form field.
       */
      const fieldErrors = validation.error.flatten().fieldErrors;

      setErrors({
        fullname: fieldErrors.fullname?.[0],
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
        confirm_password: fieldErrors.confirm_password?.[0]
      })

      return;
    }

    setErrors({})

    setLoading(true);

    if (!onSubmit) return;

    try {
      await onSubmit(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className={cn("flex w-full flex-col", className)}
    >
      <Card className="h-full w-full overflow-hidden rounded-none border-0 shadow-none">
        <CardContent className="grid min-h-full flex-1 p-0 lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16 xl:px-24">
            <FieldGroup>
              <div className="mb-3 flex flex-col gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GalleryVerticalEnd className="size-5" />
                </div>

                <div className="space-y-2">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {t("auth.register.title")}
                  </h1>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("auth.register.description")}
                  </p>
                </div>
              </div>

              <Field>
                <FieldLabel htmlFor="name">
                  {t("auth.register.fullNameLabel")}
                </FieldLabel>

                <Input
                  id="name"
                  name="fullname"
                  type="text"
                  placeholder={t("auth.register.fullNamePlaceholder")}
                  autoComplete="name"
                  required
                  disabled={loading}
                />
              </Field>
              <div id="fullname" aria-live="polite">
                {errors.fullname && (
                  <p className="text-sm text-destructive">{errors.fullname}</p>
                )}
              </div>

              <Field>
                <FieldLabel htmlFor="email">
                  {t("auth.register.emailLabel")}
                </FieldLabel>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder={t("auth.register.emailPlaceholder")}
                  autoComplete="email"
                  required
                  disabled={loading}
                />

                <FieldDescription>
                  {t("auth.register.emailDescription")}
                </FieldDescription>
              </Field>
              <div id="email" aria-live="polite">
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email}</p>
                )}
              </div>

              <Field>
                <FieldLabel htmlFor="password">
                  {t("auth.register.passwordLabel")}
                </FieldLabel>

                <div className="relative w-full">
                  <Input
                    id="password"
                    name="password"
                    type={showPass ? "text" : "password"}
                    placeholder={t("auth.register.passwordPlaceholder")}
                    required
                    disabled={loading}
                    className={cn(
                      "pr-11",
                      isPersian && "pl-11 pr-3"
                    )}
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
                        ? t("auth.register.hidePassword")
                        : t("auth.register.showPassword")
                    }
                  >
                    {showPass ? (
                      <EyeIcon className="size-4" />
                    ) : (
                      <EyeOffIcon className="size-4" />
                    )}
                  </button>
                </div>

                <div id="password" aria-live="polite">
                  {errors.password && (
                    <p className="text-sm text-destructive">{errors.password}</p>
                  )}
                </div>

                <FieldDescription>
                  {t("auth.register.passwordDescription")}
                </FieldDescription>
              </Field>

              <Field>
                <FieldLabel htmlFor="confirm-password">
                  {t("auth.register.confirmPasswordLabel")}
                </FieldLabel>

                <div className="relative w-full">
                  <Input
                    id="confirm-password"
                    name="confirm_password"
                    type={showConfirm ? "text" : "password"}
                    placeholder={t("auth.register.confirmPasswordPlaceholder")}
                    required
                    disabled={loading}
                    className={cn(
                      "pr-11",
                      isPersian && "pl-11 pr-3"
                    )}
                  />

                  <button
                    type="button"
                    className={cn(
                      "absolute top-0 bottom-0 my-auto flex h-8 w-8 items-center justify-center",
                      isPersian ? "left-3" : "right-3"
                    )}
                    onClick={() => setShowConfirm((prev) => !prev)}
                    aria-label={
                      showConfirm
                        ? t("auth.register.hidePassword")
                        : t("auth.register.showPassword")
                    }
                  >
                    {showConfirm ? (
                      <EyeIcon className="size-4" />
                    ) : (
                      <EyeOffIcon className="size-4" />
                    )}
                  </button>
                </div>


                <div id="confirm_password" aria-live="polite">
                  {errors.confirm_password && (
                    <p className="text-sm text-destructive">{errors.confirm_password}</p>
                  )}
                </div>
              </Field>

              <Field>
                <Button type="submit" className="h-11 w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2Icon className="animate-spin" />
                      {t("auth.register.submitting")}
                    </>
                  ) : (
                    <>
                      {t("auth.register.submit")}
                      <ArrowRight
                        className={cn(
                          "size-4",
                          isPersian ? "mr-2 rotate-180" : "ml-2"
                        )}
                      />
                    </>
                  )}
                </Button>
              </Field>

              <FieldSeparator className="my-1">
                {t("auth.register.orContinueWith")}
              </FieldSeparator>

              <Button
                variant="outline"
                type="button"
                className="h-11 w-full"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="mr-2 size-4"
                >
                  <path
                    d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
                    fill="currentColor"
                  />
                </svg>

                {t("auth.register.github")}
              </Button>

              <FieldDescription className="pt-2 text-center">
                {t("auth.register.hasAccount")}{" "}
                <Link
                  to="/auth/login"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {t("auth.register.signIn")}
                </Link>
              </FieldDescription>
            </FieldGroup>
          </div>

          {/* Background Illustration Panel */}
          <div className="relative hidden min-h-full overflow-hidden bg-black text-white lg:flex lg:flex-col lg:justify-between">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/beshinim3.png')",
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

            <div className="relative z-10 space-y-6 p-10 xl:p-16">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                <CalendarDays className="size-4" />
                {t("auth.register.brandingBadge")}
              </div>

              <h2 className="max-w-sm text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
                {t("auth.register.brandingTitle")}
              </h2>

              <p className="max-w-sm text-sm leading-7 text-white/75">
                {t("auth.register.brandingDescription")}
              </p>

              <div className="space-y-4 pt-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/10 backdrop-blur-sm">
                    <CalendarDays className="size-4" />
                  </div>

                  <span className="text-sm font-medium">
                    {t("auth.register.featureEvents")}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/10 backdrop-blur-sm">
                    <Users className="size-4" />
                  </div>

                  <span className="text-sm font-medium">
                    {t("auth.register.featureCommunity")}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/10 backdrop-blur-sm">
                    <ShieldCheck className="size-4" />
                  </div>

                  <span className="text-sm font-medium">
                    {t("auth.register.featureHosting")}
                  </span>
                </div>
              </div>
            </div>

            <div className="relative z-10 border-t border-white/15 px-10 py-6">
              <p className="text-xs text-white/60">
                {t("auth.register.copyright", {
                  year: new Date().getFullYear(),
                })}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <FieldDescription className="px-4 text-center text-xs leading-6">
        {t("auth.register.termsAgreement")}{" "}
        <a href="#" className="underline underline-offset-4 hover:text-foreground">
          {t("auth.register.termsOfService")}
        </a>{" "}
        {t("auth.register.and")}{" "}
        <a href="#" className="underline underline-offset-4 hover:text-foreground">
          {t("auth.register.privacyPolicy")}
        </a>.
      </FieldDescription>
    </form>
  );
}
