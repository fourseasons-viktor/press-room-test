import { cache } from "react";
import { createClient } from "contentful";
import { placeholderArticles } from "./placeholder-articles.mjs";
import {
  frenchArticles,
  frenchHomePage,
  frenchSiteSettings,
} from "./french-content.mjs";
import { getLocaleConfig } from "./i18n";
import {
  defaultHomePage,
  defaultSiteSettings,
} from "./site-content.mjs";

export { placeholderArticles };

function isContentfulConfigured() {
  return Boolean(
    process.env.CONTENTFUL_SPACE_ID && process.env.CONTENTFUL_DELIVERY_TOKEN,
  );
}

function createContentfulClient() {
  return createClient({
    space: process.env.CONTENTFUL_SPACE_ID,
    accessToken: process.env.CONTENTFUL_DELIVERY_TOKEN,
    environment: process.env.CONTENTFUL_ENVIRONMENT || "master",
  });
}

function getDefaultSiteSettings(locale) {
  return locale === "fr"
    ? { ...defaultSiteSettings, ...frenchSiteSettings }
    : defaultSiteSettings;
}

function getDefaultHomePage(locale) {
  return locale === "fr"
    ? { ...defaultHomePage, ...frenchHomePage }
    : defaultHomePage;
}

function getLocaleArticles(locale) {
  return locale === "fr" ? frenchArticles : placeholderArticles;
}

function getPreviewResult(notice, locale, error = null) {
  if (error) {
    console.error("Contentful request failed:", error.message);
  }

  return {
    articles: getLocaleArticles(locale),
    isPreview: true,
    notice,
  };
}

function getAssetUrl(asset) {
  const url = asset?.fields?.file?.url;
  if (!url) return "";
  return url.startsWith("//") ? `https:${url}` : url;
}

function mapSiteSettings(entry, locale) {
  const defaults = getDefaultSiteSettings(locale);
  if (!entry) return defaults;

  const fields = entry.fields;
  return {
    ...defaults,
    ...fields,
    headerLinks: {
      ...defaults.headerLinks,
      ...fields.headerLinks,
      items: Array.isArray(fields.headerLinks?.items)
        ? fields.headerLinks.items
        : defaults.headerLinks.items,
    },
    footerLinks: {
      ...defaults.footerLinks,
      ...fields.footerLinks,
      items: Array.isArray(fields.footerLinks?.items)
        ? fields.footerLinks.items
        : defaults.footerLinks.items,
    },
    articleLabels: {
      ...defaults.articleLabels,
      ...fields.articleLabels,
    },
  };
}

function mapHomePage(entry, locale) {
  const defaults = getDefaultHomePage(locale);
  if (!entry) return defaults;

  const fields = entry.fields;
  const galleryImages = fields.galleryImages?.items;

  return {
    ...defaults,
    ...fields,
    heroImageUrl: getAssetUrl(fields.heroImage),
    galleryImages: {
      ...defaults.galleryImages,
      ...fields.galleryImages,
      items: Array.isArray(galleryImages)
        ? galleryImages
        : defaults.galleryImages.items,
    },
  };
}

