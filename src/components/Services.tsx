import { Check, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { servicesData } from "@/data/services";
import { useI18n } from "@/contexts/I18nContext";
import { useLocale } from "@/lib/i18n-urls";

export function Services({
  standalone = false,
}: { standalone?: boolean } = {}) {
  const Heading = standalone ? "h1" : "h2";
  const visibleServices = standalone ? servicesData : servicesData.slice(0, 4);
  const additionalServices = standalone ? [] : servicesData.slice(4);
  const { t } = useI18n();
  const locale = useLocale();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className={`relative ${standalone ? "bg-background page-space" : "border-t border-border bg-surface section-space"}`}
    >
      <div className="site-container">
        <div className="max-w-3xl">
          <div className="eyebrow">
            <span>{t.services.eyebrow}</span>
          </div>

          <Heading
            id="services-heading"
            className={`mt-4 ${standalone ? "page-heading" : "section-heading"}`}
          >
            {t.services.title}
          </Heading>
          <p className="section-lead mt-4">{t.services.description}</p>
          <p className="mx-auto mt-3 text-xs font-mono text-muted-foreground">
            {t.services.differential}
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {visibleServices.map((s) => (
            <Link
              key={s.slug}
              to="/$locale/services/$slug"
              params={{ locale, slug: s.slug }}
              className="group flex flex-col gap-4 surface-panel p-6 sm:p-8 transition-colors hover:border-input"
            >
              <div className="flex items-center gap-4">
                <s.icon
                  className="h-6 w-6 text-muted-foreground transition-colors group-hover:text-action"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="card-heading group-hover:text-action transition-colors">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {s.text}
                </p>
              </div>
              <ul className="space-y-2">
                {s.features.slice(0, 4).map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1 text-muted-foreground">
                      <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex min-h-11 items-center justify-between gap-2 border-t border-border pt-3 text-sm font-medium text-foreground group-hover:text-action">
                <span>{t.services.viewDetails}</span>
                <ArrowRight
                  className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>

        {additionalServices.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span className="text-foreground">{t.services.moreSolutions}</span>
            {additionalServices.map((service) => (
              <Link
                key={service.slug}
                to="/$locale/services/$slug"
                params={{ locale, slug: service.slug }}
                className="inline-flex min-h-11 items-center underline decoration-input underline-offset-4 transition-colors hover:text-action"
              >
                {service.title}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
