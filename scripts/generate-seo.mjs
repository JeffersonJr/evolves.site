import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const site = JSON.parse(read("src/data/site.json"));
const i18nRoutes = JSON.parse(read("src/data/i18n-routes.json"));

// Read string fields from the real content arrays without executing JSX or asset imports.
function records(path, name) {
  const source = ts.createSourceFile(
    path,
    read(path),
    ts.ScriptTarget.Latest,
    true,
    path.endsWith("tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  let array;
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (declaration.name.getText(source) === name)
        array = declaration.initializer;
    }
  }
  if (!array || !ts.isArrayLiteralExpression(array))
    throw new Error(`Expected content array: ${name}`);
  return array.elements.map((element) => {
    if (!ts.isObjectLiteralExpression(element))
      throw new Error(`Expected content object: ${name}`);
    const fields = Object.fromEntries(
      element.properties.flatMap((property) =>
        ts.isPropertyAssignment(property) &&
        ts.isStringLiteralLike(property.initializer)
          ? [[property.name.getText(source), property.initializer.text]]
          : [],
      ),
    );
    if (!fields.slug || !fields.title)
      throw new Error(`Missing slug/title: ${name}`);
    return fields;
  });
}

/** Convert a display category name to a URL-friendly slug (mirrors blog-url.ts logic) */
function toFriendlySlug(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Get public slug for a page in a specific locale */
function getPublicSlug(internal, locale) {
  if (internal === "home") return "";
  const segment = i18nRoutes.segments[internal];
  if (segment && segment[locale]) return segment[locale];
  return internal;
}

/** Get blog category slug for a specific locale */
function getBlogCategorySlug(locale) {
  return i18nRoutes.blogCategory[locale];
}

/** Get blog search slug for a specific locale */
function getBlogSearchSlug(locale) {
  return i18nRoutes.blogSearch[locale];
}

/** Generate URL for a specific path in all locales with hreflang tags */
function generateHreflangLinks(urlPerLocale) {
  let xhtmlLinks = urlPerLocale
    .map((item) => {
      return `    <xhtml:link rel="alternate" hreflang="${i18nRoutes.hreflang[item.locale]}" href="${item.url}" />`;
    })
    .join("\n");

  const xDefault = urlPerLocale.find(
    (item) => item.locale === i18nRoutes.xDefault,
  );
  xhtmlLinks += `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${xDefault.url}" />`;

  return xhtmlLinks;
}

export function generateSeo() {
  const services = records("src/data/services.tsx", "servicesData");
  const cases = records("src/data/cases.ts", "casesData");
  const blogPosts = records("src/data/blog.ts", "blogPosts");

  // Derive unique blog categories from the blog posts
  const blogCategories = [...new Set(blogPosts.map((p) => p.category))];

  // Publication/modification dates come from the article itself, not build time.
  const monthNumbers = {
    jan: "01",
    fev: "02",
    mar: "03",
    abr: "04",
    mai: "05",
    jun: "06",
    jul: "07",
    ago: "08",
    set: "09",
    out: "10",
    nov: "11",
    dez: "12",
  };
  function articleDate(post) {
    const [day, month, year] = (post.dateModified || post.date).split(" ");
    const monthNumber = monthNumbers[month.toLowerCase()];
    if (!monthNumber) throw new Error(`Invalid article date: ${post.slug}`);
    return `${year}-${monthNumber}-${day.padStart(2, "0")}`;
  }
  const latestArticle = (posts) => posts.map(articleDate).sort().at(-1);

  const xml = (value) =>
    value.replace(
      /[<>&"']/g,
      (char) =>
        ({
          "<": "&lt;",
          ">": "&gt;",
          "&": "&amp;",
          '"': "&quot;",
          "'": "&apos;",
        })[char],
    );

  /** Build a <url> entry with optional priority + changefreq + lastmod + hreflang links */
  function urlEntry(
    url,
    {
      priority = "0.5",
      changefreq = "monthly",
      lastmod,
      hreflangLinks = "",
      images = [],
    } = {},
  ) {
    return `  <url>
    <loc>${xml(url)}</loc>
${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""}    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${hreflangLinks}
${images.map((image) => `    <image:image><image:loc>${xml(new URL(image, site.url).href)}</image:loc></image:image>`).join("\n")}
  </url>`;
  }

  const sitemapEntries = [];

  // Helper to generate multilingual URL entries
  function addMultilingualEntry(pathResolver, options = {}) {
    const urlPerLocale = i18nRoutes.locales.map((locale) => {
      const path = pathResolver(locale);
      const url = `${site.url}/${locale}${path}`;
      return { locale, url };
    });

    const hreflangLinks = generateHreflangLinks(urlPerLocale);
    for (const { url } of urlPerLocale) {
      sitemapEntries.push(urlEntry(url, { ...options, hreflangLinks }));
    }
  }

  // Only home and contact have genuinely localized content. The other
  // pages retain their existing language-switch navigation, but canonicalize
  // to the Brazilian Portuguese content until they are translated.
  for (const page of site.pages) {
    const internalPath = page.path === "/" ? "home" : page.path.slice(1);
    if (internalPath === "home" || internalPath === "contact") {
      addMultilingualEntry(
        (locale) => {
          const slug = getPublicSlug(internalPath, locale);
          return slug ? `/${slug}` : "";
        },
        { priority: internalPath === "home" ? "1.0" : "0.8" },
      );
      continue;
    }
    sitemapEntries.push(
      urlEntry(`${site.url}/pt/${getPublicSlug(internalPath, "pt")}`, {
        priority: ["privacy", "cookies"].includes(internalPath) ? "0.3" : "0.9",
        ...(internalPath === "blog"
          ? { lastmod: latestArticle(blogPosts) }
          : {}),
      }),
    );
  }

  for (const service of services) {
    sitemapEntries.push(
      urlEntry(`${site.url}/pt/servicos/${service.slug}`, { priority: "0.9" }),
    );
  }
  for (const project of cases) {
    sitemapEntries.push(
      urlEntry(`${site.url}/pt/cases/${project.slug}`, {
        priority: "0.8",
        images: [project.img],
      }),
    );
  }

  // Editorial content is currently authored in Brazilian Portuguese.
  // Do not advertise duplicate, untranslated articles as alternate languages.
  for (const post of blogPosts) {
    sitemapEntries.push(
      urlEntry(`${site.url}/pt/blog/${post.slug}`, {
        priority: "0.8",
        changefreq: "monthly",
        lastmod: articleDate(post),
        images: [post.image],
      }),
    );
  }

  for (const category of blogCategories) {
    sitemapEntries.push(
      urlEntry(`${site.url}/pt/blog/categoria/${toFriendlySlug(category)}`, {
        priority: "0.7",
        changefreq: "weekly",
        lastmod: latestArticle(
          blogPosts.filter((post) => post.category === category),
        ),
      }),
    );
  }

  // Internal search pages remain accessible to visitors, but are noindex.
  // They must not be added to the sitemap.

  // Collect all URLs for duplicate check (canonical URLs only)
  const allUrls = sitemapEntries
    .map((entry) => {
      const match = entry.match(/<loc>(.*?)<\/loc>/);
      return match ? match[1] : null;
    })
    .filter(Boolean);

  if (new Set(allUrls).size !== allUrls.length)
    throw new Error("Duplicate sitemap URLs");

  writeFileSync(
    new URL("public/sitemap.xml", root),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${sitemapEntries.join("\n")}\n</urlset>\n`,
  );
  writeFileSync(
    new URL("public/robots.txt", root),
    `# Public content: search and AI discovery are permitted. Existing general access policy retained.
# Search crawlers (training crawlers continue to follow the wildcard policy).
User-agent: Googlebot
User-agent: Googlebot-Image
User-agent: Bingbot
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
Allow: /

User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`,
  );

  const markdown = (value) =>
    value
      .replace(/[[\]\\]/g, "\\$&")
      .replace(/\s+/g, " ")
      .trim();

  const publicPtPath = (path) =>
    path === "/" ? "/pt" : `/pt/${getPublicSlug(path.slice(1), "pt")}`;

  const groups = [
    ["Serviços", "/services", services],
    ["Cases", "/cases", cases],
    ["Artigos", "/blog", blogPosts],
  ];

  const overview = `# ${site.name}

> Empresa de engenharia digital especializada em criação de sites profissionais, sistemas sob medida, SEO técnico, hospedagem cloud, UX/UI, branding e inteligência artificial aplicada para empresas.

Official website: ${site.url}. Evolves is a digital engineering studio focused on professional websites, custom software, technical SEO, cloud hosting, accessibility, UX/UI, e-commerce, B2B branding and AI integration. The main editorial and detailed service content is in Brazilian Portuguese. The home and contact pages have localized versions in Brazilian and European Portuguese, American and British English, Spanish and Italian.

Contato comercial / Business inquiries: contato@evolvestecnologia.com.br, +55 13 98132-6869. Projetos, propostas, preços e níveis de serviço dependem de escopo contratado. Cases representam projetos específicos e não garantem resultados futuros.

## International home and contact
${i18nRoutes.locales.map((locale) => `- [Evolves (${i18nRoutes.hreflang[locale]})](${site.url}/${locale}): Home page. Contact: ${site.url}/${locale}/${getPublicSlug("contact", locale)}.`).join("\n")}

## Categorias do Blog

${blogCategories.map((cat) => `- [${cat}](${site.url}/pt/blog/categoria/${toFriendlySlug(cat)}): Artigos sobre ${cat}.`).join("\n")}

## Institucional

${site.pages
  .filter((p) => !["/privacy", "/cookies"].includes(p.path))
  .map(
    (p) =>
      `- [${markdown(p.title)}](${site.url}${publicPtPath(p.path)}): ${p.description}`,
  )
  .join("\n")}
`;
  const sections = groups
    .map(
      ([title, path, items]) =>
        `\n## ${title}\n\n${items.map((item) => `- [${markdown(item.title)}](${site.url}${publicPtPath(path)}/${item.slug}): ${markdown(item.excerpt || item.description || item.text)}`).join("\n")}\n`,
    )
    .join("");

  writeFileSync(
    new URL("public/llms.txt", root),
    `${overview}${sections}\n## Optional\n\n- [Conteúdo editorial completo / Full editorial content](${site.url}/llms-full.txt): Public articles and service descriptions in plain Markdown.\n- [Política de Privacidade](${site.url}/pt/privacidade)\n- [Política de Cookies](${site.url}/pt/cookies)\n- [Sitemap XML](${site.url}/sitemap.xml)\n`,
  );
  // Keep the extended file generated from canonical public content.
  function htmlToMarkdown(content) {
    return content
      .replace(/<img\b[^>]*>/gi, "")
      .replace(/<h2>(.*?)<\/h2>/gi, "\n\n### $1\n")
      .replace(/<h3>(.*?)<\/h3>/gi, "\n\n#### $1\n")
      .replace(
        /<a href="([^"]+)"[^>]*>(.*?)<\/a>/gi,
        (_, href, label) => `[${label}](${new URL(href, site.url).href})`,
      )
      .replace(/<li>/gi, "\n- ")
      .replace(/<\/(?:p|ul|ol)>/gi, "\n\n")
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/^ +/gm, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }
  const full = [
    `# ${site.name} — Conteúdo público / Public content`,
    "Idioma principal: Português (Brasil). Consulte as URLs de origem para conteúdo atualizado, propostas e condições comerciais. Os exemplos e cases não constituem promessa de resultados.",
    ...services.map(
      (item) =>
        `## ${item.title}\n\nSource: ${site.url}/pt/servicos/${item.slug}\n\n${item.description}`,
    ),
    ...cases.map(
      (item) =>
        `## ${item.title}\n\nSource: ${site.url}/pt/cases/${item.slug}\n\n${item.text}\n\n### Desafio\n\n${item.challenge}\n\n### Solução\n\n${item.solution}`,
    ),
    ...blogPosts.map(
      (post) =>
        `## ${post.title}\n\nSource: ${site.url}/pt/blog/${post.slug}\n\nAutor: ${post.author}. Atualização/publicação: ${articleDate(post)}.\n\n${post.excerpt}\n\n${htmlToMarkdown(post.content)}`,
    ),
  ].join("\n\n");
  writeFileSync(new URL("public/llms-full.txt", root), full + "\n");
  console.info(
    `SEO: generated sitemap (${allUrls.length} URLs incl. ${blogCategories.length} categorias; buscas internas excluídas), robots.txt and llms.txt`,
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) generateSeo();
