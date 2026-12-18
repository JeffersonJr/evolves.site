import { Link } from "@tanstack/react-router";
import { casesData } from "@/data/cases";
import { ArrowUpRight, ArrowRight, Globe2, Lock, Zap } from "lucide-react";
import { useI18n } from "@/contexts/I18nContext";
import { useLocale } from "@/lib/i18n-urls";

export function Cases({ standalone = false }: { standalone?: boolean } = {}) {
  const Heading = standalone ? "h1" : "h2";
  const featuredCase = casesData[0]; // Hidrolinfa Portugal
  const otherCases = casesData.slice(1);
  const { t } = useI18n();
  const locale = useLocale();

  return (
    <section
      id="cases"
      aria-labelledby="cases-heading"
      className="relative border-t border-border bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="eyebrow">
            <span>{t.cases.eyebrow}</span>
          </div>
          <Heading id="cases-heading" className="section-heading mt-4">
            {t.cases.title}
          </Heading>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            {t.cases.description}
          </p>
        </div>

        {/* Featured Editorial Case: Hidrolinfa Portugal */}
        {featuredCase && (
          <div className="mt-10 border-y border-border py-8 sm:py-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Column: Story & Engineering Breakdown */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                      <span>🇵🇹</span> Portugal · Estética & Saúde
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {t.cases.featuredBadge || "Estudo de Caso de Engenharia"}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-medium tracking-tight sm:text-3xl text-foreground">
                    {featuredCase.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {featuredCase.text}
                  </p>

                  {/* Challenge, Solution & Result */}
                  <div className="mt-6 space-y-4 border-y border-border py-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-foreground">
                          {t.cases.challengeTitle || "O Desafio"}
                        </h4>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed pl-4 border-l border-border">
                        {featuredCase.challenge ||
                          "Redesenho e otimização para o mercado de estética de alto padrão na Europa."}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-foreground">
                          {t.cases.solutionTitle || "A Solução de Engenharia"}
                        </h4>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed pl-4 border-l border-border">
                        {featuredCase.solution ||
                          "Stack moderna com tempo de resposta de 80ms no continente europeu e fluxo de agendamento ágil."}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-foreground">
                          Resultado Obtido
                        </h4>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed pl-4 border-l border-border">
                        Elevação instantânea de autoridade da marca e aumento de
                        40% em captação orgânica de clientes qualificados.
                      </p>
                    </div>
                  </div>

                  {/* Telemetry Stats Row */}
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {featuredCase.stats.map((st) => (
                      <div
                        key={st.label}
                        className="border-l border-border pl-3"
                      >
                        <p className="text-xl sm:text-2xl font-medium tracking-tight text-foreground">
                          {st.value}
                          {st.suffix}
                        </p>
                        <p className="mt-0.5 text-xs font-mono text-muted-foreground uppercase tracking-wider">
                          {st.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  {featuredCase.liveUrl && (
                    <a
                      href={featuredCase.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-link"
                    >
                      <span>{t.cases.viewLive} (hidrolinfadetox.com)</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}

                  <Link
                    to="/$locale/cases/$slug"
                    params={{ locale, slug: featuredCase.slug }}
                    className="button-primary"
                  >
                    <span>{t.cases.readFullCase}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>

              {/* Right Column: Apple Safari / MacBook Clean Frame Mockup */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="w-full overflow-hidden rounded-xl border border-border bg-surface">
                  {/* Safari Chrome Titlebar */}
                  <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2">
                    {/* Address Pill */}
                    <div className="flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1 text-xs font-mono text-muted-foreground">
                      <Lock className="h-3 w-3 text-brand-green-ink" />
                      <span>hidrolinfadetox.com</span>
                    </div>

                    {/* Telemetry pill */}
                    <div className="hidden sm:flex items-center gap-1 text-xs font-mono font-medium text-muted-foreground">
                      <Zap className="h-3 w-3 text-muted-foreground" />
                      <span>80ms TTFB</span>
                    </div>
                  </div>

                  {/* Browser content */}
                  <div className="relative overflow-hidden bg-black/5 p-2 sm:p-3 dark:bg-black/60">
                    <img
                      src={featuredCase.img}
                      srcSet={
                        featuredCase.imgSm
                          ? `${featuredCase.imgSm} 640w, ${featuredCase.img} 1200w`
                          : undefined
                      }
                      sizes="(max-width: 768px) 100vw, 1200px"
                      alt={featuredCase.imageAlt}
                      title={featuredCase.title}
                      width={1200}
                      height={677}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-contain rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Projects Grid */}
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {otherCases.map((c) => {
            const highlightStat = c.stats?.[0];
            return (
              <Link
                key={c.slug}
                to="/$locale/cases/$slug"
                params={{ locale, slug: c.slug }}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-input"
              >
                <div>
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-secondary/40 p-4 border-b border-border dark:bg-black/40">
                    <img
                      src={c.img}
                      srcSet={
                        c.imgSm ? `${c.imgSm} 640w, ${c.img} 1200w` : undefined
                      }
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      alt={c.imageAlt}
                      title={c.title}
                      width={640}
                      height={361}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                    {c.country && (
                      <span className="absolute top-3 right-3 rounded-md border border-border bg-card px-2 py-1 text-xs font-medium text-foreground">
                        {c.country}
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <p className="eyebrow">{c.category}</p>
                    <h3 className="mt-2 text-base font-medium tracking-tight text-foreground transition-colors group-hover:text-action">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {c.text}
                    </p>

                    {highlightStat && (
                      <div className="mt-4 flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-mono">
                        <Zap className="h-3 w-3 text-brand-green-ink shrink-0" />
                        <span className="font-medium text-foreground">
                          {highlightStat.value}
                          {highlightStat.suffix}
                        </span>
                        <span className="text-xs text-muted-foreground truncate">
                          · {highlightStat.label}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-border p-6 pt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-3">
                    {c.tags.slice(0, 2).map((t) => (
                      <span key={t} className="text-xs text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-mono text-action flex items-center gap-0.5 group-hover:underline">
                    Ver Estudo <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <Link
          to="/$locale/contact"
          params={{ locale }}
          className="group mt-8 flex flex-col gap-6 border-y border-border py-8 md:flex-row md:items-center md:justify-between"
        >
          <div className="max-w-xl">
            <h3 className="text-xl font-semibold tracking-tight">
              O próximo case de sucesso pode ser o seu
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Transforme a presença digital da sua empresa com velocidade
              instantânea, design de padrão global e captação qualificada sob
              medida.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              100/100 · Core Web Vitals &amp; SLA 99.9%
            </p>
          </div>
          <span className="action-link shrink-0">
            Iniciar Projeto{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>

        {/* CTA to /cases page */}
        {!standalone && (
          <div className="mt-12 text-center">
            <Link
              to="/$locale/cases"
              params={{ locale }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-8 py-3 text-xs font-medium text-foreground transition-all hover:bg-secondary hover:border-input"
            >
              <span>{t.cases.viewAllCasesCta}</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-action"
                aria-hidden="true"
              />
            </Link>
          </div>
        )}

        {/* Transcontinental Presence Banner */}
        <div className="mt-12 rounded-xl border border-border bg-card p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-action shrink-0">
                <Globe2 className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  {t.cases.transcontinentalTitle}
                </p>
                <p className="text-xs sm:text-sm font-medium text-foreground">
                  {t.cases.transcontinentalDesc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1">
                <span>🇵🇹</span> {t.footer.countryPT}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1">
                <span>🇬🇧</span> {t.footer.countryUK}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1">
                <span>🇧🇷</span> {t.footer.countryBR}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1">
                <span>🇳🇿</span> {t.footer.countryNZ}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
