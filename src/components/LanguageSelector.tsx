import { useState, useRef, useEffect } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { languageToLocale, useI18n } from "@/contexts/I18nContext";
import { switchLocalePath } from "@/lib/i18n-urls";
import { ChevronDown, Check } from "lucide-react";

export function LanguageSelector({ className = "" }: { className?: string }) {
  const { language, setLanguage, languages, currentLanguageOption } = useI18n();
  const navigate = useNavigate();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [open]);

  return (
    <div
      ref={containerRef}
      className={`relative inline-block text-left ${className}`}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm text-foreground transition-colors hover:bg-secondary cursor-pointer"
      >
        <span className="text-sm leading-none" aria-hidden="true">
          {currentLanguageOption.flag}
        </span>
        <span className="text-xs font-medium text-foreground">
          {currentLanguageOption.short}
        </span>
        <ChevronDown
          className={`h-3 w-3 text-muted-foreground transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Selecionar Idioma"
          className="absolute right-0 z-[120] mt-1.5 w-[min(360px,calc(100vw-2rem))] origin-top-right rounded-2xl border border-border bg-popover p-2 shadow-soft animate-fade-up focus:outline-none"
        >
          {languages.map((item) => {
            const isSelected = item.code === language;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  const nextLocale = languageToLocale(item.code);
                  setLanguage(item.code);
                  setOpen(false);
                  void navigate({
                    href: switchLocalePath(pathname, nextLocale),
                  });
                }}
                className={`flex min-h-12 w-full items-center justify-start gap-3 rounded-xl px-4 py-2 text-left text-base transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-primary/10 text-action font-medium"
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                <div className="flex min-w-0 flex-1 items-center justify-start gap-3 text-left">
                  <span className="w-6 shrink-0 text-left text-base leading-none" aria-hidden="true">
                    {item.flag}
                  </span>
                  <span className="min-w-0 flex-1 text-left">{item.name}</span>
                </div>
                {isSelected && (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
