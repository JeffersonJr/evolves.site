import {
  breadcrumbSchema,
  organizationSchema,
  pageHead,
  siteUrl,
} from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { localizedPath, type Locale } from "@/lib/i18n-urls";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { About } from "@/components/About";

export const Route = createFileRoute("/$locale/about")({
  head: ({ params }) => {
    const locale = params.locale as Locale;
    return pageHead(locale, "about", [
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "Sobre a Evolves® · Estúdio de Engenharia Digital",
        url: new URL(localizedPath("pt", "about"), siteUrl).href,
        about: { "@id": organizationSchema["@id"] },
      },
      breadcrumbSchema([
        { name: "Início", path: localizedPath("pt", "home") },
        { name: "Sobre", path: localizedPath("pt", "about") },
      ]),
    ]);
  },
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main lang="pt-BR" className="flex-1">
        {/* Hero Section Sobre */}
        <div className="relative bg-background page-space">
          <div className="site-container">
            <div className="eyebrow mb-8">
              <span>Sobre a Evolves</span>
            </div>
            <h1 className="page-heading max-w-[24ch]">
              Não criamos apenas sites.
              <span className="mt-1 block text-brand-blue-ink">
                Construímos negócios digitais.
              </span>
            </h1>
            <p className="section-lead mt-6">
              Unimos engenharia de software de ponta, acabamento editorial
              refinado e infraestrutura Cloud dedicada para posicionar empresas
              no padrão mais alto da web internacional.
            </p>
          </div>
        </div>

        <About />
      </main>
      <Footer />
    </div>
  );
}
