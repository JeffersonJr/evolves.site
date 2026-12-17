export function toFriendlySlug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function fromFriendlySlug(value: string) {
  return value.replace(/-/g, " ").trim();
}

export function matchesBlogSearch(
  post: { title: string; excerpt: string; category: string; slug: string },
  term: string,
) {
  const query = toFriendlySlug(term);
  const content = toFriendlySlug(
    `${post.title} ${post.excerpt} ${post.category} ${post.slug}`,
  );
  return !query || query.split("-").every((word) => content.includes(word));
}
