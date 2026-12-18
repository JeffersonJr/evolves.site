import { blogPosts } from "@/data/blog";
import { blogCategoryDescriptions } from "@/data/blog-categories";
import { matchesBlogSearch, toFriendlySlug } from "@/lib/blog-url";
import { Link, useNavigate } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight, Search } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { useLocale } from "@/lib/i18n-urls";

export function BlogIndex({
  initialTerm = "",
  initialCategory = "",
}: {
  initialTerm?: string;
  initialCategory?: string;
}) {
  const navigate = useNavigate();
  const locale = useLocale();
  const [searchQuery, setSearchQuery] = useState(initialTerm);

  useEffect(() => setSearchQuery(initialTerm), [initialTerm]);

  const categories = Array.from(new Set(blogPosts.map((p) => p.category)));

  const filteredPosts = blogPosts.filter(
    (post) =>
      (!initialCategory || post.category === initialCategory) &&
      matchesBlogSearch(post, initialTerm),
  );

  const showFeatured =
    filteredPosts.length > 0 && !initialTerm && !initialCategory;
  const featuredPost = showFeatured ? filteredPosts[0] : null;
  const remainingPosts = featuredPost ? filteredPosts.slice(1) : filteredPosts;

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = toFriendlySlug(searchQuery);
    if (!term) {
      void navigate({ to: "/$locale/blog", params: { locale } });
      return;
    }
    void navigate({
      to: "/$locale/blog/busca/$termo",
      params: { locale, termo: term },
    });
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 site-container page-space">
        <div className="mb-10">
          <h1 className="mb-4 page-heading">
            {initialTerm
              ? `Resultados para “${initialTerm}”`
              : initialCategory
                ? `Artigos sobre ${initialCategory}`
                : "Blog Evolves"}
          </h1>
          <p className="section-lead">
            {initialCategory
              ? blogCategoryDescriptions[initialCategory]
              : "Guias práticos sobre desenvolvimento web, design, IA e SEO para empresas."}
          </p>
        </div>

        {/* Search & Categories / Tags */}
        <div className="mb-12 flex flex-col gap-6 border-y border-border py-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link
              to="/$locale/blog"
              params={{ locale }}
              className={`inline-flex min-h-11 items-center text-sm font-medium transition-colors ${
                !initialCategory
                  ? "text-action underline decoration-2 underline-offset-8"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Todos
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat}
                to="/$locale/blog/categoria/$categoria"
                params={{ locale, categoria: toFriendlySlug(cat) }}
                className={`inline-flex min-h-11 items-center text-sm font-medium transition-colors ${
                  initialCategory === cat
                    ? "text-action underline decoration-2 underline-offset-8"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>

          <form
            onSubmit={submitSearch}
            className="flex w-full max-w-xl items-center gap-2"
          >
            <Search
              className="h-4 w-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              maxLength={80}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="field-control min-w-0"
              aria-label="Buscar artigos"
              placeholder="Buscar artigos..."
            />
            <button
              type="submit"
              className="button-primary shrink-0 cursor-pointer"
            >
              Buscar
            </button>
          </form>
        </div>

        {/* Results counter */}
        {(initialCategory || initialTerm) && (
          <p className="text-sm text-muted-foreground mb-8">
            {filteredPosts.length}{" "}
            {filteredPosts.length === 1
              ? "artigo encontrado"
              : "artigos encontrados"}
            {initialCategory && (
              <>
                {" "}
                em{" "}
                <span className="font-semibold text-foreground">
                  {initialCategory}
                </span>
              </>
            )}
            {initialTerm && (
              <>
                {" "}
                para "
                <span className="font-semibold text-foreground">
                  {initialTerm}
                </span>
                "
              </>
            )}
          </p>
        )}

        {/* Featured Post */}
        {featuredPost && (
          <div className="mb-16">
            <Link
              to="/$locale/blog/$slug"
              params={{ locale, slug: featuredPost.slug }}
              className="group flex flex-col gap-8 surface-panel p-6 transition-colors hover:bg-surface dark:bg-surface dark:hover:bg-secondary/70 md:flex-row sm:p-10"
            >
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex items-center flex-wrap gap-3 mb-4">
                  <span className="eyebrow">
                    Destaque · {featuredPost.category}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {featuredPost.readTime} leitura
                  </span>
                </div>
                <h2 className="section-heading mb-4 group-hover:text-action transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="section-lead mb-6 line-clamp-3">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center text-sm font-medium text-action mt-auto">
                  Ler artigo completo
                  <ArrowRight className="ml-2 h-4 w-4 " />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <img
                  width={800}
                  height={450}
                  fetchPriority="high"
                  decoding="async"
                  src={featuredPost.imageThumbnail}
                  alt={featuredPost.imageAlt}
                  title={featuredPost.title}
                  className="w-full aspect-video object-cover rounded-lg"
                />
              </div>
            </Link>
          </div>
        )}

        {/* Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">
              Nenhum artigo encontrado.
            </p>
            <Link
              className="mt-4 inline-block text-action font-medium hover:underline"
              to="/$locale/blog"
              params={{ locale }}
            >
              Limpar filtros
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {remainingPosts.map((post) => (
              <Link
                key={post.slug}
                to="/$locale/blog/$slug"
                params={{ locale, slug: post.slug }}
                className="group flex flex-col justify-between overflow-hidden surface-panel transition-colors hover:bg-surface dark:bg-surface dark:hover:bg-secondary/70"
              >
                <div className="aspect-video w-full shrink-0 overflow-hidden">
                  <img
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    src={post.imageThumbnail}
                    alt={post.imageAlt}
                    title={post.title}
                    className="w-full h-full object-cover "
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center flex-wrap gap-2 mb-4">
                    <span className="eyebrow">{post.category}</span>
                    <span className="text-xs text-muted-foreground">
                      {post.readTime} leitura
                    </span>
                  </div>
                  <h2 className="card-heading mb-3 group-hover:text-action transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3 mb-6">
                    {post.excerpt}
                  </p>
                </div>
                <div className="px-6 pb-6 mt-auto">
                  <div className="flex items-center justify-between text-sm font-medium pt-4 border-t border-border/50">
                    <span className="text-action">Ler artigo</span>
                    <ArrowRight className="h-4 w-4 text-action " />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
