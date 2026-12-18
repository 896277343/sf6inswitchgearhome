"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mainMenu } from "@/menu.config";
import { cn } from "@/lib/utils";
import Logo from "@/public/logo.svg";
import Image from "next/image";
import Link from "next/link";
import { MobileNav } from "@/components/nav/mobile-nav";
import { getLocaleMeta, localizePath } from "@/lib/i18n/locales";

interface NavProps {
  className?: string;
  children?: React.ReactNode;
  id?: string;
  locale: string;
  publishedLocales: string[];
  customLocales?: Array<{ code: string; name: string; region: string; dir?: "ltr" | "rtl" }>;
  brandName: string;
  labels: Record<string, string>;
}

export function Nav({ className, children, id, locale, publishedLocales, customLocales, brandName, labels }: NavProps) {
  const pathname = usePathname();
  const langRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (langRef.current) langRef.current.open = false;
  }, [pathname]);

  return (
    <nav className={cn("z-50 bg-background md:sticky md:top-0", "border-b", className)} id={id}>
      <div
        id="nav-container"
        className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-8 sm:py-4"
      >
        <Link
          className="flex items-center gap-4 transition-all hover:opacity-75"
          href={localizePath("/", locale)}
        >
          <Image src={Logo} alt={`${brandName} Logo`} loading="eager" width={42} height={26.44} />
          <span className="text-sm font-semibold leading-none">{brandName}</span>
        </Link>
        {children}
        <div className="flex items-center gap-2">
          <div className="mx-2 hidden md:flex">
            {Object.entries(mainMenu).map(([key, href]) => (
              <Button key={href} asChild variant="ghost" size="sm">
                <Link href={localizePath(href, locale)}>
                  {labels[key] || key.charAt(0).toUpperCase() + key.slice(1)}
                </Link>
              </Button>
            ))}
          </div>
          <Button asChild size="lg" className="hidden bg-blue-800 text-white hover:bg-blue-700 sm:flex">
            <Link href={localizePath("/contact", locale)}>{labels.cta || "Get in touch"}</Link>
          </Button>

          {publishedLocales.length > 1 && (
            <details ref={langRef} className="relative">
              <summary
                aria-label={labels.language || "Language"}
                className="flex h-10 cursor-pointer list-none items-center gap-1.5 rounded-md border px-2.5 text-xs font-semibold uppercase hover:bg-slate-100"
              >
                <Globe className="h-4 w-4 text-blue-800" />
                <span>{locale}</span>
              </summary>
              <div className="absolute right-0 top-[calc(100%+0.5rem)] z-50 max-h-72 min-w-36 overflow-y-auto rounded-md border bg-white p-1 text-slate-900 shadow-lg">
                {publishedLocales.map((code) => {
                  const meta = getLocaleMeta(code, customLocales);
                  return (
                    <Link
                      key={code}
                      href={localizePath(pathname, code)}
                      hrefLang={code}
                      lang={code}
                      onClick={() => {
                        if (langRef.current) langRef.current.open = false;
                      }}
                      className={`block rounded px-3 py-2 text-sm hover:bg-slate-100 ${
                        code === locale ? "font-semibold text-blue-800" : ""
                      }`}
                    >
                      {meta.name}
                    </Link>
                  );
                })}
              </div>
            </details>
          )}

          <MobileNav />
        </div>
      </div>
    </nav>
  );
}
