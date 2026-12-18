import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n-urls";
import logo from "@/assets/evolves-logo.webp";
import logoGray from "@/assets/evolves-logo-gray.png";
import logoWhite from "@/assets/evolves-logo-white.webp";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSelector } from "./LanguageSelector";
import { useI18n } from "@/contexts/I18nContext";
import { ArrowRight, ArrowUpRight, X, Menu } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll when drawer is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
        <nav className="site-container xl:max-w-7xl flex h-16 items-center justify-between gap-3">
          {/* Brand */}
          <div className="flex items-center gap-4">
            <Link
              to="/$locale"
              params={{ locale }}
              className="flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg"
              onClick={() => setOpen(false)}
              aria-label="Evolves - Ir para página inicial"
            >
              <img
                src={logo}
                alt="Evolves Tecnologia"
                title="Evolves Tecnologia"
                width={96}
                height={24}
                fetchPriority="high"
                decoding="async"
                className="h-6 w-auto block dark:hidden"
              />
              <img
                src={scrolled || open ? logoGray : logoWhite}
                alt="Evolves Tecnologia"
                title="Evolves Tecnologia"
                width={96}
                height={24}
                fetchPriority="high"
                decoding="async"
                className="h-6 w-auto hidden dark:block"
              />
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
          <div className="hidden items-center gap-4 xl:gap-5 xl:flex">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                params={{ locale }}
                hash={l.hash}
                activeOptions={{ exact: true, includeHash: true }}
                className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-foreground [&[data-status=active]]:text-action [&[data-status=active]]:underline underline-offset-8"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center justify-end gap-2">
            {/* Desktop only controls */}
            <div className="hidden xl:block">
              <LanguageSelector />
            </div>
            <ThemeToggle />

            <Link
              to="/$locale/contact"
              params={{ locale }}
              className="button-primary hidden xl:inline-flex whitespace-nowrap"
            >
              <span>{t.nav.startProject}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-secondary text-foreground xl:hidden"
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
        className={`fixed inset-x-0 top-16 z-40 xl:hidden transition-all duration-300 ease-out ${
          open
            ? "visible pointer-events-auto translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div className="mx-3 mt-2 max-h-[calc(100dvh-5rem)] overflow-auto rounded-xl border border-border bg-background shadow-soft">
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
