import Link from "next/link";
import ContentNotice from "@/components/ContentNotice";
import PlaceholderImage from "@/components/PlaceholderImage";
import StoryCard from "@/components/StoryCard";
import { getArticles, getSiteContent } from "@/lib/contentful";
import { localizeHref } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function HomePage({ params }) {
  const { locale } = await params;
  const [articleResult, siteContent] = await Promise.all([
    getArticles(locale),
    getSiteContent(locale),
  ]);
  const { articles } = articleResult;
  const { homePage, settings } = siteContent;
  const notice = [articleResult.notice, siteContent.notice]
    .filter(Boolean)
    .join(" ");
  const galleryImages = homePage.galleryImages.items;

  return (
    <>
      <ContentNotice message={notice} />
      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-8 md:grid-cols-[0.9fr_1fr] md:gap-8 md:px-12 md:py-10">
          <div>
            <p className="mb-4 text-[9px] font-semibold uppercase tracking-[0.08em] text-ink">
              {homePage.heroEyebrow}
            </p>
            <h1 className="max-w-[17rem] font-sans text-2xl font-bold leading-[1.3] tracking-normal">
              {homePage.heroTitle}
            </h1>
            <p className="mt-3 max-w-[19rem] text-[11px] leading-[1.45] text-ink">
              {homePage.heroDescription}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                className="border border-ink bg-ink px-3 py-2 text-[10px] font-medium text-white transition-colors hover:bg-transparent hover:text-ink"
                href={localizeHref(homePage.heroPrimaryCtaHref, locale)}
              >
                {homePage.heroPrimaryCtaLabel}
              </Link>
              <Link
                className="border border-ink px-3 py-2 text-[10px] font-medium transition-colors hover:bg-ink hover:text-white"
                href={localizeHref(homePage.heroSecondaryCtaHref, locale)}
              >
                {homePage.heroSecondaryCtaLabel}
              </Link>
            </div>
          </div>
          <PlaceholderImage
            className="aspect-[1.72] w-full"
            description={homePage.heroImageDescription}
            label={homePage.heroImageLabel}
            src={homePage.heroImageUrl}
          />
        </section>

        <section className="bg-[#ebebeb]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3 md:px-12">
            <p className="text-[10px] font-semibold">
              {homePage.featureBarMessage}
            </p>
            <Link
              className="border border-ink bg-white px-3 py-2 text-[10px] font-medium transition-colors hover:bg-ink hover:text-white"
              href={localizeHref(homePage.featureBarCtaHref, locale)}
            >
              {homePage.featureBarCtaLabel}
            </Link>
          </div>
        </section>

        <section
          className="mx-auto grid max-w-6xl gap-5 px-6 py-9 md:grid-cols-[0.7fr_1.3fr] md:gap-8 md:px-12 md:py-9"
          id="about"
        >
          <div>
            <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.08em] text-ink">
              {homePage.aboutEyebrow}
            </p>
            <h2 className="max-w-[12rem] text-xl font-bold leading-[1.35]">
              {homePage.aboutTitle}
            </h2>
          </div>
          <div className="max-w-xl">
            <h3 className="text-[13px] font-semibold leading-[1.4]">
              {homePage.aboutSubtitle}
            </h3>
            <p className="mt-3 text-[11px] leading-[1.45] text-ink">
              {homePage.aboutBody}
            </p>
            <Link
              className="mt-3 inline-flex text-[10px] font-semibold underline-offset-4 hover:text-accent"
              href={localizeHref(homePage.aboutLinkHref, locale)}
            >
              {homePage.aboutLinkLabel}
              <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
        </section>

        <section
          className="mx-auto max-w-6xl px-6 pb-10 pt-7 md:px-12 md:pb-12 md:pt-7"
          id="gallery"
        >
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.08em] text-ink">
                {homePage.galleryEyebrow}
              </p>
              <h2 className="text-[21px] font-bold leading-[1.3]">
                {homePage.galleryTitle}
              </h2>
            </div>
            <Link
              className="text-[10px] font-medium underline-offset-4 hover:text-accent"
              href={localizeHref(homePage.galleryLinkHref, locale)}
            >
              {homePage.galleryLinkLabel} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
            {galleryImages.map((image, index) => (
              <PlaceholderImage
                className="aspect-[1.8] w-full"
                description={image.description}
                key={`${image.label}-${index}`}
                label={image.label}
                src={image.imageUrl}
              />
            ))}
          </div>
          <p className="mt-3 text-[9px] text-muted">
            {homePage.galleryCaption}
          </p>
        </section>

        <section className="bg-[#f4f4f4] py-7 sm:py-8" id="articles">
          <div className="mx-auto max-w-6xl px-6 md:px-12">
            <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.08em] text-ink">
              {homePage.articlesEyebrow}
            </p>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-xl font-bold leading-[1.35]">
                {homePage.articlesTitle}
              </h2>
              <Link
                className="text-[10px] font-medium underline-offset-4 hover:text-accent"
                href={localizeHref(homePage.articlesBrowseHref, locale)}
              >
                {homePage.articlesBrowseLabel}{" "}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-3 sm:gap-6">
              {articles.slice(0, 3).map((article, index) => (
                <StoryCard
                  article={article}
                  index={index}
                  key={article.slug}
                  labels={settings}
                  locale={locale}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
