import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n-urls";

export function CookieBanner() {
  const [show, setShow] = useState(false);
  const locale = useLocale();

  useEffect(() => {
    const accepted = localStorage.getItem("cookies_accepted");
    if (!accepted) {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background p-4 sm:p-6">
      <div className="site-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted-foreground text-center sm:text-left">
          Nós usamos cookies para analisar o tráfego e melhorar sua experiência
          em nosso site. Ao continuar navegando, você concorda com a nossa{" "}
          <Link
            to="/$locale/privacy"
            params={{ locale }}
            className="text-action font-medium underline underline-offset-4 hover:text-action hover:decoration-2"
          >
            Política de Privacidade
          </Link>{" "}
          e{" "}
          <Link
            to="/$locale/cookies"
            params={{ locale }}
            className="text-action font-medium underline underline-offset-4 hover:text-action hover:decoration-2"
          >
            Política de Cookies
          </Link>
          .
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => {
              localStorage.setItem("cookies_accepted", "true");
              setShow(false);
            }}
            className="button-primary whitespace-nowrap"
          >
            Aceitar e Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
