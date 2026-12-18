import { Section, Container } from "@/components/craft";
import { mainMenu, contentMenu } from "@/menu.config";
import type { SiteSettings } from "@/config/site";
import { localizePath } from "@/lib/i18n/locales";
import Logo from "@/public/logo.svg";
import Image from "next/image";
import Link from "next/link";

export function Footer({
  locale,
  settings,
  t,
}: {
  locale: string;
  settings: SiteSettings;
  t: Record<string, string>;
}) {
  return (
    <footer>
      <Section>
        <Container className="grid gap-12 md:grid-cols-[1.5fr_0.5fr_0.5fr]">
          <div className="not-prose flex flex-col gap-6">
            <Link href={localizePath("/", locale)}>
              <span className="sr-only">{settings.brandName}</span>
              <Image src={Logo} alt={`${settings.brandName} Logo`} width={42} height={26.44} />
            </Link>
            <div className="space-y-3">
              <p className="font-medium">{settings.tagline}</p>
              <p className="text-sm leading-6 text-muted-foreground">{settings.description}</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <h2 className="text-base font-medium">{t["footer.website"] || "Website"}</h2>
            {Object.entries(mainMenu).map(([key, href]) => (
              <Link
                className="underline-offset-4 hover:underline"
                key={href}
                href={localizePath(href, locale)}
              >
                {t[`nav.${key}`] || key.charAt(0).toUpperCase() + key.slice(1)}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <h2 className="text-base font-medium">{t["footer.resources"] || "Resources"}</h2>
            {Object.entries(contentMenu).map(([key, href]) => (
              <Link
                className="underline-offset-4 hover:underline"
                key={href}
                href={localizePath(href, locale)}
              >
                {t[`nav.${key}`] || key.charAt(0).toUpperCase() + key.slice(1)}
              </Link>
            ))}
          </div>
        </Container>
        <Container className="not-prose flex flex-col gap-6 border-t md:flex-row md:items-center md:justify-end md:gap-2">
          <p className="text-muted-foreground">
            &copy; {settings.brandName}. {t["footer.rights"] || "All rights reserved."} {new Date().getFullYear()}.
          </p>
        </Container>
      </Section>
    </footer>
  );
}
