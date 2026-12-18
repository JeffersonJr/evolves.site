import { RelatedLinks } from "@/components/RelatedLinks";
import { caseArticles, contentConnections } from "@/data/related-content";
import { breadcrumbSchema, seoHead, siteUrl } from "@/lib/seo";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  htmlLang,
  localizeHref,
  localizedPath,
  type Locale,
} from "@/lib/i18n-urls";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { casesData, type CaseStudy } from "@/data/cases";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Target,
  Lightbulb,
  Globe,
  Lock,
  Zap,
  Layers,
  Sparkles,
  Shield,
  Cpu,
  Calendar,
  MapPin,
  ExternalLink,
} from "lucide-react";

export const Route = createFileRoute("/$locale/cases/$slug")({
  loader: ({ params }) => {
    const project = casesData.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData, params }) => {
    const item = loaderData?.project;
    const locale = params.locale as Locale;
    if (!item)
      return { meta: [{ name: "robots", content: "noindex, follow" }] };
    const path = localizedPath("pt", "cases", [item.slug]);
    return seoHead({
      title: `${item.title} · Estudo de Caso de Engenharia | Evolves`,
      description: item.text,
      path: `/${locale}/cases/${item.slug}`,
      locale,
      image: item.img,
      imageAlt: item.imageAlt,
      editorial: true,
      structuredData: [
        {
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          headline: item.title,
          description: item.text,
          image: new URL(item.img, siteUrl).href,
          creator: { "@id": `${siteUrl}/#organization` },
          url: new URL(path, siteUrl).href,
          keywords: item.tags,
          inLanguage: htmlLang("pt"),
        },
        breadcrumbSchema([
          { name: "Início", path: localizedPath("pt", "home") },
          { name: "Cases", path: localizedPath("pt", "cases") },
          { name: item.title, path },
        ]),
      ],
    });
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { locale } = Route.useParams();
  const { project } = Route.useLoaderData();

  const currentIndex = casesData.findIndex((c) => c.slug === project.slug);
  const prevProject =
    casesData[(currentIndex - 1 + casesData.length) % casesData.length];
  const nextProject = casesData[(currentIndex + 1) % casesData.length];

  const cleanHostname = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : null;

  return (
    <div className="min-h-screen bg-background flex flex-col selection:bg-primary/20 selection:text-foreground">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-5xl px-6 py-28 sm:py-36">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between gap-4 mb-10">
          <Link
            to="/$locale/cases"
            params={{ locale }}
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Todos os Casos de Estudo</span>
          </Link>

          <span className="text-xs font-mono text-muted-foreground">
            Case {currentIndex + 1} de {casesData.length}
          </span>
        </div>

        <article lang="pt-BR">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-wider mb-4">
              <span>{project.category}</span>
            </div>

            <h1 className="text-balance text-3xl font-medium tracking-tight sm:text-5xl lg:text-6xl text-foreground">
              {project.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {project.text}
            </p>

            {project.liveUrl && cleanHostname && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-primary"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>Acessar Projeto ao Vivo ({cleanHostname})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* Project Metadata Ribbon */}
          <div className="mb-12 rounded-xl border border-border bg-card p-4 sm:p-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6 text-left">
              {project.client && (
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Cliente
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-foreground">
                    {project.client}
                  </p>
                </div>
              )}
              {project.country && (
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Localização
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-foreground">
                    {project.country}
                  </p>
                </div>
              )}
              {project.year && (
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Período / Ano
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-foreground font-mono">
                    {project.year}
                  </p>
                </div>
              )}
              {project.scope && (
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Escopo de Atuação
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-foreground line-clamp-1">
                    {project.scope}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Apple Safari / MacBook Clean Frame Mockup */}
          <div className="relative mb-16 overflow-hidden rounded-xl border border-border bg-surface">
            {/* Safari Chrome Titlebar */}
            <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
              {/* Address Pill */}
              <div className="flex items-center gap-2 rounded-md border border-border bg-card px-4 py-1 text-xs font-mono text-muted-foreground max-w-sm w-full justify-center">
                <Lock className="h-3 w-3 text-brand-green-ink shrink-0" />
                <span className="truncate">
                  {cleanHostname || project.slug}
                </span>
              </div>

              {/* Telemetry pill */}
              <div className="flex items-center gap-1.5 text-xs font-mono text-brand-green-ink shrink-0">
                <Zap className="h-3 w-3" />
                <span className="hidden sm:inline">
                  100/100 Core Web Vitals
                </span>
                <span className="sm:hidden">100/100</span>
              </div>
            </div>

            {/* Browser Content */}
            <div className="relative overflow-hidden bg-black/5 p-3 sm:p-4 dark:bg-black/60">
              <img
                src={project.img}
                srcSet={
                  project.imgSm
                    ? `${project.imgSm} 640w, ${project.img} 1200w`
                    : undefined
                }
                sizes="(max-width: 768px) 100vw, 1200px"
                alt={project.imageAlt}
                title={project.title}
                width={1200}
                height={677}
                loading="eager"
                decoding="async"
                className="w-full h-auto object-contain rounded-lg "
              />
            </div>
          </div>

          {/* Deliverables Pill Matrix */}
          {project.deliverables && project.deliverables.length > 0 && (
            <div className="mb-12 rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 text-action font-mono text-xs uppercase tracking-wider mb-4">
                <Layers className="h-4 w-4" />
                <span>Entregas de Engenharia & Design</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {project.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs sm:text-sm text-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-brand-green-ink shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Narrative Content Sections */}
          <div className="space-y-10">
            {/* O Desafio */}
            <div className="rounded-xl border border-border bg-card p-8 sm:p-10">
              <div className="flex items-center gap-2 text-muted-foreground font-mono text-xs uppercase tracking-wider mb-3">
                <Target className="h-4 w-4" />
                <span>O Desafio de Negócio & Técnico</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-foreground mb-4">
                Qual era o obstáculo a superar?
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                {project.challenge}
              </p>
            </div>

            {/* A Solução de Engenharia */}
            <div className="rounded-xl border border-border bg-card p-8 sm:p-10">
              <div className="flex items-center gap-2 text-action font-mono text-xs uppercase tracking-wider mb-3">
                <Lightbulb className="h-4 w-4" />
                <span>A Solução Implementada</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-foreground mb-4">
                Como arquitetamos a solução técnica
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                {project.solution}
              </p>
            </div>

            {/* Engineered Features Grid */}
            {project.features && project.features.length > 0 && (
              <div className="rounded-xl border border-border bg-card p-8 sm:p-10">
                <div className="flex items-center gap-2 text-brand-blue-ink font-mono text-xs uppercase tracking-wider mb-3">
                  <Sparkles className="h-4 w-4" />
                  <span>Diferenciais Técnicos Desenvolvidos</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-foreground mb-6">
                  Inovações sob medida para o projeto
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <div
                      key={feat.title}
                      className="rounded-xl border border-border bg-surface p-4 transition-colors hover:border-input"
                    >
                      <h3 className="text-sm font-medium text-foreground tracking-tight">
                        {feat.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {feat.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Resultados & Impacto */}
            <div className="rounded-xl border border-border bg-card p-8 sm:p-10">
              <div className="flex items-center gap-2 text-brand-green-ink font-mono text-xs uppercase tracking-wider mb-3">
                <CheckCircle2 className="h-4 w-4" />
                <span>Resultados & Telemetria Comprovada</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-foreground mb-6">
                Impacto real e mensurável após o lançamento
              </h2>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {project.stats?.map((stat, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center justify-center rounded-xl border border-border bg-surface p-6 text-center"
                  >
                    <div className="text-3xl sm:text-4xl font-medium tracking-tight text-foreground mb-1 flex items-baseline">
                      {stat.value}
                      {stat.suffix && (
                        <span className="text-lg text-action ml-1">
                          {stat.suffix}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <ul className="space-y-3">
                {project.results.map((result, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-green shrink-0" />
                    <span className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {result}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div className="mt-12 flex flex-col items-center border-t border-border pt-8">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4">
              Tecnologias & Arquitetura Utilizadas
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Live URL Callout Box */}
          {project.liveUrl && cleanHostname && (
            <div className="mt-12 rounded-xl border border-primary/30 bg-primary/[0.03] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 dark:border-primary/40 dark:bg-primary/[0.05]">
              <div>
                <p className="text-xs font-mono text-action uppercase tracking-wider">
                  Ambiente de Produção Ativo
                </p>
                <h3 className="text-lg font-medium tracking-tight text-foreground mt-1">
                  Deseja testar a velocidade e usabilidade deste projeto?
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Acesse o domínio oficial ({cleanHostname}) e experimente a
                  velocidade em tempo real.
                </p>
              </div>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary"
              >
                <span>Acessar {cleanHostname}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          {/* Case Navigation: Prev / Next */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-border pt-8">
            <Link
              to="/$locale/cases/$slug"
              params={{ locale, slug: prevProject.slug }}
              className="group flex flex-col rounded-xl border border-border bg-card p-4 transition-all hover:border-input"
            >
              <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground mb-1 group-hover:text-action transition-colors">
                <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
                <span>Case Anterior</span>
              </div>
              <p className="text-sm font-medium text-foreground tracking-tight line-clamp-1">
                {prevProject.title}
              </p>
              <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                {prevProject.category}
              </p>
            </Link>

            <Link
              to="/$locale/cases/$slug"
              params={{ locale, slug: nextProject.slug }}
              className="group flex flex-col items-end text-right rounded-xl border border-border bg-card p-4 transition-all hover:border-input"
            >
              <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground mb-1 group-hover:text-action transition-colors">
                <span>Próximo Case</span>
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </div>
              <p className="text-sm font-medium text-foreground tracking-tight line-clamp-1">
                {nextProject.title}
              </p>
              <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                {nextProject.category}
              </p>
            </Link>
          </div>

          {/* Bottom CTA Box */}
          <div className="relative mt-16 overflow-hidden rounded-xl border border-border bg-card p-8 sm:p-12 text-center">
            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-3">
              Quer resultados com esse padrão de engenharia?
            </h3>
            <p className="text-muted-foreground text-sm max-w-lg mx-auto mb-8 leading-relaxed">
              Vamos conversar sobre o seu projeto e estruturar uma proposta
              técnica com prazos ágeis, arquitetura moderna e preço fixo.
            </p>
            <Link
              to="/$locale/contact"
              params={{ locale }}
              className="button-primary"
            >
              <span>Falar com um Engenheiro</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <RelatedLinks
            title="Artigos relacionados ao projeto"
            links={
              caseArticles[project.slug]
                ? [
                    {
                      ...caseArticles[project.slug],
                      href: localizeHref(
                        locale as Locale,
                        caseArticles[project.slug].href,
                      ),
                    },
                  ]
                : []
            }
          />
          <RelatedLinks
            title="Conheça os serviços relacionados"
            links={contentConnections
              .filter((entry) => entry.cases.includes(project.slug))
              .map((entry) => ({
                ...entry.service,
                href: localizeHref(locale as Locale, entry.service.href),
              }))}
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
