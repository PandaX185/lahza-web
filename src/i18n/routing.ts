import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ar", "en"],
  defaultLocale: "ar",
  localePrefix: "always",
  // Disable Accept-Language/cookie negotiation at the root: "/" should always
  // land on the default locale (ar). Users pick a locale explicitly via the
  // switcher, which navigates to /ar or /en directly.
  localeDetection: false,
});

export const isRtlLocale = (locale: string) => locale === "ar";
