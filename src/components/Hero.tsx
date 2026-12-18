import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/contexts/I18nContext";
import { Link } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n-urls";
import { useEffect, useState } from "react";

const infrastructureCities = [
  "São Paulo",
  "Nova York",
  "Lisboa",
  "Frankfurt",
  "Londres",
  "Paris",
  "Amsterdã",
  "Madri",
  "Milão",
  "Zurique",
  "Dublin",
  "Copenhague",
  "Estocolmo",
];

export function Hero() {
  const { t } = useI18n();
  const locale = useLocale();
  const [cityIndex, setCityIndex] = useState(0);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return;

    const timer = window.setInterval(() => {
      setCityIndex((current) => (current + 1) % infrastructureCities.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  const metrics = [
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
  ];

  return (
    <section
      id="top"
      aria-labelledby="home-heading"
      className="brand-hero relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-40"
    >
      <div className="hero-art" aria-hidden="true"><span /><span /></div>
      <div className="site-container relative z-10">
        <p className="mb-8 flex items-start gap-2 text-xs font-medium leading-relaxed text-muted-foreground sm:text-sm lg:mb-10">
          <span
            aria-hidden="true"
            className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-green-ink"
          />
          <span aria-live="off">
            Infraestrutura Ativa · Servidores {infrastructureCities[cityIndex]} · 99.99% Uptime
          </span>
        </p>

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">
          {/* The headline and primary action lead; technical proof supports them. */}
          <div className="min-w-0">
            <h1 id="home-heading" className="max-w-[19ch] page-heading">
              {t.hero.headlinePart1}{" "}
              <span className="mt-1 block text-brand-blue-ink">
                {t.hero.headlinePart2}
              </span>
            </h1>
            <p className="mt-6 max-w-[54ch] text-base leading-[1.7] text-muted-foreground sm:mt-8 sm:text-lg">
              {t.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href="https://wa.me/5513981326869?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20com%20um%20engenheiro%20sobre%20um%20novo%20projeto%20com%20a%20Evolves."
                target="_blank"
                rel="noreferrer"
                className="button-primary group min-h-12 w-full min-[440px]:w-auto"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <Link
                to="/$locale"
                params={{ locale }}
                hash="cases"
                className="action-link group min-h-12 w-full justify-center min-[440px]:w-auto min-[440px]:justify-start"
              >
                <span>{t.hero.ctaSecondary}</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <p className="mt-6 max-w-[60ch] text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {t.hero.microCopy}
            </p>
          </div>

          {/* A single editorial specification block instead of four separate cards. */}
          <dl className="grid grid-cols-2 gap-x-6 border-y border-border sm:gap-x-8 lg:grid-cols-1 lg:gap-x-0">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="min-w-0 border-b border-border py-5 last:border-b-0 [&:nth-last-child(2)]:border-b-0 sm:py-6 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-x-4 lg:py-5 lg:[&:nth-last-child(2)]:border-b"
              >
                <dt className="font-mono text-[11px] font-medium uppercase leading-relaxed tracking-wider text-muted-foreground lg:col-start-1 lg:row-start-1">
                  {metric.label}
                </dt>
                <dd className="mt-2 text-2xl font-medium leading-none tracking-[-0.045em] text-foreground tabular-nums sm:text-3xl lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:text-right">
                  {metric.value}
                </dd>
                <dd className="mt-2 max-w-[28ch] text-xs leading-relaxed text-muted-foreground sm:text-sm lg:col-start-1 lg:row-start-2 lg:mt-1">
                  {metric.desc}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
