import { RelatedLinks } from "@/components/RelatedLinks";
import { contentConnections } from "@/data/related-content";
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
  seoHead,
  siteUrl,
} from "@/lib/seo";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { localizedPath, localizeHref, type Locale } from "@/lib/i18n-urls";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { servicesData } from "@/data/services";
import { casesData } from "@/data/cases";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/$locale/services/$slug")({
  loader: ({ params }) => {
    const service = servicesData.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    // React icon components cannot be serialized in the server loader payload.
    const { icon: _icon, ...serviceContent } = service;
    return { service: serviceContent };
  },
  head: ({ loaderData, params }) => {
    const item = loaderData?.service;
    const locale = params.locale as Locale;
    if (!item)
      return { meta: [{ name: "robots", content: "noindex, follow" }] };
    const path = localizedPath("pt", "services", [item.slug]);
    const serviceUrl = new URL(path, siteUrl).href;
    return seoHead({
      title: item.seoTitle,
      description: item.seoDescription,
      path: `/${locale}/services/${item.slug}`,
      locale,
      editorial: true,
      structuredData: [
        serviceSchema({
          name: item.title,
          description: item.seoDescription,
          url: serviceUrl,
        }),
        breadcrumbSchema([
          { name: "Início", path: localizedPath("pt", "home") },
          { name: "Serviços", path: localizedPath("pt", "services") },
          { name: item.title, path },
        ]),
        ...(item.faq && item.faq.length > 0 ? [faqSchema(item.faq)] : []),
      ],
    });
  },
  component: ServicePage,
});

