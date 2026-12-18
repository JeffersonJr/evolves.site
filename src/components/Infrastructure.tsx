import { Globe, Pen, Cpu, LifeBuoy, Server, Zap, Shield } from "lucide-react";
import { useI18n } from "@/contexts/I18nContext";

export function Infrastructure() {
  const { t } = useI18n();

  return (
    <section
      id="infrastructure"
      aria-labelledby="infrastructure-heading"
      className="border-t border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="eyebrow">{t.infrastructure.eyebrow}</p>
          <h2 id="infrastructure-heading" className="section-heading mt-4">
            {t.infrastructure.titlePart1}
            <span className="block font-light text-muted-foreground">
              {t.infrastructure.titlePart2}
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t.infrastructure.description}
          </p>
        </div>

        {/* ── Bento Grid ── */}
        <div className="mt-10 grid grid-cols-1 border-t border-border sm:grid-cols-2 lg:grid-cols-12">
          {/* Box 1 — Large (span 7): Global Infrastructure */}
          <div className="border-b border-border p-6 sm:p-8 lg:col-span-7">
            <div className="flex h-10 w-10 items-center justify-center text-muted-foreground">
              <Globe
                className="h-5 w-5 text-brand-blue-ink"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <h3 className="mt-4 text-base font-medium tracking-tight text-foreground sm:text-lg">
              {t.infrastructure.p1Title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t.infrastructure.p1Desc}
            </p>

            {/* Mini server map visual */}
            <div className="mt-6 flex flex-wrap gap-3 text-xs">
              {[
                { loc: "Frankfurt · EU" },
                { loc: "São Paulo · BR" },
                { loc: "Auckland · NZ" },
                { loc: "London · GB" },
              ].map((n) => (
                <span
                  key={n.loc}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2 py-1 text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-brand-blue"
                  />
                  {n.loc}
                </span>
              ))}
            </div>

            <div className="mt-6 border-t border-border pt-4">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                {t.infrastructure.p1Metric}
              </span>
            </div>
          </div>

          {/* Box 2 — Medium (span 5): Design Editorial */}
          <div className="border-b border-border p-6 sm:p-8 lg:col-span-5">
            <div className="flex h-10 w-10 items-center justify-center text-muted-foreground">
              <Pen
                className="h-5 w-5 text-brand-blue-ink"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <h3 className="mt-4 text-base font-medium tracking-tight text-foreground">
              {t.infrastructure.p2Title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t.infrastructure.p2Desc}
            </p>
            <div className="mt-6 border-t border-border pt-4">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                {t.infrastructure.p2Metric}
              </span>
            </div>
          </div>

          {/* Box 3 — Medium (span 5): AI & Engineering */}
          <div className="border-b border-border p-6 sm:p-8 lg:col-span-5">
            <div className="flex h-10 w-10 items-center justify-center text-muted-foreground">
              <Cpu
                className="h-5 w-5 text-brand-blue-ink"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <h3 className="mt-4 text-base font-medium tracking-tight text-foreground">
              {t.infrastructure.p3Title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t.infrastructure.p3Desc}
            </p>
            <div className="mt-6 border-t border-border pt-4">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                {t.infrastructure.p3Metric}
              </span>
            </div>
          </div>

          {/* Box 4 — Small (span 7): Support SLA */}
          <div className="border-b border-border p-6 sm:p-8 lg:col-span-7">
            <div className="flex h-10 w-10 items-center justify-center text-muted-foreground">
              <LifeBuoy
                className="h-5 w-5 text-brand-blue-ink"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <h3 className="mt-4 text-base font-medium tracking-tight text-foreground">
              {t.infrastructure.p4Title ?? "Suporte & SLA Ativo"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t.infrastructure.p4Desc ??
                "Monitoramento 24/7, backups automáticos e SLA de resposta garantido. Atendimento via canal dedicado com tempo de resposta inferior a 4 horas."}
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
              {[
                "99.99% Uptime SLA",
                "24/7 Monitoring",
                "< 4h Response",
                "Auto Backups",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-surface px-2 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Stack banner ── */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-border pt-10 text-xs font-mono uppercase tracking-wider text-muted-foreground">
          <div className="flex items-center gap-2">
            <Server className="h-3.5 w-3.5 text-brand-blue-ink" />
            <span>{t.infrastructure.specsCloud}</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="h-3.5 w-3.5 text-brand-blue-ink" />
            <span>{t.infrastructure.specsCache}</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="h-3.5 w-3.5 text-muted-foreground" />
            <span>{t.infrastructure.specsSecurity}</span>
          </div>
          <span>{t.infrastructure.specsBackups}</span>
        </div>
      </div>
    </section>
  );
}
