// Run after npm run build. Calls the built Cloudflare worker directly so no
// local port or external network is needed.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import app from "../.output/server/index.mjs";

const origin = "https://www.evolves.site";
const context = { waitUntil() {}, passThroughOnException() {} };
const sitemap = readFileSync(
  new URL("../public/sitemap.xml", import.meta.url),
  "utf8",
);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => match[1],
);
assert.equal(new Set(urls).size, urls.length, "duplicate sitemap URL");
assert(
  !urls.some((url) => url.includes("/blog/busca/")),
  "noindex search in sitemap",
);

const paths = new Set(urls.map((url) => new URL(url).pathname));
const articles = [...paths].filter((path) => /^\/pt\/blog\/[^/]+$/.test(path));
const allLinks = new Set();
const titles = new Set();
const descriptions = new Set();
const pageLinks = new Map();

async function render(path) {
  const response = await app.fetch(
    new Request(new URL(path, origin)),
    {},
    context,
  );
  return { status: response.status, html: await response.text() };
}

const matches = (html, regex) => [...html.matchAll(regex)].map((m) => m[1]);
const canonical = (html) =>
  matches(html, /<link rel="canonical" href="([^"]+)"/g);
const robots = (html) =>
  matches(html, /<meta name="robots" content="([^"]+)"/g);

// Verify width descriptors against the delivered WebP files, not filenames.
// A mismatched descriptor makes browsers choose unnecessarily large images.
function webpWidth(file) {
  const bytes = readFileSync(
    new URL(`../.output/public${file}`, import.meta.url),
  );
  assert.equal(bytes.toString("ascii", 0, 4), "RIFF", file);
  assert.equal(bytes.toString("ascii", 8, 12), "WEBP", file);
  for (let offset = 12; offset + 8 <= bytes.length;) {
    const type = bytes.toString("ascii", offset, offset + 4);
    const size = bytes.readUInt32LE(offset + 4);
    const data = offset + 8;
    if (type === "VP8X") return bytes.readUIntLE(data + 4, 3) + 1;
    if (type === "VP8 ") return bytes.readUInt16LE(data + 6) & 0x3fff;
    if (type === "VP8L") return (bytes.readUInt32LE(data + 1) & 0x3fff) + 1;
    offset = data + size + (size % 2);
  }
  assert.fail(`missing WebP width: ${file}`);
}

