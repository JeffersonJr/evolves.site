import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Cookie } from "lucide-react";
import { useLocale } from "@/lib/i18n-urls";

import {
  getAnalyticsConsent,
  setAnalyticsConsent,
  OPEN_COOKIE_PREFERENCES,
} from "@/lib/analytics";

export function LgpdModal() {
  const [show, setShow] = useState(false);
  const locale = useLocale();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!getAnalyticsConsent()) setShow(true);
    }, 2500);
    const open = () => {
      clearTimeout(timer);
      setShow(true);
    };
    window.addEventListener(OPEN_COOKIE_PREFERENCES, open);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(OPEN_COOKIE_PREFERENCES, open);
    };
  }, []);

  const accept = () => {
    setAnalyticsConsent("accepted");
    setShow(false);
  };

  const decline = () => {
    setAnalyticsConsent("declined");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[300] w-[calc(100%-2rem)] max-w-xl animate-fade-up">
      <div className="flex flex-col items-start gap-4 rounded-xl border border-border bg-card/95 px-4 py-4 sm:flex-row sm:items-center">
        <Cookie className="h-5 w-5 text-action shrink-0 mt-0.5 sm:mt-0" />
        <p className="text-xs text-muted-foreground leading-relaxed flex-1">
          Usamos cookies opcionais do Google Analytics para medir o uso do site.
          Você pode aceitar ou recusar.{" "}
          <Link
            to="/$locale/cookies"
            params={{ locale }}
            className="text-action font-medium underline underline-offset-2 hover:text-action hover:decoration-2"
          >
            Saiba mais
          </Link>
        </p>
        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
          <button
            onClick={decline}
            className="cursor-pointer flex-1 sm:flex-none rounded-full border border-border px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary"
          >
            Recusar
          </button>
          <button
            onClick={accept}
            className="cursor-pointer flex-1 sm:flex-none rounded-lg bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground transition-colors "
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}
