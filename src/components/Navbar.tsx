import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n-urls";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSelector } from "./LanguageSelector";
import { useI18n } from "@/contexts/I18nContext";
import { ArrowRight, ArrowUpRight, X, Menu } from "lucide-react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();
  const locale = useLocale();
  const drawerRef = useRef<HTMLDivElement>(null);

  const links = [
    {
      label: t.nav.services,
      to: "/$locale/services" as const,
      hash: undefined,
    },
    { label: t.nav.cases, to: "/$locale/cases" as const, hash: undefined },
    {
      label: t.nav.infrastructure,
      to: "/$locale" as const,
      hash: "infrastructure",
    },
    { label: t.nav.pricing, to: "/$locale" as const, hash: "pricing" },
    { label: "Blog", to: "/$locale/blog" as const, hash: undefined },
    { label: t.nav.about, to: "/$locale/about" as const, hash: undefined },
  ];
  const desktopLinks = [links[0], links[1], links[5], links[4]];

  /* Lock body scroll when drawer is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
        <nav aria-label="Navegação principal" className="site-container flex h-[72px] items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-4">
            <Link
              to="/$locale"
              params={{ locale }}
              className="flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg"
              onClick={() => setOpen(false)}
              aria-label="Evolves - Ir para página inicial"
            >
              <BrandLogo variant="horizontal" title="Evolves Tecnologia" width={128} height={32} fetchPriority="high" decoding="async" className="header-logo-light h-8 w-auto" />
              <BrandLogo variant="light" alt="" aria-hidden="true" width={128} height={32} decoding="async" className="header-logo-dark h-8 w-auto" />
              <span
                className="text-[10px] text-muted-foreground font-medium"
                aria-hidden="true"
              >
                ®
              </span>
            </Link>
            <span className="hidden min-[1600px]:inline-block text-[11px] font-mono uppercase tracking-wider text-muted-foreground border-l border-border pl-3">
              {t.nav.tagline}
            </span>
          </div>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-1 lg:flex">
            {desktopLinks.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                params={{ locale }}
                hash={l.hash}
                activeOptions={{ exact: true, includeHash: true }}
                className="nav-link inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground [&[data-status=active]]:bg-secondary [&[data-status=active]]:text-action"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center justify-end gap-2">
            {/* Desktop only controls */}
            <div className="hidden lg:block">
              <LanguageSelector />
            </div>
            <ThemeToggle />

            <Link
              to="/$locale/contact"
              params={{ locale }}
              className="button-primary hidden lg:inline-flex min-h-11 whitespace-nowrap px-5"
            >
              <span>{t.nav.startProject}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-background transition-colors hover:bg-secondary text-foreground lg:hidden"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="mobile-drawer"
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile fullscreen drawer ── */}
      {/* Scrim */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-foreground/15 xl:hidden"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Slide-in panel */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navegação"
        className={`fixed inset-x-0 top-[72px] z-40 lg:hidden transition-all duration-300 ease-out ${
          open
            ? "visible pointer-events-auto translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div className="mx-3 mt-2 max-h-[calc(100dvh-6rem)] overflow-auto rounded-2xl border border-border bg-background shadow-soft">
          {/* Controls row: Language */}
          <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
            <div className="flex items-center gap-2">
              <LanguageSelector />
            </div>
            <ThemeToggle />
          </div>

          {/* Nav links */}
          <nav className="px-3 py-3">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                params={{ locale }}
                hash={l.hash}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary"
              >
                <span>{l.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-muted-foreground"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="border-t border-border/60 px-4 pb-4 pt-3">
            <Link
              to="/$locale/contact"
              params={{ locale }}
              onClick={() => setOpen(false)}
              className="button-primary w-full"
            >
              <span>{t.nav.startProject}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