export const getSiteContent = cache(async function getSiteContent(locale = "en") {
  const localeConfig = getLocaleConfig(locale);
  if (!localeConfig) throw new Error(`Unsupported locale: ${locale}`);

  if (!isContentfulConfigured()) {
    return {
      settings: getDefaultSiteSettings(locale),
      homePage: getDefaultHomePage(locale),
      notice: "",
    };
  }

  try {
    const client = createContentfulClient();
    const [settingsResponse, homePageResponse] = await Promise.all([
      client.getEntries({
        content_type: "siteSettings",
        "fields.key": "global",
        locale: localeConfig.contentful,
        limit: 1,
      }),
      client.getEntries({
        content_type: "homePage",
        "fields.slug": "home",
        locale: localeConfig.contentful,
        include: 2,
        limit: 1,
      }),
    ]);

    return {
      settings: mapSiteSettings(settingsResponse.items[0], locale),
      homePage: mapHomePage(homePageResponse.items[0], locale),
      notice: "",
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown Contentful error";

    console.error("Contentful site content request failed:", message);
    return {
      settings: getDefaultSiteSettings(locale),
      homePage: getDefaultHomePage(locale),
      notice:
        locale === "fr"
          ? "Le contenu du site n’a pas pu être chargé depuis Contentful. Le contenu par défaut est affiché."
          : "Contentful site content could not be reached. Default copy is shown.",
    };
  }
});

function mapEntry({ fields }, locale) {
  const fallbackArticles = getLocaleArticles(locale);
  const fallback =
    fallbackArticles.find((article) => article.slug === fields.slug) ||
    fallbackArticles[0];
  const publishedAt =
    fields.publishedAt && !Number.isNaN(Date.parse(fields.publishedAt))
      ? fields.publishedAt
      : fallback.publishedAt;
  const readTime = Number.parseInt(fields.readTime, 10);

  return {
    ...fallback,
    ...fields,
    slug: fields.slug || fallback.slug,
    category: fields.category || fallback.category,
    title: fields.title || fallback.title,
    excerpt: fields.excerpt || fallback.excerpt,
    author:
      typeof fields.author === "string"
        ? fields.author
        : fields.author?.fields?.name || fallback.author,
    publishedAt,
    readTime: Number.isFinite(readTime) ? readTime : fallback.readTime,
    imageUrl: getAssetUrl(fields.heroImage) || fallback.imageUrl,
    body: fields.body || fallback.body,
    imageDescription:
      fields.imageDescription ||
      fields.heroImage?.fields?.title ||
      fallback.imageDescription,
    imageCaption:
      fields.imageCaption ||
      fields.heroImage?.fields?.description ||
      fallback.imageCaption,
  };
}

export async function getArticles(locale = "en") {
  const localeConfig = getLocaleConfig(locale);
  if (!localeConfig) throw new Error(`Unsupported locale: ${locale}`);

  if (!isContentfulConfigured()) {
    return getPreviewResult("", locale);
  }

  try {
    const client = createContentfulClient();
    const response = await client.getEntries({
      content_type: "blogPost",
      locale: localeConfig.contentful,
      order: ["-fields.publishedAt"],
      include: 2,
      limit: 12,
    });
    const articles = response.items.map((entry) => mapEntry(entry, locale));

    if (articles.length === 0) {
      return getPreviewResult("", locale);
    }

    return { articles, isPreview: false, notice: "" };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown Contentful error";

    return getPreviewResult(
      locale === "fr"
        ? "Contentful n’a pas pu être joint. Les articles de démonstration sont affichés."
        : "Contentful could not be reached. Sample content is shown instead.",
      locale,
      new Error(message),
    );
  }
}

export function getPreviewArticle(slug, locale = "en") {
  const fallbackArticles = getLocaleArticles(locale);
  const article =
    fallbackArticles.find((entry) => entry.slug === slug) ||
    fallbackArticles[0];

  return { ...article, slug };
}

export async function getArticleBySlug(slug, locale = "en") {
  const localeConfig = getLocaleConfig(locale);
  if (!localeConfig) throw new Error(`Unsupported locale: ${locale}`);

  if (!isContentfulConfigured()) {
    return {
      article: getPreviewArticle(slug, locale),
      isPreview: true,
      notice: "",
    };
  }

  try {
    const response = await createContentfulClient().getEntries({
      content_type: "blogPost",
      "fields.slug": slug,
      locale: localeConfig.contentful,
      include: 2,
      limit: 1,
    });

    return {
      article: response.items[0]
        ? mapEntry(response.items[0], locale)
        : null,
      isPreview: false,
      notice: "",
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown Contentful error";

    return {
      article: getPreviewArticle(slug, locale),
      ...getPreviewResult(
        locale === "fr"
          ? "Contentful n’a pas pu être joint. Les articles de démonstration sont affichés."
          : "Contentful could not be reached. Sample content is shown instead.",
        locale,
        new Error(message),
      ),
    };
  }
}
