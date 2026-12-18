import { Link } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n-urls";
import { BrandLogo } from "./BrandLogo";
import { Linkedin, Mail, ArrowUpRight, MessageCircle } from "lucide-react";
import { useI18n } from "@/contexts/I18nContext";

export function Footer() {
  const { t } = useI18n();
  const locale = useLocale();

  return (
    <footer className="site-footer relative border-t border-border bg-surface text-foreground">
      {/* Pre-Footer Action Block */}
      <div className="site-container pt-20 pb-16">
        <div className="border-b border-border pb-10">
          <div className="max-w-2xl">
            <div className="eyebrow">
              <span>{t.footer.preTitle}</span>
            </div>
            <h2 className="section-heading mt-4">{t.footer.preHeadline}</h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {t.footer.preSub}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me/5513981326869?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20uma%20proposta%20t%C3%A9cnica%20para%20o%20site%20da%20minha%20empresa."
                target="_blank"
                rel="noreferrer"
                className="button-primary"
              >
                <span>{t.footer.btnWhatsapp}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href="mailto:contato@evolvestecnologia.com.br"
                className="action-link"
              >
                <Mail
                  className="h-4 w-4 text-[#d4e2dd]"
                  aria-hidden="true"
                />
                <span>{t.footer.btnEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="site-container pb-16 pt-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand info */}
          <div className="lg:col-span-2">
            <Link
              to="/$locale"
              params={{ locale }}
              className="inline-flex items-center gap-1 mb-4 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg"
              aria-label="Evolves - Ir para página inicial"
            >
              <BrandLogo variant="light" title="Evolves Tecnologia" width={128} height={32} loading="lazy" decoding="async" className="h-8 w-auto" />
              <span
                className="text-[10px] text-muted-foreground font-medium"
                aria-hidden="true"
              >
                ®
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pr-4 max-w-sm">
              {t.footer.brandDesc}
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-green"></span>
              </span>
              <span>{t.footer.systemStatus}</span>
            </div>

            <div className="mt-6 flex items-center gap-3" role="group" aria-label="Redes sociais">
              <a
                href="https://www.linkedin.com/company/71072104/"
                target="_blank"
                rel="noreferrer"
                className="social-link group flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors"
                aria-label="LinkedIn da Evolves"
              >
                <Linkedin className="h-5 w-5" strokeWidth={1.5} />
              </a>
              <a
                href="https://wa.me/5513981326869"
                target="_blank"
                rel="noreferrer"
                className="social-link group flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors"
                aria-label="WhatsApp da Evolves"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.17 1.6 5.99L0 24l6.25-1.64a11.92 11.92 0 0 0 5.82 1.49h.01c6.58 0 11.93-5.35 11.93-11.93a11.86 11.86 0 0 0-3.49-8.44ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.88 9.88 0 0 1-1.52-5.26c0-5.47 4.45-9.92 9.91-9.92a9.86 9.86 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.91-9.92 9.91Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.1 4.5.71.31 1.27.49 1.7.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav links */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-foreground mb-4">
              {t.footer.navTitle}
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/$locale"
                  params={{ locale }}
                  hash="services"
                  className="hover:text-foreground transition-colors"
                >
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link
                  to="/$locale/cases"
                  params={{ locale }}
                  className="hover:text-foreground transition-colors"
                >
                  {t.nav.cases}
                </Link>
              </li>
              <li>
                <Link
                  to="/$locale"
                  params={{ locale }}
                  hash="infrastructure"
                  className="hover:text-foreground transition-colors"
                >
                  {t.nav.infrastructure}
                </Link>
              </li>
              <li>
                <Link
                  to="/$locale"
                  params={{ locale }}
                  hash="pricing"
                  className="hover:text-foreground transition-colors"
                >
                  {t.nav.pricing}
                </Link>
              </li>
              <li>
                <Link
                  to="/$locale/blog"
                  params={{ locale }}
                  className="hover:text-foreground transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/$locale/about"
                  params={{ locale }}
                  className="hover:text-foreground transition-colors"
                >
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  to="/$locale/contact"
                  params={{ locale }}
                  className="hover:text-foreground transition-colors"
                >
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Compliance */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-foreground mb-4">
              {t.footer.complianceTitle}
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/$locale/privacy"
                  params={{ locale }}
                  className="hover:text-foreground transition-colors"
                >
                  Privacidade (RGPD/LGPD)
                </Link>
              </li>
              <li>
                <Link
                  to="/$locale/cookies"
                  params={{ locale }}
                  className="hover:text-foreground transition-colors"
                >
                  Gestão de Cookies
                </Link>
              </li>
              <li>
                <Link
                  to="/$locale/about"
                  params={{ locale }}
                  className="hover:text-foreground transition-colors"
                >
                  Sobre a Evolves
                </Link>
              </li>
              <li>
                <Link
                  to="/$locale/contact"
                  params={{ locale }}
                  className="hover:text-foreground transition-colors"
                >
                  Canal de Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Regional coverage */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-foreground mb-4">
              {t.footer.opsTitle}
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground font-mono">
              <li>🇵🇹 {t.footer.countryPT}</li>
              <li>🇬🇧 {t.footer.countryUK}</li>
              <li>🇧🇷 {t.footer.countryBR}</li>
              <li>🇳🇿 {t.footer.countryNZ}</li>
              <li className="pt-2 text-foreground font-sans text-xs">
                {t.footer.opsDesc}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-mono">
          <p>{t.footer.copyright}</p>
          <p className="text-xs">{t.footer.subCopyright}</p>
        </div>
      </div>
    </footer>
  );
}
