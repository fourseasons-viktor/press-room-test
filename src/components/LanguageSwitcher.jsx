"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LanguageSwitcher({ locale, settings }) {
  const pathname = usePathname() || `/${locale}`;
  const targetLocale = locale === "fr" ? "en" : "fr";
  const targetPath = pathname.replace(/^\/(en|fr)(?=\/|$)/, `/${targetLocale}`);
  const targetLabel =
    targetLocale === "fr"
      ? settings.frenchLanguageName
      : settings.englishLanguageName;

  return (
    <Link
      aria-label={`${settings.languageSwitcherLabel}: ${targetLabel}`}
      className="font-medium underline underline-offset-2 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      href={targetPath}
      hrefLang={targetLocale === "fr" ? "fr-CA" : "en"}
    >
      {targetLabel}
    </Link>
  );
}
