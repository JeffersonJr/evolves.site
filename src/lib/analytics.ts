// Site-owned Google Analytics events. Never enqueue form values or WhatsApp URLs.
const STORAGE_KEY = "evolves_analytics_consent_v1";
const GTM_ID = "GTM-TQZF3PXK";
export const OPEN_COOKIE_PREFERENCES = "evolves:open-cookie-preferences";

type Consent = "accepted" | "declined";
type Location =
  | "hero"
  | "contact"
  | "contact_form"
  | "faq"
  | "pricing"
  | "footer"
  | "evo_assistant"
  | "exit_intent"
  | "whatsapp_form"
  | "other";
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  "ga-disable-G-Q3VFQZZ335"?: boolean;
};

let sessionConsent: Consent | null = null;
let defaultsQueued = false;
let gtmStarted = false;

export function getAnalyticsConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  if (sessionConsent !== null) return sessionConsent;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "accepted" || value === "declined"
      ? value
      : sessionConsent;
  } catch {
    return sessionConsent;
  }
}

function dataLayer() {
  const w = window as AnalyticsWindow;
  return (w.dataLayer ??= []);
}

function queueConsent(action: "default" | "update", allowed: boolean) {
  // Use the standard Google command format, before the container starts.
  function gtag(..._args: unknown[]) {
    dataLayer().push(arguments);
  }
  gtag("consent", action, {
    analytics_storage: allowed ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

export function initializeAnalytics() {
  if (typeof window === "undefined") return;
  if (!defaultsQueued) {
    queueConsent("default", false);
    defaultsQueued = true;
  }
  if (getAnalyticsConsent() !== "accepted" || gtmStarted) return;

  queueConsent("update", true);
  gtmStarted = true;
  (window as AnalyticsWindow)["ga-disable-G-Q3VFQZZ335"] = false;
  dataLayer().push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

export function setAnalyticsConsent(consent: Consent) {
  sessionConsent = consent;
  let persisted = false;
  try {
    window.localStorage.setItem(STORAGE_KEY, consent);
    persisted = true;
  } catch {
    // When storage is blocked, the choice only applies to this document.
  }

  if (consent === "declined" && gtmStarted) {
    (window as AnalyticsWindow)["ga-disable-G-Q3VFQZZ335"] = true;
    queueConsent("update", false);
    // Stop the previously loaded container, including its event listeners.
    if (persisted) window.location.reload();
    return;
  }
  initializeAnalytics();
}

const supportedLocales = new Set(["pt", "pt-pt", "en", "en-gb", "es", "it"]);

export function trackWhatsApp(location: Location) {
  if (getAnalyticsConsent() !== "accepted") return;
  initializeAnalytics();
  const locale = window.location.pathname.split("/")[1];
  dataLayer().push({
    event: "click_whatsapp",
    contact_location: location,
    site_language: supportedLocales.has(locale) ? locale : "pt",
  });
}

// Capture regular, keyboard and middle-button clicks on actual WhatsApp links,
// including links rendered later by lazy-loaded components.
export function listenForWhatsAppLinks() {
  const sections: Record<string, Location> = {
    top: "hero",
    contact: "contact",
    faq: "faq",
    pricing: "pricing",
  };
  function onClick(event: MouseEvent) {
    if (event.type === "auxclick" ? event.button !== 1 : event.button !== 0)
      return;
    if (!(event.target instanceof Element)) return;
    const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
    if (!anchor || getAnalyticsConsent() !== "accepted") return;
    try {
      const url = new URL(anchor.href);
      if (
        url.protocol !== "https:" ||
        !["wa.me", "api.whatsapp.com"].includes(url.hostname)
      )
        return;
    } catch {
      return;
    }
    const sectionId = anchor.closest("section[id]")?.id ?? "";
    const location = anchor.closest("footer")
      ? "footer"
      : Object.hasOwn(sections, sectionId)
        ? sections[sectionId]
        : "other";
    trackWhatsApp(location);
  }

  document.addEventListener("click", onClick, true);
  document.addEventListener("auxclick", onClick, true);
  return () => {
    document.removeEventListener("click", onClick, true);
    document.removeEventListener("auxclick", onClick, true);
  };
}
