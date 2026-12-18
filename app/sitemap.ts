import type { MetadataRoute } from "next";
import { getSiteSettings, listArticles } from "@/lib/cms/storage";
import { DEFAULT_LOCALE, localizePath } from "@/lib/i18n/locales";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const settings = getSiteSettings();
  const locales = settings.publishedLocales;
  const domain = settings.domain;

  const urlFor = (path: string, locale: string) => new URL(localizePath(path, locale), domain).toString();
  const alternatesFor = (path: string) => ({
    languages: {
      ...Object.fromEntries(locales.map((lang) => [lang, urlFor(path, lang)])),
      "x-default": urlFor(path, DEFAULT_LOCALE),
    },
  });

  const staticPaths = [
    "/",
    "/about",
    "/contact",
    "/blog",
    "/sf6-calculator",
    "/products",
    "/products/mobile-sf6-vacuum-pump-unit",
    "/products/sf6-gas-analyzer",
    "/products/sf6-gas-filling-cart",
    "/products/sf6-gas-filling-kit",
    "/products/sf6-gas-fittings",
    "/products/sf6-leak-detector",
    "/products/sf6-regeneration-system",
    "/products/sf6-room-monitor",
    "/products/sf6-service-carts",
    "/projects",
    "/projects/sf6-gas-handling-for-underground-substation",
    "/projects/sf6-use-for-gas-insulated-switchgear-manufacturers",
    "/projects/ultra-high-voltage-sf6-handling-equipment",
    "/projects/sf6-gas-handling-and-regeneration-base",
  ] as const;

  const entries: MetadataRoute.Sitemap = [];

  for (const path of staticPaths) {
    for (const locale of locales) {
      entries.push({
        url: urlFor(path, locale),
        alternates: alternatesFor(path),
        lastModified: new Date(),
        changeFrequency: path === "/blog" ? "daily" : "monthly",
        priority:
          path === "/"
            ? 1.0
            : path === "/products" || path === "/projects" || path === "/blog"
              ? 0.9
              : path.startsWith("/products/")
                ? 0.8
                : 0.7,
      });
    }
  }

  const publishedArticles = listArticles({ status: "published" });
  for (const article of publishedArticles) {
    const articlePath = `/blog/${article.slug}`;
    for (const locale of locales) {
      entries.push({
        url: urlFor(articlePath, locale),
        alternates: alternatesFor(articlePath),
        lastModified: new Date(article.updatedAt || article.publishedAt),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
