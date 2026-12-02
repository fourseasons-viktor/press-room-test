function textFromRichTextNode(node) {
  if (typeof node.value === "string") return node.value;
  return (node.content || []).map(textFromRichTextNode).join("");
}

export function slugifyHeading(value) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getArticleSections(article) {
  if (Array.isArray(article.body)) {
    return article.body.map((section) => ({
      id: slugifyHeading(section.heading),
      title: section.heading,
    }));
  }

  const headings = article.body?.content
    ?.filter((node) => node.nodeType === "heading-2")
    .map((node) => textFromRichTextNode(node).trim())
    .filter(Boolean);

  return headings?.map((title) => ({ id: slugifyHeading(title), title })) || [];
}