const verifiedImages = new Set();
for (const url of urls) {
  const path = new URL(url).pathname;
  const { status, html } = await render(path);
  assert.equal(status, 200, path);
  assert(
    !html.includes("YOUR_CLOUDFLARE_ANALYTICS_TOKEN"),
    `unconfigured Cloudflare Web Analytics token: ${path}`,
  );
  assert.deepEqual(canonical(html), [url], `canonical: ${path}`);
  assert(!robots(html).some((value) => value.includes("noindex")), path);
  assert.equal(
    [...html.matchAll(/<h1(?:\s[^>]*)?>/g)].length,
    1,
    `H1: ${path}`,
  );
  const title = matches(html, /<title>(.*?)<\/title>/g);
  const description = matches(
    html,
    /<meta name="description" content="([^"]+)"/g,
  );
  assert.equal(title.length, 1, path);
  assert.equal(description.length, 1, path);
  assert(!titles.has(title[0]), `duplicate title: ${path}`);
  assert(!descriptions.has(description[0]), `duplicate description: ${path}`);
  titles.add(title[0]);
  descriptions.add(description[0]);
  const links = new Set(matches(html, /<a[^>]*\bhref="([^"]+)"/g));
  assert(
    ![...links].some((href) =>
      /(?:\$|%24)(locale|slug|categoria|termo)\b/i.test(href),
    ),
    `router template in anchor: ${path}`,
  );
  for (const [image] of html.matchAll(/<img\b[^>]*>/g)) {
    assert(/\balt="/.test(image), `missing image alt: ${path}`);
    assert(/\btitle="/.test(image), `missing image title: ${path}`);
    if (/\bsrc="\/images\/cases\//.test(image)) {
      const candidates = image.match(/\bsrcset="([^"]+)"/i)?.[1];
      assert(candidates, `missing responsive case image: ${path}`);
      assert(/\bsizes="[^"]+"/i.test(image), `missing sizes: ${path}`);
      for (const candidate of candidates.split(",")) {
        const [file, descriptor] = candidate.trim().split(/\s+/);
        if (verifiedImages.has(candidate.trim())) continue;
        assert(
          /^\d+w$/.test(descriptor),
          `invalid image descriptor: ${candidate}`,
        );
        assert.equal(
          webpWidth(file),
          Number.parseInt(descriptor),
          `image width: ${file}`,
        );
        verifiedImages.add(candidate.trim());
      }
    }
  }
  assert(html.includes('property="og:image:alt"'), `missing OG alt: ${path}`);
  assert(
    html.includes('name="twitter:image:alt"'),
    `missing Twitter alt: ${path}`,
  );
  pageLinks.set(path, links);
  for (const link of links) allLinks.add(link);
  if (articles.includes(path)) {
    assert(html.includes('"BlogPosting"'), `missing BlogPosting: ${path}`);
    assert(
      [...links].some((link) => link.startsWith("/pt/servicos/")),
      `missing service link: ${path}`,
    );
  }
}
for (const article of articles) {
  assert(allLinks.has(article), `orphan article: ${article}`);
}
for (const [path, links] of pageLinks) {
  if (/^\/pt\/(servicos|cases)\/[^/]+$/.test(path)) {
    assert(
      [...links].some((link) => articles.includes(link)),
      `missing article backlink: ${path}`,
    );
  }
  for (const link of links) {
    if (/^\/pt\/blog\/(?!busca\/)[^?#]+$/.test(link)) {
      assert(paths.has(link), `unknown blog link ${link} on ${path}`);
    }
  }
}

const terms = [
  "branding-digital",
  "criacao-de-sites",
  "lojas-virtuais",
  "seo-tecnico",
  "sistemas-customizados",
  "desenvolvimento-web",
  "hospedagem-cloud",
  "core-web-vitals",
  "inteligencia-artificial",
  "acessibilidade",
  "ux-ui",
  "lgpd",
];
for (const term of terms) {
  const path = `/pt/blog/busca/${term}`;
  const { status, html } = await render(path);
  assert.equal(status, 200, path);
  assert(
    robots(html).some((value) => value.includes("noindex")),
    path,
  );
  assert(!html.includes("Nenhum artigo encontrado"), `empty search: ${term}`);
  assert.deepEqual(canonical(html), [origin + path]);
}
for (const locale of ["en", "en-gb", "pt-pt", "es", "it"]) {
  const path = articles[0].replace("/pt/", `/${locale}/`);
  const { status, html } = await render(path);
  assert.equal(status, 200, path);
  assert.deepEqual(canonical(html), [origin + articles[0]], path);
}
const missing = await render("/pt/blog/artigo-inexistente");
assert.equal(missing.status, 404);
assert(robots(missing.html).some((value) => value.includes("noindex")));
// Historical Search Console errors: only real equivalents redirect.
const legacy = {
  "/$locale/services/": "/pt/servicos",
  "/$locale/services": "/pt/servicos",
  "/$locale/about": "/pt/sobre",
  "/$locale/cases/": "/pt/cases",
  "/$locale/cookies": "/pt/cookies",
  "/$locale/privacy": "/pt/privacidade",
  "/about": "/pt/sobre",
  "/contact": "/pt/contato",
  "/cases": "/pt/cases",
  "/blog": "/pt/blog",
  "/blog/categoria/infraestrutura": "/pt/blog/categoria/infraestrutura",
  "/blog/busca/ux-ui": "/pt/blog/busca/ux-ui",
  "/blog/busca/core-web-vitals": "/pt/blog/busca/core-web-vitals",
  "/blog/busca/lgpd": "/pt/blog/busca/lgpd",
};
for (const [oldPath, target] of Object.entries(legacy)) {
  const response = await app.fetch(new Request(origin + oldPath), {}, context);
  assert.equal(response.status, 301, oldPath);
  assert.equal(response.headers.get("location"), origin + target, oldPath);
}
for (const path of [
  "/$locale/services/$slug",
  "/$locale/blog/categoria/$categoria",
]) {
  const response = await app.fetch(new Request(origin + path), {}, context);
  assert.equal(response.status, 410, path);
  assert.equal(response.headers.get("X-Robots-Tag"), "noindex");
}
for (const url of [
  "http://www.evolves.site/",
  "https://evolves.site/",
  origin + "/",
]) {
  const response = await app.fetch(new Request(url), {}, context);
  assert.equal(response.status, 301, url);
  assert.equal(response.headers.get("location"), origin + "/pt", url);
}
for (const [path, target] of Object.entries({
  "/es/servicios/branding-design": "/pt/servicos/branding-design",
  "/en-gb/services/hospedagem-performance":
    "/pt/servicos/hospedagem-performance",
  "/es/casos/kura-terapias-naturais": "/pt/cases/kura-terapias-naturais",
  "/it/chi-siamo": "/pt/sobre",
  "/en-gb/privacy": "/pt/privacidade",
  "/it/privacy": "/pt/privacidade",
})) {
  const { status, html } = await render(path);
  assert.equal(status, 200, path);
  assert.deepEqual(canonical(html), [origin + target], path);
  assert(!html.includes('hreflang="x-default"'), `false translation: ${path}`);
}
const imageUrls = matches(sitemap, /<image:loc>([^<]+)<\/image:loc>/g);
assert.equal(imageUrls.length, articles.length + 4);
for (const image of imageUrls.filter((url) => url.startsWith(origin))) {
  assert(
    readFileSync(
      new URL("../public" + new URL(image).pathname, import.meta.url),
    ).length > 0,
  );
}
const llms = readFileSync(
  new URL("../public/llms.txt", import.meta.url),
  "utf8",
);
const full = readFileSync(
  new URL("../public/llms-full.txt", import.meta.url),
  "utf8",
);
for (const article of articles) {
  assert(llms.includes(origin + article), article);
  assert(full.includes(origin + article), article);
}
const robotsTxt = readFileSync(
  new URL("../public/robots.txt", import.meta.url),
  "utf8",
);
for (const bot of [
  "OAI-SearchBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Googlebot",
  "Bingbot",
]) {
  assert(robotsTxt.includes("User-agent: " + bot), bot);
}
console.log(
  `PASS: ${urls.length} canonical pages, 18 articles, 12 searches, 5 locale variants, legacy redirects, duplicate canonicals, image sitemap and AI files.`,
);
