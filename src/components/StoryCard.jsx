import Link from "next/link";
import PlaceholderImage from "./PlaceholderImage";

export default function StoryCard({ article, index = 0, labels, locale }) {
  const imageLabel = `${labels.storyCardImageLabel} ${index + 1}`;

  return (
    <article className="min-w-0">
      <Link
        aria-label={`${labels.storyCardReadLabel}: ${article.title}`}
        className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        href={`/${locale}/articles/${article.slug}`}
      >
        <PlaceholderImage
          className="aspect-[1.82] w-full transition-opacity group-hover:opacity-80"
          label={imageLabel}
          src={article.imageUrl}
        />
        <p className="mt-3 text-[8px] font-medium uppercase tracking-[0.04em] text-ink">
          {article.category} <span aria-hidden="true">/</span>{" "}
          {article.readTime} {labels.storyCardReadTimeSuffix}
        </p>
        <h3 className="mt-2 text-[16px] font-semibold leading-[1.35] group-hover:underline">
          {article.title}
        </h3>
        <p className="mt-2 text-[11px] leading-[1.45] text-ink">
          {article.excerpt}
        </p>
        <span className="mt-3 inline-flex border border-ink px-3 py-2 text-[9px] font-medium transition-colors group-hover:bg-ink group-hover:text-white">
          {labels.storyCardReadLabel}
          <span aria-hidden="true" className="ml-2">→</span>
        </span>
      </Link>
    </article>
  );
}
