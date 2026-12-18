import { lazy, Suspense, useState } from "react";
import { useI18n } from "@/contexts/I18nContext";
import { EvoAvatar } from "./EvoAvatar";

const EvoAssistantPanel = lazy(() =>
  import("./EvoAssistantPanel").then((module) => ({
    default: module.EvoAssistantPanel,
  })),
);

export function EvoAssistant() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  function toggle() {
    setHasOpened(true);
    setOpen((current) => !current);
  }

  return (
    <div className="fixed bottom-5 right-5 z-[150]">
      {hasOpened && (
        <Suspense fallback={null}>
          <EvoAssistantPanel open={open} onClose={() => setOpen(false)} />
        </Suspense>
      )}
      {/* Floating launcher button */}
      <button
        type="button"
        onClick={toggle}
        aria-label={t.assistant.agentTitle}
        aria-expanded={open}
        className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/60 bg-white shadow-soft transition-colors dark:border-border dark:bg-card cursor-pointer"
      >
        <EvoAvatar />
        <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-brand-green"></span>
      </button>
    </div>
  );
}
