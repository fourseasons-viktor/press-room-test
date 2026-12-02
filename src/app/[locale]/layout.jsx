import "../globals.css";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSiteContent } from "@/lib/contentful";
import { notFound } from "next/navigation";
import { getLocaleConfig } from "@/lib/i18n";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }];
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!getLocaleConfig(locale)) notFound();

  const { settings } = await getSiteContent(locale);
  return {
    title: {
      default: settings.siteName,
      template: `%s | ${settings.siteName}`,
    },
    description: settings.siteDescription,
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  const localeConfig = getLocaleConfig(locale);
  if (!localeConfig) notFound();

  const { settings } = await getSiteContent(locale);

  return (
    <html lang={localeConfig.htmlLang}>
      <body>
        <SiteHeader locale={locale} settings={settings} />
        {children}
        <SiteFooter locale={locale} settings={settings} />
      </body>
    </html>
  );
}
