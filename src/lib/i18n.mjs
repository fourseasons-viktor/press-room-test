export const locales = {
  en: {
    code: "en",
    contentful: "en-US",
    htmlLang: "en",
  },
  fr: {
    code: "fr",
    contentful: "fr-CA",
    htmlLang: "fr-CA",
  },
};

export function getLocaleConfig(locale) {
  return locales[locale] || null;
}

export function localizeHref(href, locale) {
  if (!href || href.startsWith("//") || /^[a-z]+:/i.test(href)) return href;
  if (href.startsWith("#")) return `/${locale}/${href}`;

  const [path, ...suffix] = href.split(/(?=[?#])/);
  const remainingPath = path.replace(/^\/+/, "");
  const suffixText = suffix.join("");

  if (path === `/${locale}` || path.startsWith(`/${locale}/`)) {
    return `${path}${suffixText}`;
  }

  if (!remainingPath && suffixText) return `/${locale}/${suffixText}`;

  return `/${locale}${remainingPath ? `/${remainingPath}` : ""}${suffixText}`;
}
