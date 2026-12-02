import Link from "next/link";
import { localizeHref } from "@/lib/i18n";

export default function SiteFooter({ locale, settings }) {
  return (
    <footer className="border-t border-line" id="contact">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-[9px] text-ink md:px-12">
        <Link
          className="text-[12px] font-bold uppercase tracking-[0.02em]"
          href={`/${locale}`}
        >
          {settings.siteName}
        </Link>
        <nav
          aria-label={settings.footerNavigationLabel}
          className="flex gap-4"
        >
          {settings.footerLinks.items.map(({ label, href, id }) => (
            <Link
              className="hover:text-ink"
              href={localizeHref(href, locale)}
              id={id}
              key={label}
            >
              {label}
            </Link>
          ))}
          <span>
            © {new Date().getFullYear()} {settings.footerCopyrightName}
          </span>
        </nav>
      </div>
    </footer>
  );
}
