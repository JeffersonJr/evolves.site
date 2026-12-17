import { seoHead, siteUrl } from "@/lib/seo";
import { BlogIndex } from "@/components/BlogIndex";
import { createFileRoute } from "@tanstack/react-router";
import { localizedPath, type Locale } from "@/lib/i18n-urls";

export const Route = createFileRoute("/$locale/blog/")({
  head: ({ params }) => {
    const locale = params.locale as Locale;
    const home = new URL(localizedPath("pt", "home"), siteUrl).href;
    const blog = new URL(localizedPath("pt", "blog"), siteUrl).href;
    return seoHead({
      title: "Blog: Desenvolvimento Web, SEO, IA e Design | Evolves",
      description:
        "Guias práticos de criação de sites, SEO técnico, sistemas, inteligência artificial, branding, acessibilidade e design para empresas.",
      path: `/${locale}/blog`,
      locale,
      editorial: true,
      structuredData: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Blog Evolves",
          description:
            "Artigos de tecnologia, SEO, design, inteligência artificial e negócios digitais.",
          url: blog,
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Início",
              item: home,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Blog",
              item: blog,
            },
          ],
        },
      ],
    });
  },
  component: BlogIndexRoute,
});

function BlogIndexRoute() {
  return <BlogIndex />;
}
