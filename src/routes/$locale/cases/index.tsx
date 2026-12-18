import { breadcrumbSchema, pageHead, siteUrl } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { localizedPath, type Locale } from "@/lib/i18n-urls";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Cases } from "@/components/Cases";

export const Route = createFileRoute("/$locale/cases/")({
  head: ({ params }) => {
    const locale = params.locale as Locale;
    return pageHead(locale, "cases", [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Cases de Sucesso da Evolves",
        description:
          "Projetos de sites, sistemas e branding com desafios, soluções e resultados.",
        url: new URL(localizedPath("pt", "cases"), siteUrl).href,
      },
      breadcrumbSchema([
        { name: "Início", path: localizedPath("pt", "home") },
        { name: "Cases de Sucesso", path: localizedPath("pt", "cases") },
      ]),
    ]);
  },
  component: CasesIndexPage,
});

function CasesIndexPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main lang="pt-BR" className="flex-1">
        <Cases standalone />
      </main>
      <Footer />
    </div>
  );
}
