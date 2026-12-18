import assert from "node:assert/strict";

function browser(initial = null) {
  const storage = new Map(initial ? [["evolves_analytics_consent_v1", initial]] : []);
  const scripts = [];
  const listeners = new Map();
  let reloads = 0;
  globalThis.window = {
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
    location: { pathname: "/pt/contato", reload: () => reloads++ },
  };
  globalThis.document = {
    createElement: () => ({}),
    head: { appendChild: (script) => scripts.push(script) },
    addEventListener: (name, listener) => listeners.set(name, listener),
    removeEventListener: (name) => listeners.delete(name),
  };
  globalThis.Element = class {
    constructor(url) { this.href = url; }
    closest(selector) {
      if (selector === "a[href]") return this;
      if (selector === "section[id]") return { id: "contact" };
      return null;
    }
  };
  return { scripts, listeners, reloads: () => reloads };
}
const moduleUrl = "../src/lib/analytics.ts";
const events = () => window.dataLayer.filter((item) => item.event === "click_whatsapp");
const state = (entry) => Array.from(entry);

let env = browser();
const analytics = await import(moduleUrl + "?new");
analytics.initializeAnalytics();
analytics.trackWhatsApp("hero");
assert.equal(env.scripts.length, 0);
assert.equal(events().length, 0);
assert.equal(state(window.dataLayer[0])[2].analytics_storage, "denied");
analytics.setAnalyticsConsent("accepted");
analytics.initializeAnalytics();
assert.equal(env.scripts.length, 1);
assert.match(env.scripts[0].src, /GTM-TQZF3PXK$/);
assert.equal(state(window.dataLayer[1])[2].analytics_storage, "granted");
assert.equal(state(window.dataLayer[1])[2].ad_storage, "denied");
assert.equal(window.dataLayer[2].event, "gtm.js");
analytics.trackWhatsApp("contact_form");
assert.deepEqual(events()[0], {
  event: "click_whatsapp", contact_location: "contact_form", site_language: "pt",
});

const cleanup = analytics.listenForWhatsAppLinks();
const click = (url, button = 0, type = "click") =>
  env.listeners.get(type)({ type, button, target: new Element(url) });
click("https://wa.me/551111111111?text=private-message");
click("https://example.com/?text=private-message");
click("https://wa.me/551111111111", 2);
click("https://wa.me/551111111111", 1, "auxclick");
assert.equal(events().length, 3);
assert.equal(events()[1].contact_location, "contact");
assert.ok(!JSON.stringify(window.dataLayer).includes("private-message"));
cleanup();
assert.equal(env.listeners.size, 0);
analytics.setAnalyticsConsent("declined");
assert.equal(env.reloads(), 1);
assert.equal(window["ga-disable-G-Q3VFQZZ335"], true);
analytics.trackWhatsApp("hero");
assert.equal(events().length, 3);

env = browser("declined");
const refused = await import(moduleUrl + "?refused");
refused.initializeAnalytics();
refused.trackWhatsApp("hero");
assert.equal(env.scripts.length, 0);
assert.equal(events().length, 0);

env = browser("accepted");
const accepted = await import(moduleUrl + "?accepted");
accepted.initializeAnalytics();
assert.equal(env.scripts.length, 1);
console.log("Analytics: consent, GTM load, WhatsApp tracking, privacy and revocation checks passed.");
