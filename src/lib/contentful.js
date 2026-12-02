import { cache } from "react";
import { createClient } from "contentful";
import { placeholderArticles } from "./placeholder-articles.mjs";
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

function getPreviewResult(notice, error = null) {
  if (error) {
    console.error("Contentful request failed:", error.message);
  }

  return {
    articles: placeholderArticles,
    isPreview: true,
    notice,
  };
}

function getAssetUrl(asset) {
  const url = asset?.fields?.file?.url;
  if (!url) return "";
  return url.startsWith("//") ? `https:${url}` : url;
}

function mapSiteSettings(entry) {
  if (!entry) return defaultSiteSettings;

  const fields = entry.fields;
  return {
    ...defaultSiteSettings,
    ...fields,
    headerLinks: {
      ...defaultSiteSettings.headerLinks,
      ...fields.headerLinks,
      items: Array.isArray(fields.headerLinks?.items)
        ? fields.headerLinks.items
        : defaultSiteSettings.headerLinks.items,
    },
    footerLinks: {
      ...defaultSiteSettings.footerLinks,
      ...fields.footerLinks,
      items: Array.isArray(fields.footerLinks?.items)
        ? fields.footerLinks.items
        : defaultSiteSettings.footerLinks.items,
    },
    articleLabels: {
      ...defaultSiteSettings.articleLabels,
      ...fields.articleLabels,
    },
  };
}

function mapHomePage(entry) {
  if (!entry) return defaultHomePage;

  const fields = entry.fields;
  const galleryImages = fields.galleryImages?.items;

  return {
    ...defaultHomePage,
    ...fields,
    heroImageUrl: getAssetUrl(fields.heroImage),
    galleryImages: {
      ...defaultHomePage.galleryImages,
      ...fields.galleryImages,
      items: Array.isArray(galleryImages)
        ? galleryImages
        : defaultHomePage.galleryImages.items,
    },
  };
}

export const getSiteContent = cache(async function getSiteContent() {
  if (!isContentfulConfigured()) {
    return {
      settings: defaultSiteSettings,
      homePage: defaultHomePage,
      notice: "",
    };
  }

  try {
    const client = createContentfulClient();
    const [settingsResponse, homePageResponse] = await Promise.all([
      client.getEntries({
        content_type: "siteSettings",
        "fields.key": "global",
        limit: 1,
      }),
      client.getEntries({
        content_type: "homePage",
        "fields.slug": "home",
        include: 2,
        limit: 1,
      }),
    ]);

    return {
      settings: mapSiteSettings(settingsResponse.items[0]),
      homePage: mapHomePage(homePageResponse.items[0]),
      notice: "",
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown Contentful error";

    console.error("Contentful site content request failed:", message);
    return {
      settings: defaultSiteSettings,
      homePage: defaultHomePage,
      notice: "Contentful site content could not be reached. Default copy is shown.",
    };
  }
});

function mapEntry({ fields }) {
  const fallback = placeholderArticles[0];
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
      fields.heroImage?.fields?.title ||
      fallback.imageDescription,
    imageCaption:
      fields.heroImage?.fields?.description || fallback.imageCaption,
  };
}

export async function getArticles() {
  if (!isContentfulConfigured()) {
    return getPreviewResult("");
  }

  try {
    const client = createContentfulClient();
    const response = await client.getEntries({
      content_type: "blogPost",
      order: ["-fields.publishedAt"],
      include: 2,
      limit: 12,
    });
    const articles = response.items.map(mapEntry);

    if (articles.length === 0) {
      return getPreviewResult("");
    }

    return { articles, isPreview: false, notice: "" };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown Contentful error";

    return getPreviewResult(
      "Contentful could not be reached. Sample content is shown instead.",
      new Error(message),
    );
  }
}

export function getPreviewArticle(slug) {
  const article =
    placeholderArticles.find((entry) => entry.slug === slug) ||
    placeholderArticles[0];

  return { ...article, slug };
}

export async function getArticleBySlug(slug) {
  if (!isContentfulConfigured()) {
    return {
      article: getPreviewArticle(slug),
      isPreview: true,
      notice: "",
    };
  }

  try {
    const response = await createContentfulClient().getEntries({
      content_type: "blogPost",
      "fields.slug": slug,
      include: 2,
      limit: 1,
    });

    return {
      article: response.items[0] ? mapEntry(response.items[0]) : null,
      isPreview: false,
      notice: "",
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown Contentful error";

    return {
      article: getPreviewArticle(slug),
      ...getPreviewResult(
        "Contentful could not be reached. Sample content is shown instead.",
        new Error(message),
      ),
    };
  }
}
