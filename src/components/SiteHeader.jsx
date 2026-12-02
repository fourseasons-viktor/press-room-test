import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import { localizeHref } from "@/lib/i18n";

export default function SiteHeader({ locale, settings }) {
  const links = settings.headerLinks.items;

  return (
    <header className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-3 md:px-12">
        <Link
          className="text-[12px] font-bold uppercase tracking-[0.02em]"
          href={`/${locale}`}
        >
          {settings.siteName}
        </Link>
        <nav
          aria-label={settings.headerNavigationLabel}
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px]"
        >
          {links.map(({ label, href }) => (
            <Link
              className="transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              href={localizeHref(href, locale)}
              key={label}
            >
              {label}
            </Link>
          ))}
          <Link
            className="border border-ink px-3 py-1.5 text-[10px] transition-colors hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            href={localizeHref(settings.headerCtaHref, locale)}
          >
            {settings.headerCtaLabel}
          </Link>
          <LanguageSwitcher locale={locale} settings={settings} />
        </nav>
      </div>
    </header>
  );
}
