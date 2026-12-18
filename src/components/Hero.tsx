import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/contexts/I18nContext";
import { Link } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n-urls";

export function Hero() {
  const { t } = useI18n();
  const locale = useLocale();

  return (
    <section
      id="top"
      aria-labelledby="home-heading"
      className="relative bg-background pb-16 pt-28 sm:pb-24 sm:pt-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-4xl">
          <p className="eyebrow mb-6">{t.hero.badge}</p>

          {/* ── Headline ── */}
          <h1
            id="home-heading"
            className="max-w-3xl text-balance text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.08] tracking-[-0.035em] text-foreground"
          >
            {t.hero.headlinePart1}{" "}
            <span className="block font-normal text-brand-blue-ink">
              {t.hero.headlinePart2}
            </span>
          </h1>
          {/* ── Sub-headline ── */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.hero.subheadline}
          </p>

          {/* ── CTA Group ── */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            {/* Primary CTA */}
            <a
              href="https://wa.me/5513981326869?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20com%20um%20engenheiro%20sobre%20um%20novo%20projeto%20com%20a%20Evolves."
              target="_blank"
              rel="noreferrer"
              className="button-primary"
            >
              <span className="relative">{t.hero.ctaPrimary}</span>
              <ArrowRight className="relative h-4 w-4" aria-hidden="true" />
            </a>

            {/* Secondary CTA */}
            <Link
              to="/$locale"
              params={{ locale }}
              hash="cases"
              className="button-secondary"
            >
              <span>{t.hero.ctaSecondary}</span>
              <ArrowUpRight
                className="h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* ── Micro-copy ── */}
          <p className="mt-4 text-sm text-muted-foreground">
            {t.hero.microCopy}
          </p>
        </div>
        {/* Shared metrics strip */}
        <div className="mt-12 grid grid-cols-2 gap-y-6 border-t border-border pt-6 sm:mt-16 sm:grid-cols-4 text-left">
          {[
            {
              label: t.hero.metric1Label,
              value: t.hero.metric1Value,
              desc: t.hero.metric1Desc,
            },
            {
              label: t.hero.metric2Label,
              value: t.hero.metric2Value,
              desc: t.hero.metric2Desc,
            },
            {
              label: t.hero.metric3Label,
              value: t.hero.metric3Value,
              desc: t.hero.metric3Desc,
            },
            {
              label: t.hero.metric4Label,
              value: t.hero.metric4Value,
              desc: t.hero.metric4Desc,
            },
          ].map((m) => (
            <div
              key={m.label}
              className="border-l border-border px-4 first:border-l-0 first:pl-0 max-sm:[&:nth-child(3)]:border-l-0 max-sm:[&:nth-child(3)]:pl-0 sm:px-6"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {m.label}
                </span>
              </div>
              <p className="mt-2 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                {m.value}
              </p>
              <p className="mt-1 text-sm leading-snug text-muted-foreground">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