function ServicePage() {
  const { locale } = Route.useParams();
  const { service } = Route.useLoaderData();

  const Icon = servicesData.find((item) => item.slug === service.slug)!.icon;
  const relatedContent = contentConnections.find(
    (entry) => entry.service.href === `/services/${service.slug}`,
  );
  const relatedLinks = [
    ...(relatedContent?.articles ?? []).map((article) => ({
      ...article,
      href: localizeHref(locale as Locale, article.href),
    })),
    ...casesData
      .filter((project) => relatedContent?.cases.includes(project.slug))
      .map((project) => ({
        href: localizeHref(locale as Locale, `/cases/${project.slug}`),
        label: `${project.title}: ${project.text}`,
      })),
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 site-container page-space">
        <Link
          to="/$locale/services"
          params={{ locale }}
          className="breadcrumb-link mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Todos os Serviços</span>
        </Link>

        <article lang="pt-BR">
          {/* Header */}
          <div className="mb-12 grid gap-8 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16 items-start">
            <div className="min-w-0">
              <div className="mb-4 inline-flex items-center text-muted-foreground">
                <Icon className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <h1 className="page-heading">{service.title}</h1>
              <p className="section-lead mt-6">{service.description}</p>
            </div>

            <div className="min-w-0 border-y border-border py-6">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground font-mono uppercase">
                <CheckCircle2 className="h-4 w-4 text-brand-green-ink" />
                <span>Principais Entregáveis</span>
              </h3>
              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-foreground"
                  >
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="h-px w-full bg-border/60 mb-16" />

          {service.slug === "branding-design" && (
            <section className="mb-20" aria-labelledby="branding-cases-title">
              <div className="max-w-3xl mb-8">
                <p className="eyebrow">Trabalho de marca</p>
                <h2 id="branding-cases-title" className="section-heading mt-3">
                  Identidades pensadas para cada negócio
                </h2>
                <p className="section-lead mt-4">
                  Cada projeto parte da realidade da marca e transforma estratégia em uma identidade visual acompanhada de orientações para seu uso.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  { name: "Espaço Kura", kind: "Bem-estar e terapias", theme: "kura", image: "/images/cases/kura-terapias-naturais.webp", imageAlt: "Prévia do site Espaço Kura", website: "https://www.kuraterapiasnaturais.com.br/", manual: "https://manual.evolves.site/brand/espa%C3%A7o-kura" },
                  { name: "Jhali", kind: "Branding e identidade visual", theme: "jhali", image: null, imageAlt: "", website: null, manual: "https://manual.evolves.site/brand/jhali" },
                  { name: "Team Elfo", kind: "Branding e identidade visual", theme: "elfo", image: null, imageAlt: "", website: null, manual: "https://manual.evolves.site/brand/team-elfo" },
                ].map((project, index) => (
                  <article key={project.name} className="branding-case-card surface-panel group flex min-h-[410px] flex-col overflow-hidden transition-all duration-300">
                    <div className={`branding-case-art branding-case-art--${project.theme}`}>
                      {project.image ? (
                        <img src={project.image} alt={project.imageAlt} loading="lazy" />
                      ) : (
                        <div className="branding-case-composition" aria-hidden="true">
                          <span className="branding-case-orbit" />
                          <span className="branding-case-stripe" />
                          <span className="branding-case-shape" />
                        </div>
                      )}
                      <span className="branding-case-index">0{index + 1} / 03</span>
                      <span className="branding-case-tag">MANUAL DE IDENTIDADE VISUAL</span>
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <p className="eyebrow">{project.kind}</p>
                      <h3 className="card-heading mt-2 text-2xl">{project.name}</h3>
                      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-border pt-3">
                        <a href={project.manual} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-action hover:underline underline-offset-4">
                          Ler manual de identidade visual<ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                        {project.website && (
                          <a href={project.website} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-action hover:underline underline-offset-4">
                            Visitar site<ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Por que Escolher */}
          <div className="mb-16">
            <h2 className="section-heading mb-8">Diferenciais de Engenharia</h2>
            <div className="grid sm:grid-cols-3 gap-8 border-t border-border">
              {service.whyChooseUs.map((reason, idx) => (
                <div key={idx} className="border-b border-border py-6">
                  <span className="font-mono text-2xl font-medium text-muted-foreground mb-3 block">
                    0{idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {reason}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Processo */}
          {service.phases && service.phases.length > 0 && (
            <div className="mb-20">
              <h2 className="section-heading mb-8">Fases de Execução</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {service.phases.map((phase, pIdx) => (
                  <div
                    key={pIdx}
                    className="border-t border-border py-6 flex flex-col justify-between"
                  >
                    <div>
                      <span className="eyebrow">Fase 0{pIdx + 1}</span>
                      <h3 className="card-heading mt-2">{phase.name}</h3>
                      {phase.description && (
                        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                          {phase.description}
                        </p>
                      )}
                      {phase.steps && phase.steps.length > 0 && (
                        <ul className="mt-3 space-y-2 border-t border-border/60 pt-3">
                          {phase.steps.map((st) => (
                            <li
                              key={st.id}
                              className="text-sm text-muted-foreground leading-relaxed"
                            >
                              <span className="font-medium text-foreground block">
                                {st.title}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {st.detail}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {service.faq?.length > 0 && (
            <section className="mb-16" aria-labelledby="service-faq">
              <h2 id="service-faq" className="section-heading mb-6">
                Perguntas frequentes
              </h2>
              <div className="space-y-3">
                {service.faq.map((item) => (
                  <details
                    key={item.question}
                    className="border-b border-border py-2"
                  >
                    <summary className="min-h-11 cursor-pointer py-3 font-medium">
                      {item.question}
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* CTA Box */}
          <div className="relative mt-16 surface-panel p-6 sm:p-10">
            <h3 className="section-heading mb-4">
              Pronto para implementar essa solução?
            </h3>
            <p className="section-lead mb-6">
              Vamos conversar sobre o seu projeto e estruturar uma proposta com
              prazos ágeis e preço fixo.
            </p>
            <Link
              to="/$locale/contact"
              params={{ locale }}
              className="button-primary"
            >
              <span>Solicitar Orçamento Técnico</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <RelatedLinks
            title="Conheça os serviços relacionados"
            links={relatedLinks}
          />
        </article>
      </main>
      <Footer />
    </div>
  );
}
