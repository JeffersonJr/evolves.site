import { lazy, Suspense, useEffect, useState } from "react";

const STORAGE_KEY = "evolves_exit_dismissed";

const ExitIntentModal = lazy(() =>
  import("./ExitIntentModal").then((module) => ({
    default: module.ExitIntentModal,
  })),
);

// Keep the original exit-intent timing, but do not download its dialog until needed.
export function ExitIntentTrigger() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // Storage can be unavailable in privacy-restricted browsers.
    }

    const handleMouseLeave = (event: MouseEvent) => {
      if (event.clientY > 5) return;
      document.removeEventListener("mouseleave", handleMouseLeave);
      setOpen(true);
    };

    const timer = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 3000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (!open) return null;

  function dismiss() {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Dismissal still works if storage is blocked.
    }
  }

  return (
    <Suspense fallback={null}>
      <ExitIntentModal onDismiss={dismiss} />
    </Suspense>
  );
}
