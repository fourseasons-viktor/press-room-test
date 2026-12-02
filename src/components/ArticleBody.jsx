import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { slugifyHeading } from "@/lib/article-utils";

function getNodeText(node) {
  if (typeof node.value === "string") return node.value;
  return (node.content || []).map(getNodeText).join("");
}

const richTextOptions = {
  renderNode: {
    paragraph: (_, children) => (
      <p className="mb-4 text-[13px] leading-[1.5] text-ink">{children}</p>
    ),
    "heading-2": (node, children) => (
      <h2
        className="mb-3 mt-6 text-[18px] font-semibold leading-[1.4]"
        id={slugifyHeading(getNodeText(node).trim())}
      >
        {children}
      </h2>
    ),
    "heading-3": (_, children) => (
      <h3 className="mb-3 mt-5 text-[16px] font-semibold">{children}</h3>
    ),
    blockquote: (_, children) => (
      <blockquote className="my-5 bg-[#efefef] px-4 py-3 text-[17px] font-semibold leading-[1.4]">
        {children}
      </blockquote>
    ),
    "unordered-list": (_, children) => (
      <ul className="mb-4 list-disc space-y-2 pl-5 text-[13px] leading-[1.5] text-ink">
        {children}
      </ul>
    ),
    "ordered-list": (_, children) => (
      <ol className="mb-4 list-decimal space-y-2 pl-5 text-[13px] leading-[1.5] text-ink">
        {children}
      </ol>
    ),
  },
};

export default function ArticleBody({ article }) {
  if (article.body?.nodeType === "document") {
    return (
      <div className="article-copy">
        {documentToReactComponents(article.body, richTextOptions)}
      </div>
    );
  }

  if (typeof article.body === "string") {
    return <p className="text-[13px] leading-[1.5] text-ink">{article.body}</p>;
  }

  const intro = article.body[0]?.paragraphs[0];

  return (
    <div className="article-copy">
      {intro && (
        <p className="mb-4 text-[13px] leading-[1.5] text-ink">{intro}</p>
      )}
      {article.body.map((section, index) => (
        <section className="mb-7" key={section.heading}>
          <h2 className="mb-3 mt-5 text-[18px] font-semibold leading-[1.4]">
            {section.heading}
          </h2>
          {section.paragraphs
            .slice(index === 0 && intro ? 1 : 0)
            .map((paragraph) => (
              <p
                className="mb-4 text-[13px] leading-[1.5] text-ink"
                key={paragraph}
              >
                {paragraph}
              </p>
            ))}
          {section.quote && (
            <blockquote className="my-5 bg-[#efefef] px-4 py-3 text-[17px] font-semibold leading-[1.4]">
              “{section.quote}”
            </blockquote>
          )}
        </section>
      ))}
    </div>
  );
}
