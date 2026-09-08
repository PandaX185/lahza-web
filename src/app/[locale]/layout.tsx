import { Cairo, Geist, Geist_Mono } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import Script from "next/script";

import { ThemeProvider } from "@/components/theme/theme-provider";
import { isRtlLocale, routing } from "@/i18n/routing";
import { themeBootstrapScript } from "@/lib/theme";

import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export const metadata = {
  title: "Lahza",
  description: "Appointments, queue, and payments for your clinic — in one place.",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

// This is a root layout (no other layout lives above it), so Next.js treats
// `[locale]` as a root parameter. next-intl resolves the locale from it via
// `next/root-params` in src/i18n/request.ts, which is what keeps /ar and /en
// statically rendered. The theme bootstrap <Script> must live in <head> at the
// document root so it runs before first paint.
//
// Known trade-off: in `next dev`, switching locales re-renders this layout and
// React recreates the <Script> element, emitting the React 19 development-mode
// warning "Encountered a script tag while rendering React component". This is
// expected and dev-only: production builds do not emit it (verified headlessly),
// and the bootstrap itself runs pre-paint with no FOUC. Do not "fix" it by
// moving this layout out from under `[locale]` — that breaks `next/root-params`
// and static rendering (see next-intl docs on root-params).
export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={isRtlLocale(locale) ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Script
            id="lahza-theme-bootstrap"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{ __html: themeBootstrapScript }}
          />
          <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
