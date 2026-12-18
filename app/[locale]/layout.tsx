import React from "react";
import Script from "next/script";
import { notFound } from "next/navigation";
import "../globals.css";

import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { I18nProvider } from "@/components/i18n/provider";
import { getLocaleMessages, getSiteSettings } from "@/lib/cms/storage";
import { getLocaleMeta, isSupportedLocale } from "@/lib/i18n/locales";
import type { Metadata } from "next";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const settings = getSiteSettings();
  const localeMeta = getLocaleMeta(locale);

  return {
    title: {
      default: settings.brandName,
      template: `%s | ${settings.seo.titleSuffix || settings.brandName}`,
    },
    description: settings.description,
    authors: [{ name: settings.legalName }],
    metadataBase: new URL(settings.domain),
    openGraph: {
      type: "website",
      title: settings.brandName,
      description: settings.description,
      siteName: settings.brandName,
      locale: localeMeta.ogLocale,
      images: [
        {
          url: settings.seo.defaultOgImage || "/og-default.svg",
          width: 1200,
          height: 630,
          alt: settings.brandName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.brandName,
      description: settings.description,
      images: [settings.seo.defaultOgImage || "/og-default.svg"],
    },
  };
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();

  const settings = getSiteSettings();
  if (!settings.publishedLocales.includes(locale) && locale !== settings.defaultLocale) {
    notFound();
  }

  const t = getLocaleMessages(locale);
  const meta = getLocaleMeta(locale);
  const { ga4Id, googleAdsId, tawkToId } = settings.analytics;
  const primaryGtagId = ga4Id || googleAdsId;

  return (
    <html lang={locale} dir={meta.dir} suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-slate-900 focus:shadow-lg"
        >
          Skip to main content
        </a>
        <I18nProvider locale={locale} messages={t}>
          <Nav
            locale={locale}
            publishedLocales={settings.publishedLocales}
            customLocales={settings.customLocales}
            brandName={settings.brandName}
            labels={{
              home: t["nav.home"],
              products: t["nav.products"],
              tools: t["nav.tools"],
              blog: t["nav.blog"],
              projects: t["nav.projects"],
              about: t["nav.about"],
              contact: t["nav.contact"],
              cta: t["nav.cta"],
              language: t["nav.language"],
            }}
          />
          <main id="main-content">{children}</main>
          <Footer locale={locale} settings={settings} t={t} />
        </I18nProvider>

        {primaryGtagId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${primaryGtagId}`}
              strategy="afterInteractive"
            />
            <Script id="sf6-gtag" strategy="afterInteractive">{`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              ${ga4Id ? `gtag('config', '${ga4Id}');` : ""}
              ${googleAdsId ? `gtag('config', '${googleAdsId}');` : ""}
            `}</Script>
          </>
        )}

        {tawkToId && (
          <Script id="sf6-tawk-to" strategy="afterInteractive">{`
            var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
            (function () {
              var s1 = document.createElement('script');
              var s0 = document.getElementsByTagName('script')[0];
              s1.async = true;
              s1.src = 'https://embed.tawk.to/${tawkToId}';
              s1.charset = 'UTF-8';
              s0.parentNode.insertBefore(s1, s0);
            })();
          `}</Script>
        )}
      </body>
    </html>
  );
}
