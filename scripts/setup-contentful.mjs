import { placeholderArticles } from "../src/lib/placeholder-articles.mjs";
import {
  defaultHomePage,
  defaultSiteSettings,
} from "../src/lib/site-content.mjs";
import {
  frenchArticles,
  frenchHomePage,
  frenchSiteSettings,
} from "../src/lib/french-content.mjs";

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
    const validationErrors = result?.details?.errors
      ?.map(
        (validationError) =>
          `${validationError.name} at ${validationError.path?.join(".") || "entry"}: ${validationError.details || "invalid value"}`,
      )
      .join("; ");
    const error = new Error(
      `Contentful API request failed (${response.status}${
        errorCode ? `, ${errorCode}` : ""
      }): ${
        validationErrors || result?.message || response.statusText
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
      localized: true,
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
      localized: true,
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
      localized: true,
      required: false,
    },
    {
      id: "heroImage",
      name: "Hero image",
      type: "Link",
      linkType: "Asset",
      localized: true,
      required: false,
    },
    {
      id: "author",
      name: "Author",
      type: "Symbol",
      localized: true,
      required: false,
    },
    {
      id: "category",
      name: "Category",
      type: "Symbol",
      localized: true,
      required: false,
    },
    {
      id: "readTime",
      name: "Read time",
      type: "Integer",
      localized: false,
      required: false,
    },
    {
      id: "imageDescription",
      name: "Image description",
      type: "Text",
      localized: true,
      required: false,
    },
    {
      id: "imageCaption",
      name: "Image caption",
      type: "Text",
      localized: true,
      required: false,
    },
  ];
}

function field(id, name, type = "Symbol", required = false, localized = true) {
  return { id, name, type, localized, required };
}

function objectField(id, name) {
  return field(id, name, "Object");
}

function siteSettingsFields() {
  return [
    field("key", "Key", "Symbol", true, false),
    field("siteName", "Site name", "Symbol", true),
    field("siteDescription", "Site description", "Text", true),
    field("languageSwitcherLabel", "Language switcher label"),
    field("englishLanguageName", "English language name"),
    field("frenchLanguageName", "French language name"),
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
    field("slug", "Slug", "Symbol", true, false),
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
      (existing && existing.type !== expected.type) ||
      (existing &&
        expected.linkType &&
        existing.linkType !== expected.linkType)
    );
  });

  if (incompatibleFields.length > 0) {
    throw new Error(
      `The existing ${contentTypeId} content type has incompatible fields: ${incompatibleFields
        .map((field) => field.id)
        .join(", ")}. Update it in Contentful before seeding.`,
    );
  }

  const updatedFields = fields.map((expected) => {
    const existing = existingFields.get(expected.id);
    return existing
      ? {
          ...existing,
          ...expected,
          validations: expected.validations || existing.validations,
        }
      : expected;
  });
  const expectedIds = new Set(fields.map((field) => field.id));
  const additionalFields = contentType.fields.filter(
    (field) => !expectedIds.has(field.id),
  );
  const hasFieldChanges =
    updatedFields.length !== contentType.fields.length ||
    updatedFields.some((field) => {
      const existing = existingFields.get(field.id);
      return !existing || existing.localized !== field.localized;
    });

  if (hasFieldChanges) {
    contentType = await request(`/content_types/${contentTypeId}`, {
      method: "PUT",
      headers: { "X-Contentful-Version": String(contentType.sys.version) },
      body: {
        name: contentType.name,
        description: contentType.description,
        displayField: contentType.displayField,
        fields: [...updatedFields, ...additionalFields],
      },
    });
    contentType.sys.publishedVersion = null;
    console.log(`Updated localized fields on ${contentTypeId}.`);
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

async function ensureFrenchLocale(fallbackCode) {
  const { items } = await request("/locales");
  const locale = items.find((item) => item.code === "fr-CA");
  if (locale) return locale.code;

  await request("/locales", {
    method: "POST",
    body: {
      name: "French (Canada)",
      code: "fr-CA",
      fallbackCode,
      optional: false,
    },
  });
  console.log(`Created the fr-CA locale with fallback to ${fallbackCode}.`);
  return "fr-CA";
}

async function seedArticle(article, translation, locale, frenchLocale) {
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
        title: {
          [locale]: article.title,
          [frenchLocale]: translation.title,
        },
        slug: { [locale]: article.slug },
        excerpt: {
          [locale]: article.excerpt,
          [frenchLocale]: translation.excerpt,
        },
        publishedAt: { [locale]: article.publishedAt },
        body: {
          [locale]: richTextDocument(article.body),
          [frenchLocale]: richTextDocument(translation.body),
        },
        author: {
          [locale]: article.author,
          [frenchLocale]: translation.author,
        },
        category: {
          [locale]: article.category,
          [frenchLocale]: translation.category,
        },
        readTime: { [locale]: article.readTime },
        imageDescription: {
          [locale]: article.imageDescription,
          [frenchLocale]: translation.imageDescription,
        },
        imageCaption: {
          [locale]: article.imageCaption,
          [frenchLocale]: translation.imageCaption,
        },
      },
    },
  });

  await request(`/entries/${encodeURIComponent(entry.sys.id)}/published`, {
    method: "PUT",
    headers: { "X-Contentful-Version": String(entry.sys.version) },
  });
  console.log(`Created and published article: ${article.slug}`);
}

async function ensureLocalizedEntry(
  contentTypeId,
  fieldId,
  value,
  localizedValuesByLocale,
) {
  const query = new URLSearchParams({
    content_type: contentTypeId,
    [`fields.${fieldId}`]: value,
    limit: "1",
  });
  const { items } = await request(`/entries?${query}`);
  const entry = items[0];

  if (!entry) {
    throw new Error(
      `Could not find ${contentTypeId} entry with ${fieldId} "${value}".`,
    );
  }

  const updatedFields = { ...entry.fields };
  let hasChanges = false;

  for (const [locale, localizedValues] of Object.entries(
    localizedValuesByLocale,
  )) {
    for (const [id, fieldValue] of Object.entries(localizedValues)) {
      if (fieldValue === undefined) continue;

      const localeValues = { ...(updatedFields[id] || {}) };
      if (Object.prototype.hasOwnProperty.call(localeValues, locale)) continue;

      localeValues[locale] = fieldValue;
      updatedFields[id] = localeValues;
      hasChanges = true;
    }
  }

  if (!hasChanges) {
    console.log(`Skipped existing localized ${contentTypeId} content: ${value}`);
    return;
  }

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
  console.log(`Published localized ${contentTypeId} content: ${value}`);
}

function getArticleContent(article) {
  return {
    title: article.title,
    excerpt: article.excerpt,
    body: richTextDocument(article.body),
    author: article.author,
    category: article.category,
    imageDescription: article.imageDescription,
    imageCaption: article.imageCaption,
  };
}

async function seedSingleEntry(
  contentTypeId,
  fieldId,
  value,
  fields,
  locale,
  additionalLocaleFields = {},
) {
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
  for (const [additionalLocale, localeFields] of Object.entries(
    additionalLocaleFields,
  )) {
    for (const [id, fieldValue] of Object.entries(localeFields)) {
      entryFields[id] = {
        ...(entryFields[id] || {}),
        [additionalLocale]: fieldValue,
      };
    }
  }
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
  const locale = await getDefaultLocale();
  const frenchLocale = await ensureFrenchLocale(locale);
  const frenchArticlesBySlug = new Map(
    frenchArticles.map((article) => [article.slug, article]),
  );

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

  for (const article of placeholderArticles) {
    const frenchArticle = frenchArticlesBySlug.get(article.slug);
    if (!frenchArticle) {
      throw new Error(`Missing French translation for article ${article.slug}.`);
    }

    await seedArticle(article, frenchArticle, locale, frenchLocale);
    await ensureLocalizedEntry(
      "blogPost",
      "slug",
      article.slug,
      {
        [locale]: getArticleContent(article),
        [frenchLocale]: getArticleContent(frenchArticle),
      },
    );
  }

  await seedSingleEntry(
    "siteSettings",
    "key",
    defaultSiteSettings.key,
    defaultSiteSettings,
    locale,
    {
      [frenchLocale]: frenchSiteSettings,
    },
  );
  await ensureLocalizedEntry(
    "siteSettings",
    "key",
    defaultSiteSettings.key,
    {
      [locale]: Object.fromEntries(
        Object.entries(defaultSiteSettings).filter(([id]) => id !== "key"),
      ),
      [frenchLocale]: frenchSiteSettings,
    },
  );
  await seedSingleEntry(
    "homePage",
    "slug",
    defaultHomePage.slug,
    defaultHomePage,
    locale,
    {
      [frenchLocale]: frenchHomePage,
    },
  );
  await ensureLocalizedEntry(
    "homePage",
    "slug",
    defaultHomePage.slug,
    {
      [locale]: Object.fromEntries(
        Object.entries(defaultHomePage).filter(([id]) => id !== "slug"),
      ),
      [frenchLocale]: frenchHomePage,
    },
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
