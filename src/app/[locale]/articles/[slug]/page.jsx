import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/ArticleBody";
import ContentNotice from "@/components/ContentNotice";
import PlaceholderImage from "@/components/PlaceholderImage";
import StoryCard from "@/components/StoryCard";
import { getArticleSections } from "@/lib/article-utils";
import {
  getArticleBySlug,
  getArticles,
  getPreviewArticle,
  getSiteContent,
} from "@/lib/contentful";
import { getLocaleConfig } from "@/lib/i18n";

export const dynamic = "force-dynamic";

function formatDate(date, fallbackLabel, locale) {
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return fallbackLabel;

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
    year: "numeric",
  }).format(value);
}

export async function generateMetadata({ params }) {
  const { slug, locale } = await params;
  const { article } = await getArticleBySlug(slug, locale);

  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }) {
  const { slug, locale } = await params;
  const [articleResult, articleList, siteContent] = await Promise.all([
    getArticleBySlug(slug, locale),
    getArticles(locale),
    getSiteContent(locale),
  ]);
  const article =
    articleResult.article ||
    (articleList.isPreview ? getPreviewArticle(slug, locale) : null);

  if (!article) notFound();

  const notice = [
    ...new Set(
      [
        articleResult.notice,
        articleList.notice,
        siteContent.notice,
      ].filter(Boolean),
    ),
  ].join(" ");
  const sections = getArticleSections(article);
  const { settings } = siteContent;
  const { articleLabels } = settings;
  const localeConfig = getLocaleConfig(locale);
  const relatedArticles = articleList.articles
    .filter((entry) => entry.slug !== article.slug)
    .slice(0, 3);

  return (
    <>
      <ContentNotice message={notice} />
      <main className="mx-auto max-w-6xl px-6 pb-12 md:px-12">
        <nav
          aria-label={articleLabels.breadcrumbNavigationLabel}
          className="flex flex-wrap gap-2 pb-3 pt-7 text-[9px] text-ink"
        >
          <Link className="hover:text-ink" href={`/${locale}`}>
            {articleLabels.homeBreadcrumb}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            className="hover:text-ink"
            href={`/${locale}/#articles`}
          >
            {articleLabels.articlesBreadcrumb}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{article.category}</span>
        </nav>

        <header className="max-w-3xl">
          <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-ink">
            {article.category}
          </p>
          <h1 className="max-w-[20rem] text-[30px] font-bold leading-[1.4] tracking-normal">
            {article.title}
          </h1>
          <p className="mt-2 max-w-2xl text-[12px] leading-[1.5] text-ink">
            {article.excerpt}
          </p>
          <p className="mt-2 text-[9px] text-ink">
            {articleLabels.bylinePrefix} {article.author}{" "}
            <span aria-hidden="true">·</span>{" "}
            {formatDate(
              article.publishedAt,
              articleLabels.dateFallback,
              localeConfig.htmlLang,
            )}{" "}
            <span aria-hidden="true">·</span> {article.readTime}{" "}
            {articleLabels.readTimeSuffix}
          </p>
        </header>

        <figure className="mt-7">
          <PlaceholderImage
            className="aspect-[2.73] w-full"
            description={article.imageDescription}
            label={articleLabels.articleImageLabel}
            src={article.imageUrl}
          />
          <figcaption className="mt-2 text-[9px] text-ink">
            {articleLabels.imageCaptionPrefix} {article.imageCaption}
          </figcaption>
        </figure>

        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_10.5rem] md:gap-8">
          <article className="max-w-3xl" id="article-body">
            <ArticleBody article={article} />
            <p className="mt-8 border-t border-line pt-4 text-[9px] text-ink">
              {articleLabels.topicPrefix} {article.category}{" "}
              <span aria-hidden="true">·</span>{" "}
              <a
                className="underline-offset-2"
                href={`mailto:?subject=${encodeURIComponent(articleLabels.shareSubject)}`}
              >
                {articleLabels.shareArticleLabel}
              </a>
            </p>
          </article>

          <aside className="space-y-6 md:pt-1">
            {sections.length > 0 && (
              <nav
                aria-label={articleLabels.tableOfContentsTitle}
                className="border-l border-line pl-4"
              >
                <h2 className="mb-3 text-[9px] font-bold uppercase tracking-[0.06em]">
                  {articleLabels.tableOfContentsTitle}
                </h2>
                <ol className="space-y-2 text-[9px] leading-[1.45] text-ink">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        className="hover:text-ink"
                        href={`#${section.id}`}
                      >
                        {String(index + 1).padStart(2, "0")}{" "}
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <section className="bg-[#efefef] p-4">
              <h2 className="text-[13px] font-semibold">
                {articleLabels.journalCardTitle}
              </h2>
              <p className="mt-2 text-[10px] leading-[1.45] text-ink">
                {articleLabels.journalCardDescription}
              </p>
              <Link
                className="mt-3 inline-flex text-[9px] font-semibold underline-offset-2"
                href={`/${locale}/#articles`}
              >
                {articleLabels.browseArticlesLabel}
                <span aria-hidden="true" className="ml-1">→</span>
              </Link>
            </section>
          </aside>
        </div>

      </main>

      {relatedArticles.length > 0 && (
        <section className="bg-[#f4f4f4] py-7 sm:py-8" id="more-journal">
          <div className="mx-auto max-w-6xl px-6 md:px-12">
            <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-ink">
              {articleLabels.keepReadingLabel}
            </p>
            <h2 className="mb-5 text-xl font-bold leading-[1.35]">
              {articleLabels.moreStoriesTitle}
            </h2>
            <div className="grid gap-5 sm:grid-cols-3 sm:gap-6">
              {relatedArticles.map((relatedArticle, index) => (
                <StoryCard
                  article={relatedArticle}
                  index={index}
                  key={relatedArticle.slug}
                  labels={settings}
                  locale={locale}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
