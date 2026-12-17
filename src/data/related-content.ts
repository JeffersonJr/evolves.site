// Curated connections between services and the existing editorial content.
export const contentConnections = [
  {
    service: {
      href: "/services/consultoria-ux-ui",
      label: "Consultoria UX/UI e Design de Produto",
    },
    articles: [
      {
        href: "/blog/o-guia-definitivo-de-acessibilidade-web",
        label: "Acessibilidade em projetos web",
      },
      {
        href: "/blog/tendencias-de-ui-ux-para-2024",
        label: "Princípios para interfaces UI/UX claras",
      },
    ],
    cases: ["uniao-fraternal"],
  },
  {
    service: {
      href: "/services/sites-inteligentes",
      label: "Criação de Sites Profissionais",
    },
    articles: [
      {
        href: "/blog/criacao-de-sites-profissionais-planejamento",
        label: "Guia de criação de sites profissionais",
      },
      {
        href: "/blog/portal-institucional-formulario-qualificacao-uniao-fraternal",
        label: "Portais institucionais e qualificação de contatos",
      },
      {
        href: "/blog/importancia-de-um-site-rapido-para-seo",
        label: "Velocidade de sites e SEO",
      },
      {
        href: "/blog/migrando-do-wordpress-para-react",
        label: "Planejando a migração de WordPress para React",
      },
      {
        href: "/blog/lgpd-o-que-voce-precisa-saber",
        label: "Privacidade em sites institucionais",
      },
      {
        href: "/blog/estrategias-de-conversao-b2b",
        label: "Como melhorar a conversão B2B",
      },
    ],
    cases: [
      "kura-terapias-naturais",
      "uniao-fraternal",
      "glebra-grande-loja-egipcia",
      "hidrolinfa-portugal",
    ],
  },
  {
    service: {
      href: "/services/sistemas-customizados",
      label: "Desenvolvimento de Sistemas Sob Medida",
    },
    articles: [
      {
        href: "/blog/portal-institucional-biblioteca-digital-glebra",
        label: "Bibliotecas digitais e portais sob medida",
      },
      {
        href: "/blog/portal-institucional-formulario-qualificacao-uniao-fraternal",
        label: "Formulários progressivos em portais institucionais",
      },
      {
        href: "/blog/sistemas-customizados-vs-prontos",
        label: "Sistemas customizados ou prontos?",
      },
      {
        href: "/blog/como-a-ia-esta-mudando-o-desenvolvimento-web",
        label: "Inteligência artificial no desenvolvimento web",
      },
    ],
    cases: ["glebra-grande-loja-egipcia", "uniao-fraternal"],
  },
  {
    service: {
      href: "/services/hospedagem-performance",
      label: "Hospedagem Cloud e Performance",
    },
    articles: [
      {
        href: "/blog/seo-internacional-site-portugal-hidrolinfa",
        label: "Infraestrutura e SEO internacional para sites em Portugal",
      },
      {
        href: "/blog/o-que-e-hospedagem-cloud",
        label: "Como funciona a hospedagem cloud",
      },
      {
        href: "/blog/importancia-de-um-site-rapido-para-seo",
        label: "Core Web Vitals e velocidade de sites",
      },
    ],
    cases: ["hidrolinfa-portugal", "glebra-grande-loja-egipcia"],
  },
  {
    service: {
      href: "/services/branding-design",
      label: "Branding B2B e Identidade Visual",
    },
    articles: [
      {
        href: "/blog/seo-local-site-primeira-presenca-digital-kura",
        label: "Primeira presença digital de uma empresa local",
      },
      {
        href: "/blog/impacto-do-branding-na-percepcao-de-valor",
        label: "Branding e percepção de valor",
      },
    ],
    cases: [
      "kura-terapias-naturais",
      "glebra-grande-loja-egipcia",
      "hidrolinfa-portugal",
    ],
  },
  {
    service: {
      href: "/services/seo-tecnico",
      label: "SEO Técnico para Sites",
    },
    articles: [
      {
        href: "/blog/seo-tecnico-como-fazer-auditoria",
        label: "Checklist de auditoria de SEO técnico",
      },
      {
        href: "/blog/seo-local-site-primeira-presenca-digital-kura",
        label: "SEO local e presença digital",
      },
      {
        href: "/blog/seo-internacional-site-portugal-hidrolinfa",
        label: "SEO internacional para sites em Portugal",
      },
      {
        href: "/blog/importancia-de-um-site-rapido-para-seo",
        label: "Velocidade, rastreamento e SEO técnico",
      },
      {
        href: "/blog/migrando-do-wordpress-para-react",
        label: "Planejamento técnico de uma migração de site",
      },
    ],
    cases: ["kura-terapias-naturais", "uniao-fraternal", "hidrolinfa-portugal"],
  },
  {
    service: {
      href: "/services/inteligencia-artificial",
      label: "Inteligência Artificial para Empresas",
    },
    articles: [
      {
        href: "/blog/como-a-ia-esta-mudando-o-desenvolvimento-web",
        label: "Inteligência artificial em produtos digitais",
      },
    ],
    cases: ["uniao-fraternal"],
  },
  {
    service: {
      href: "/services/lojas-virtuais",
      label: "Desenvolvimento de Lojas Virtuais",
    },
    articles: [
      {
        href: "/blog/lojas-virtuais-como-criar-ecommerce",
        label: "Guia de planejamento de lojas virtuais",
      },
    ],
    cases: [],
  },
  {
    service: {
      href: "/services/acessibilidade-digital",
      label: "Acessibilidade Digital para Sites",
    },
    articles: [
      {
        href: "/blog/o-guia-definitivo-de-acessibilidade-web",
        label: "Acessibilidade digital e critérios WCAG",
      },
    ],
    cases: [],
  },
  {
    service: {
      href: "/services/consultoria-tech",
      label: "Consultoria Tech e Arquitetura de Software",
    },
    articles: [
      {
        href: "/blog/consultoria-tech-quando-contratar",
        label: "Quando contratar consultoria tech",
      },
      {
        href: "/blog/sistemas-customizados-vs-prontos",
        label: "Como avaliar sistemas sob medida e soluções prontas",
      },
      {
        href: "/blog/migrando-do-wordpress-para-react",
        label: "Como planejar uma mudança de arquitetura web",
      },
    ],
    cases: [],
  },
];

export const caseArticles: Record<string, { href: string; label: string }> = {
  "glebra-grande-loja-egipcia": {
    href: "/blog/portal-institucional-biblioteca-digital-glebra",
    label: "Como estruturar uma biblioteca digital institucional",
  },
  "hidrolinfa-portugal": {
    href: "/blog/seo-internacional-site-portugal-hidrolinfa",
    label: "SEO internacional e sites em Portugal",
  },
  "kura-terapias-naturais": {
    href: "/blog/seo-local-site-primeira-presenca-digital-kura",
    label: "SEO local para empresas de serviços",
  },
  "uniao-fraternal": {
    href: "/blog/portal-institucional-formulario-qualificacao-uniao-fraternal",
    label: "Portais institucionais e formulários de qualificação",
  },
};
