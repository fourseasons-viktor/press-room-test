import { placeholderArticles } from "../src/lib/placeholder-articles.mjs";
import {
  defaultHomePage,
  defaultSiteSettings,
} from "../src/lib/site-content.mjs";

const spaceId = process.env.CONTENTFUL_SPACE_ID;
const managementToken = process.env.CONTENTFUL_MANAGEMENT_TOKEN;
const environmentId = process.env.CONTENTFUL_ENVIRONMENT || "master";

if (!spaceId || !managementToken) {
  throw new Error(
    "Set CONTENTFUL_SPACE_ID and CONTENTFUL_MANAGEMENT_TOKEN in .env.local before running this command.",
  );
}

const apiRoot = `https://api.contentful.com/spaces/${encodeURIComponent(spaceId)}/environments/${encodeURIComponent(environmentId)}`;

async function request(path, { method = "GET", headers = {}, body } = {}) {
  let response;

  try {
    response = await fetch(`${apiRoot}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${managementToken}`,
        "Content-Type": "application/vnd.contentful.management.v1+json",
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    const causeCode =
      error instanceof Error &&
      error.cause &&
      typeof error.cause === "object" &&
      "code" in error.cause &&
      typeof error.cause.code === "string"
        ? error.cause.code
        : "";

    if (causeCode === "SELF_SIGNED_CERT_IN_CHAIN") {
      throw new Error(
        "Node could not verify the Contentful API certificate. In PowerShell set $env:NODE_USE_SYSTEM_CA = '1'; in Command Prompt run set NODE_USE_SYSTEM_CA=1. Rerun in the same terminal. Do not disable TLS certificate checks.",
      );
    }

    throw new Error(
      `Could not connect to the Contentful Management API${
        causeCode ? ` (${causeCode})` : ""
      }. Check the network connection and try again.`,
    );
  }

  const responseText = await response.text();
  const result = responseText ? JSON.parse(responseText) : null;

  if (!response.ok) {
    const errorCode = result?.sys?.id;
    const error = new Error(
      `Contentful API request failed (${response.status}${
        errorCode ? `, ${errorCode}` : ""
      }): ${
        result?.message || response.statusText
      }`,
    );
    error.status = response.status;
    throw error;
  }

  return result;
}

function contentTypeFields() {
  return [
    {
      id: "title",
      name: "Title",
      type: "Symbol",
      localized: false,
      required: true,
    },
    {
      id: "slug",
      name: "Slug",
      type: "Symbol",
      localized: false,
      required: true,
      validations: [{ unique: true }],
    },
    {
      id: "excerpt",
      name: "Excerpt",
      type: "Text",
      localized: false,
      required: true,
    },
    {
      id: "publishedAt",
      name: "Published at",
      type: "Date",
      localized: false,
      required: true,
    },
    {
      id: "body",
      name: "Body",
      type: "RichText",
      localized: false,
      required: false,
    },
    {
      id: "heroImage",
      name: "Hero image",
      type: "Link",
      linkType: "Asset",
      localized: false,
      required: false,
    },
    {
      id: "author",
      name: "Author",
      type: "Symbol",
      localized: false,
      required: false,
    },
    {
      id: "category",
      name: "Category",
      type: "Symbol",
      localized: false,
      required: false,
    },
    {
      id: "readTime",
      name: "Read time",
      type: "Integer",
      localized: false,
      required: false,
    },
  ];
}

function field(id, name, type = "Symbol", required = false) {
  return { id, name, type, localized: false, required };
}

function objectField(id, name) {
  return field(id, name, "Object");
}

function siteSettingsFields() {
  return [
    field("key", "Key", "Symbol", true),
    field("siteName", "Site name", "Symbol", true),
    field("siteDescription", "Site description", "Text", true),
    objectField("headerLinks", "Header links"),
    field("headerCtaLabel", "Header call to action"),
    field("headerCtaHref", "Header call to action URL"),
    field("headerNavigationLabel", "Header navigation label"),
    objectField("footerLinks", "Footer links"),
    field("footerNavigationLabel", "Footer navigation label"),
    field("footerCopyrightName", "Footer copyright name"),
    field("storyCardReadLabel", "Article card link label"),
    field("storyCardReadTimeSuffix", "Article card reading-time suffix"),
    field("storyCardImageLabel", "Article card image label"),
    objectField("articleLabels", "Article page labels"),
  ];
}

function homePageFields() {
  return [
    field("slug", "Slug", "Symbol", true),
    field("heroEyebrow", "Hero eyebrow"),
    field("heroTitle", "Hero title", "Text", true),
    field("heroDescription", "Hero description", "Text", true),
    field("heroPrimaryCtaLabel", "Primary hero button"),
    field("heroPrimaryCtaHref", "Primary hero button URL"),
    field("heroSecondaryCtaLabel", "Secondary hero button"),
    field("heroSecondaryCtaHref", "Secondary hero button URL"),
    field("heroImageLabel", "Hero image label"),
    field("heroImageDescription", "Hero image description", "Text"),
    {
      ...field("heroImage", "Hero image", "Link"),
      linkType: "Asset",
    },
    field("featureBarMessage", "Featured message", "Text"),
    field("featureBarCtaLabel", "Featured button"),
    field("featureBarCtaHref", "Featured button URL"),
    field("aboutEyebrow", "About eyebrow"),
    field("aboutTitle", "About title", "Text"),
    field("aboutSubtitle", "About subtitle", "Text"),
    field("aboutBody", "About copy", "Text"),
    field("aboutLinkLabel", "About link label"),
    field("aboutLinkHref", "About link URL"),
    field("galleryEyebrow", "Gallery eyebrow"),
    field("galleryTitle", "Gallery title", "Text"),
    field("galleryLinkLabel", "Gallery link label"),
    field("galleryLinkHref", "Gallery link URL"),
    field("galleryCaption", "Gallery caption", "Text"),
    objectField("galleryImages", "Gallery images"),
    field("articlesEyebrow", "Articles eyebrow"),
    field("articlesTitle", "Articles title", "Text"),
    field("articlesBrowseLabel", "Browse articles link"),
    field("articlesBrowseHref", "Browse articles URL"),
  ];
}

async function getContentType(contentTypeId) {
  try {
    return await request(`/content_types/${contentTypeId}`);
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}

async function ensureContentType(contentTypeId, definition, fields) {
  let contentType = await getContentType(contentTypeId);

  if (!contentType) {
    contentType = await request(`/content_types/${contentTypeId}`, {
      method: "PUT",
      body: {
        ...definition,
        fields,
      },
    });
    console.log(`Created the ${contentTypeId} content type.`);
  }

  const existingFields = new Map(
    contentType.fields.map((field) => [field.id, field]),
  );
  const incompatibleFields = fields.filter((expected) => {
    const existing = existingFields.get(expected.id);
    return (
      !existing ||
      existing.type !== expected.type ||
      (expected.linkType && existing.linkType !== expected.linkType)
    );
  });

  if (incompatibleFields.length > 0) {
    throw new Error(
      `The existing ${contentTypeId} content type is missing compatible fields: ${incompatibleFields
        .map((field) => field.id)
        .join(", ")}. Update it in Contentful before seeding.`,
    );
  }

  if (!contentType.sys.publishedVersion) {
    contentType = await request(`/content_types/${contentTypeId}/published`, {
      method: "PUT",
      headers: { "X-Contentful-Version": String(contentType.sys.version) },
    });
    console.log(`Published the ${contentTypeId} content type.`);
  }
}

function textNode(value) {
  return { nodeType: "text", value, marks: [], data: {} };
}

function paragraphNode(value) {
  return {
    nodeType: "paragraph",
    data: {},
    content: [textNode(value)],
  };
}

function richTextDocument(sections) {
  const content = [];

  sections.forEach((section, index) => {
    if (index === 0 && section.paragraphs[0]) {
      content.push(paragraphNode(section.paragraphs[0]));
    }

    content.push({
      nodeType: "heading-2",
      data: {},
      content: [textNode(section.heading)],
    });

    section.paragraphs
      .slice(index === 0 ? 1 : 0)
      .forEach((paragraph) => content.push(paragraphNode(paragraph)));

    if (section.quote) {
      content.push({
        nodeType: "blockquote",
        data: {},
        content: [paragraphNode(section.quote)],
      });
    }
  });

  return { nodeType: "document", data: {}, content };
}

async function getDefaultLocale() {
  const { items } = await request("/locales");
  const locale = items.find((item) => item.default)?.code;

  if (!locale) {
    throw new Error("Could not find a default locale in the Contentful space.");
  }

  return locale;
}

async function seedArticle(article, locale) {
  const query = new URLSearchParams({
    content_type: "blogPost",
    "fields.slug": article.slug,
    limit: "1",
  });
  const existing = await request(`/entries?${query}`);

  if (existing.items.length > 0) {
    console.log(`Skipped existing article: ${article.slug}`);
    return;
  }

  const entry = await request("/entries", {
    method: "POST",
    headers: { "X-Contentful-Content-Type": "blogPost" },
    body: {
      fields: {
        title: { [locale]: article.title },
        slug: { [locale]: article.slug },
        excerpt: { [locale]: article.excerpt },
        publishedAt: { [locale]: article.publishedAt },
        body: { [locale]: richTextDocument(article.body) },
        author: { [locale]: article.author },
        category: { [locale]: article.category },
        readTime: { [locale]: article.readTime },
      },
    },
  });

  await request(`/entries/${encodeURIComponent(entry.sys.id)}/published`, {
    method: "PUT",
    headers: { "X-Contentful-Version": String(entry.sys.version) },
  });
  console.log(`Created and published article: ${article.slug}`);
}

async function seedSingleEntry(contentTypeId, fieldId, value, fields, locale) {
  const query = new URLSearchParams({
    content_type: contentTypeId,
    [`fields.${fieldId}`]: value,
    limit: "1",
  });
  const existing = await request(`/entries?${query}`);

  if (existing.items.length > 0) {
    console.log(`Skipped existing ${contentTypeId} entry: ${value}`);
    return;
  }

  const entryFields = Object.fromEntries(
    Object.entries(fields).map(([id, fieldValue]) => [
      id,
      { [locale]: fieldValue },
    ]),
  );
  const entry = await request("/entries", {
    method: "POST",
    headers: { "X-Contentful-Content-Type": contentTypeId },
    body: { fields: entryFields },
  });

  await request(`/entries/${encodeURIComponent(entry.sys.id)}/published`, {
    method: "PUT",
    headers: { "X-Contentful-Version": String(entry.sys.version) },
  });
  console.log(`Created and published ${contentTypeId} entry: ${value}`);
}

async function ensureArticleLabels(locale) {
  const query = new URLSearchParams({
    content_type: "siteSettings",
    "fields.key": defaultSiteSettings.key,
    limit: "1",
  });
  const { items } = await request(`/entries?${query}`);
  const entry = items[0];

  if (!entry) return;

  const localizedLabels = entry.fields.articleLabels?.[locale] || {};
  const hasMissingLabels = Object.keys(defaultSiteSettings.articleLabels).some(
    (key) => !Object.prototype.hasOwnProperty.call(localizedLabels, key),
  );

  if (!hasMissingLabels) return;

  const updatedFields = {
    ...entry.fields,
    articleLabels: {
      ...entry.fields.articleLabels,
      [locale]: {
        ...defaultSiteSettings.articleLabels,
        ...localizedLabels,
      },
    },
  };
  const updatedEntry = await request(
    `/entries/${encodeURIComponent(entry.sys.id)}`,
    {
      method: "PUT",
      headers: { "X-Contentful-Version": String(entry.sys.version) },
      body: { fields: updatedFields },
    },
  );

  await request(
    `/entries/${encodeURIComponent(updatedEntry.sys.id)}/published`,
    {
      method: "PUT",
      headers: { "X-Contentful-Version": String(updatedEntry.sys.version) },
    },
  );
  console.log("Added missing default article labels to site settings.");
}

async function main() {
  await ensureContentType(
    "blogPost",
    {
      name: "Blog post",
      description: "Articles displayed in the journal.",
      displayField: "title",
    },
    contentTypeFields(),
  );
  await ensureContentType(
    "siteSettings",
    {
      name: "Site settings",
      description: "Shared copy and navigation used across the site.",
      displayField: "siteName",
    },
    siteSettingsFields(),
  );
  await ensureContentType(
    "homePage",
    {
      name: "Home page",
      description: "Content for the site's home page.",
      displayField: "slug",
    },
    homePageFields(),
  );
  const locale = await getDefaultLocale();

  for (const article of placeholderArticles) {
    await seedArticle(article, locale);
  }

  await seedSingleEntry(
    "siteSettings",
    "key",
    defaultSiteSettings.key,
    defaultSiteSettings,
    locale,
  );
  await seedSingleEntry(
    "homePage",
    "slug",
    defaultHomePage.slug,
    defaultHomePage,
    locale,
  );
  await ensureArticleLabels(locale);

  console.log(
    `Contentful setup complete for space ${spaceId}, environment ${environmentId}.`,
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
