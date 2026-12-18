import { trackWhatsApp } from "@/lib/analytics";
import { useState, useEffect, useRef } from "react";
import { X, ArrowUpRight, Sparkles } from "lucide-react";
import { useI18n } from "@/contexts/I18nContext";

const WHATSAPP_NUMBER = "5513981326869";
export function ExitIntentModal({
  onDismiss: dismiss,
}: {
  onDismiss: () => void;
}) {
  const { t } = useI18n();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `${formData.name}\n${formData.email}\n\n${formData.message}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    trackWhatsApp("exit_intent");
    window.open(url, "_blank");
    setSubmitted(true);
    closeTimer.current = setTimeout(dismiss, 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-modal-headline"
      className="fixed inset-0 z-[200] flex items-end justify-center p-4 sm:items-center"
    >
      {/* Scrim */}
      <div
        className="absolute inset-0 bg-foreground/40 dark:bg-black/60"
        onClick={dismiss}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative w-full max-w-xl max-h-[calc(100dvh-2rem)] animate-fade-up overflow-y-auto surface-panel">
        {/* Close */}
        <button
          onClick={dismiss}
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground cursor-pointer duration-200"
          aria-label="Fechar"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-start gap-3 pr-12">
            {/* Icon accent */}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-brand-blue-ink">
              <Sparkles className="h-5 w-5" strokeWidth={1.5} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-action">
                {t.exitModal.eyebrow}
              </p>
              <h2
                id="exit-modal-headline"
                className="mt-1 card-heading sm:text-2xl"
              >
                {t.exitModal.headline}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {t.exitModal.subtext}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="my-6 h-px bg-border/60" />

          {submitted ? (
            /* Success state */
            <div className="flex flex-col items-center gap-3 py-8 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-green/10 text-brand-green-ink border border-brand-green/30">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-7 w-7"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Mensagem enviada!
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Em breve entraremos em contato.
                </p>
              </div>
            </div>
          ) : (
            /* Form */
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  id="exit-name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="field-control"
                  placeholder={t.exitModal.namePlaceholder}
                />
                <input
                  id="exit-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="field-control"
                  placeholder={t.exitModal.emailPlaceholder}
                />
              </div>

              <textarea
                id="exit-msg"
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                rows={3}
                className="field-control resize-y"
                placeholder={t.exitModal.messagePlaceholder}
              />

              {/* Actions */}
              <div className="flex flex-col gap-2 pt-1">
                <button
                  type="submit"
                  className="button-primary w-full cursor-pointer"
                >
                  <span>{t.exitModal.submitBtn}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={dismiss}
                  className="button-secondary w-full cursor-pointer"
                >
                  {t.exitModal.dismissBtn}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
