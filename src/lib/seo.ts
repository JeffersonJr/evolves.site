import { PAGE_SEO } from "@/data/page-seo";
import site from "@/data/site.json";
import {
  hreflangLinks,
  htmlLang,
  localizedPath,
  publicPath,
  type Locale,
  type PageKey,
} from "@/lib/i18n-urls";

export function pageUrl(
  locale: Locale,
  page: PageKey | "home",
  extra: string[] = [],
) {
  return new URL(localizedPath(locale, page, extra), site.url).href;
}

export const siteUrl = site.url;

const OG_LOCALES: Record<string, readonly string[]> = {
  pt: ["pt_BR", "pt_PT", "en_US", "en_GB", "es_ES", "it_IT"],
  "pt-pt": ["pt_PT", "pt_BR", "en_US", "en_GB", "es_ES", "it_IT"],
  en: ["en_US", "en_GB", "pt_BR", "pt_PT", "es_ES", "it_IT"],
  "en-gb": ["en_GB", "en_US", "pt_BR", "pt_PT", "es_ES", "it_IT"],
  es: ["es_ES", "en_US", "pt_BR", "it_IT"],
  it: ["it_IT", "en_US", "pt_BR", "es_ES"],
};

export function seoHead({
  title,
  description,
  path,
  locale,
  image = site.image,
  imageAlt = site.name,
  type = "website",
  structuredData,
  editorial = false,
}: {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
  editorial?: boolean;
}) {
  const publicHref = publicPath(
    editorial ? path.replace(/^\/[^/]+/, "/pt") : path,
  );
  const url = `${site.url}${publicHref}`;
  const contentLocale = editorial ? "pt" : locale;
  const language = htmlLang(contentLocale);
  const imageUrl = new URL(image, site.url).href;
  const imageId = `${url}#primaryimage`;
  const pageSchema = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: language,
    isPartOf: { "@id": `${site.url}/#website` },
    publisher: { "@id": `${site.url}/#organization` },
    primaryImageOfPage: { "@id": imageId },
    ...(type === "article" ? { mainEntity: { "@id": `${url}#article` } } : {}),
  };
  const schemaEntries = [
    pageSchema,
    {
      "@type": "ImageObject",
      "@id": imageId,
      contentUrl: imageUrl,
      caption: imageAlt,
    },
    organizationSchema,
    websiteSchema,
    ...(Array.isArray(structuredData)
      ? structuredData
      : structuredData
        ? [structuredData]
        : []),
  ];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { property: "og:site_name", content: site.name },
      { property: "og:locale", content: OG_LOCALES[contentLocale][0] },
      ...(editorial ? [] : OG_LOCALES[locale].slice(1)).map((content) => ({
        property: "og:locale:alternate",
        content,
      })),
      { property: "og:image", content: imageUrl },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
      { name: "twitter:image:alt", content: imageAlt },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@graph": schemaEntries,
        },
      },
    ],
    links: [
      { rel: "canonical", href: url },
      ...(editorial ? [] : hreflangLinks(publicHref, site.url)),
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, site.url).href,
    })),
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: "Evolves",
  url: site.url,
  logo: new URL("/favicon.png", site.url).href,
  email: "contato@evolvestecnologia.com.br",
  telephone: "+55-13-98132-6869",
  foundingDate: "2020",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "contato@evolvestecnologia.com.br",
    telephone: "+55-13-98132-6869",
    availableLanguage: ["Portuguese", "English", "Spanish", "Italian"],
  },
  sameAs: [
    "https://www.linkedin.com/company/71072104/",
    "https://evolvestecnologia.com.br",
  ],
  areaServed: [
    { "@type": "Country", name: "Brasil" },
    { "@type": "Country", name: "Portugal" },
    { "@type": "Country", name: "Reino Unido" },
  ],
  knowsAbout: [
    "Criação de sites profissionais",
    "Desenvolvimento web React e Next.js",
    "Sistemas customizados sob medida",
    "Hospedagem cloud de alta performance",
    "SEO técnico e Core Web Vitals",
    "Branding B2B e identidade visual",
    "Inteligência artificial aplicada a produtos digitais",
    "Design UI/UX e consultoria de produto",
    "Acessibilidade digital WCAG 2.2",
    "Lojas virtuais e e-commerce",
    "Otimização de conversão (CRO)",
    "Schema.org e dados estruturados",
    "Infraestrutura cloud e CDN",
    "Performance web e LCP/INP/CLS",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços Evolves",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Criação de Sites Profissionais",
        },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Sistemas Customizados" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "SEO Técnico" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Hospedagem Cloud" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Consultoria UX/UI" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Branding Digital" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Inteligência Artificial" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Lojas Virtuais" },
      },
    ],
  },
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: "Evolves",
  alternateName: site.name,
  url: site.url,
  inLanguage: ["pt-BR", "pt-PT", "en-US", "en-GB", "es", "it"],
  publisher: { "@id": `${site.url}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${site.url}/pt/blog/busca/{search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export function blogPostingSchema(
  post: {
    slug: string;
    title: string;
    excerpt: string;
    image: string;
    author: string;
    date: string;
    category: string;
    dateModified?: string;
  },
  locale: Locale = "pt",
) {
  const monthNumber: Record<string, string> = {
    jan: "01",
    fev: "02",
    feb: "02",
    mar: "03",
    abr: "04",
    apr: "04",
    mai: "05",
    may: "05",
    jun: "06",
    jul: "07",
    ago: "08",
    aug: "08",
    set: "09",
    sep: "09",
    out: "10",
    oct: "10",
    nov: "11",
    dez: "12",
    dec: "12",
  };
  const [, day, month, year] =
    post.date.match(/^(\d{1,2})\s+([\p{L}.]+)\s+(\d{4})$/u) ?? [];
  const monthValue = month
    ? monthNumber[month.slice(0, 3).toLowerCase()]
    : undefined;
  const published =
    day && year && monthValue
      ? `${year}-${monthValue}-${day.padStart(2, "0")}`
      : undefined;
  const [, modifiedDay, modifiedMonth, modifiedYear] = post.dateModified
    ? (post.dateModified.match(/^(\d{1,2})\s+([\p{L}.]+)\s+(\d{4})$/u) ?? [])
    : [];
  const modifiedMonthValue = modifiedMonth
    ? monthNumber[modifiedMonth.slice(0, 3).toLowerCase()]
    : undefined;
  const modified =
    modifiedDay && modifiedYear && modifiedMonthValue
      ? `${modifiedYear}-${modifiedMonthValue}-${modifiedDay.padStart(2, "0")}`
      : undefined;
  const url = new URL(publicPath(`/${locale}/blog/${post.slug}`), site.url)
    .href;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    image: new URL(post.image, site.url).href,
    url,
    mainEntityOfPage: url,
    inLanguage: htmlLang(locale),
    articleSection: post.category,
    ...(published ? { datePublished: published } : {}),
    ...(modified ? { dateModified: modified } : {}),
    author: {
      "@type": "Person",
      name: post.author,
      url: "https://www.linkedin.com/in/jeffersonjunior/",
    },
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function noIndexHead(
  title: string,
  description: string,
  path: string,
  locale: Locale,
) {
  const head = seoHead({ title, description, path, locale });
  return {
    ...head,
    meta: [...head.meta, { name: "robots", content: "noindex, follow" }],
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: [
      { "@type": "Country", name: "Brasil" },
      { "@type": "Country", name: "Portugal" },
    ],
  };
}

export function pageHead(
  locale: Locale,
  page: PageKey | "home",
  structuredData?: Record<string, unknown> | Record<string, unknown>[],
  overrides?: { title?: string; description?: string },
) {
  const portugueseOnly = [
    "privacy",
    "cookies",
    "about",
    "services",
    "cases",
    "blog",
  ].includes(page);
  const copyLocale =
    portugueseOnly || locale === "pt-pt"
      ? "pt"
      : locale === "en-gb"
        ? "en"
        : locale;
  const copy = PAGE_SEO[page][copyLocale] ?? PAGE_SEO[page].pt;
  const path = page === "home" ? `/${locale}` : `/${locale}/${page}`;
  return seoHead({
    ...copy,
    title:
      !portugueseOnly && locale === "pt-pt"
        ? `${copy.title} · Portugal`
        : !portugueseOnly && locale === "en-gb"
          ? `${copy.title} · UK`
          : copy.title,
    description:
      !portugueseOnly && locale === "pt-pt"
        ? "Informações para empresas em Portugal. " + copy.description
        : !portugueseOnly && locale === "en-gb"
          ? "Information for businesses in the UK. " + copy.description
          : copy.description,
    path,
    locale,
    editorial: portugueseOnly,
    ...(overrides?.title ? { title: overrides.title } : {}),
    ...(overrides?.description ? { description: overrides.description } : {}),
    structuredData,
  });
}
