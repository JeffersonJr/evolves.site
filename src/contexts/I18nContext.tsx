import React, { createContext, useContext, useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { localeFromPathname, type Locale } from "@/lib/i18n-urls";
import { useRegion } from "./RegionContext";

export type Language =
  "pt-BR" | "pt-PT" | "en-US" | "en-GB" | "en" | "es" | "fr" | "it";

export interface LanguageOption {
  code: Language;
  name: string;
  flag: string;
  short: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "pt-BR", name: "Português (Brasil)", flag: "🇧🇷", short: "PT-BR" },
  { code: "pt-PT", name: "Português (Portugal)", flag: "🇵🇹", short: "PT-PT" },
  { code: "en-US", name: "English (US)", flag: "🇺🇸", short: "EN-US" },
  { code: "en-GB", name: "English (UK)", flag: "🇬🇧", short: "EN-GB" },
  { code: "es", name: "Español", flag: "🇪🇸", short: "ES" },
  { code: "it", name: "Italiano", flag: "🇮🇹", short: "IT" },
];

export function localeToLanguage(locale: Locale): Language {
  switch (locale) {
    case "pt":
      return "pt-BR";
    case "pt-pt":
      return "pt-PT";
    case "en":
      return "en-US";
    case "en-gb":
      return "en-GB";
    case "es":
      return "es";
    case "it":
      return "it";
  }
}

export function languageToLocale(language: Language): Locale {
  if (language === "pt-BR") return "pt";
  if (language === "pt-PT") return "pt-pt";
  if (language === "en-US" || language === "en") return "en";
  if (language === "en-GB") return "en-gb";
  if (language === "es") return "es";
  if (language === "it") return "it";
  return "en";
}

function regionForLanguage(language: Language) {
  if (language === "pt-BR") return "BRL" as const;
  if (language === "en-US" || language === "en") return "USD" as const;
  return "EUR" as const;
}

export interface Translations {
  nav: {
    services: string;
    cases: string;
    infrastructure: string;
    pricing: string;
    about: string;
    contact: string;
    startProject: string;
    tagline: string;
    regionCurrency: string;
    language: string;
  };
  hero: {
    badge: string;
    headlinePart1: string;
    headlinePart2: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    microCopy: string;
    metric1Label: string;
    metric1Value: string;
    metric1Desc: string;
    metric2Label: string;
    metric2Value: string;
    metric2Desc: string;
    metric3Label: string;
    metric3Value: string;
    metric3Desc: string;
    metric4Label: string;
    metric4Value: string;
    metric4Desc: string;
  };
  cases: {
    eyebrow: string;
    title: string;
    description: string;
    featuredBadge: string;
    challengeTitle: string;
    solutionTitle: string;
    viewLive: string;
    readFullCase: string;
    viewAllCasesCta: string;
    transcontinentalTitle: string;
    transcontinentalDesc: string;
  };
  infrastructure: {
    eyebrow: string;
    titlePart1: string;
    titlePart2: string;
    description: string;
    p1Title: string;
    p1Desc: string;
    p1Item1: string;
    p1Item2: string;
    p1Item3: string;
    p1Metric: string;
    p2Title: string;
    p2Desc: string;
    p2Item1: string;
    p2Item2: string;
    p2Item3: string;
    p2Metric: string;
    p3Title: string;
    p3Desc: string;
    p3Item1: string;
    p3Item2: string;
    p3Item3: string;
    p3Metric: string;
    p4Title: string;
    p4Desc: string;
    specsCloud: string;
    specsCache: string;
    specsSecurity: string;
    specsBackups: string;
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    differential: string;
    viewDetails: string;
    moreSolutions: string;
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    stepPrefix: string;
    s1Title: string;
    s1Desc: string;
    s1Tag: string;
    s2Title: string;
    s2Desc: string;
    s2Tag: string;
    s3Title: string;
    s3Desc: string;
    s3Tag: string;
    s4Title: string;
    s4Desc: string;
    s4Tag: string;
  };
  pricing: {
    eyebrow: string;
    title: string;
    description: string;
    regionProposal: string;
    recommended: string;
    mostChosen: string;
    monthlyMaintenance: string;
    maintenanceBoxTitle: string;
    maintenanceBoxSubtitle: string;
    maintenanceSla: string;
    m1Title: string;
    m1Desc: string;
    m2Title: string;
    m2Desc: string;
    m3Title: string;
    m3Desc: string;
    m4Title: string;
    m4Desc: string;
    m5Title: string;
    m5Desc: string;
    m6Title: string;
    m6Desc: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    needHelp: string;
    chatWhatsapp: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    subjectLabel: string;
    messageLabel: string;
    submitButton: string;
    directContact: string;
  };
  footer: {
    preTitle: string;
    preHeadline: string;
    preSub: string;
    btnWhatsapp: string;
    btnEmail: string;
    brandDesc: string;
    systemStatus: string;
    navTitle: string;
    complianceTitle: string;
    opsTitle: string;
    opsDesc: string;
    countryPT: string;
    countryUK: string;
    countryBR: string;
    countryNZ: string;
    copyright: string;
    subCopyright: string;
  };
  assistant: {
    agentTitle: string;
    agentSub: string;
    restart: string;
    close: string;
    initialGreeting: string;
    services: string[];
    otherOptions: string[];
    whichClosest: string;
    tellInFewWords: string;
    howToCallYou: string;
    thanksExplaining: string;
    pleasedMeeting: string;
    channelsPrompt: string;
    continueWhatsapp: string;
    fillForm: string;
    placeholder: string;
    whatsappIntro: string;
  };
  exitModal: {
    eyebrow: string;
    headline: string;
    subtext: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submitBtn: string;
    dismissBtn: string;
  };
}

export const DICTIONARY: Record<Language, Translations> = {
  "pt-BR": {
    nav: {
      services: "Serviços",
      cases: "Cases de Sucesso",
      infrastructure: "Infraestrutura",
      pricing: "Planos",
      about: "Sobre",
      contact: "Contato",
      startProject: "Iniciar Projeto",
      tagline: "Digital Engineering",
      regionCurrency: "Região & Moeda",
      language: "Idioma",
    },
    hero: {
      badge:
        "Infraestrutura Ativa · Servidores Frankfurt & São Paulo · 99.99% Uptime",
      headlinePart1: "Engenharia digital sóbria.",
      headlinePart2: "Performance sem concessões.",
      subheadline:
        "Desenvolvemos plataformas institucionais, landing pages de alta conversão e infraestrutura em nuvem para marcas que exigem velocidade técnica, acabamento editorial e estabilidade global.",
      ctaPrimary: "Falar com Engenheiro",
      ctaSecondary: "Ver Projetos Entregues",
      microCopy:
        "Prazo de entrega ágil: 10 a 30 dias úteis · Sem templates prontos · Propriedade integral do código",
      metric1Label: "Velocidade",
      metric1Value: "< 1.0s",
      metric1Desc: "Tempo médio de carregamento global",
      metric2Label: "Qualidade",
      metric2Value: "100/100",
      metric2Desc: "Google Core Web Vitals auditados",
      metric3Label: "Disponibilidade",
      metric3Value: "99.99%",
      metric3Desc: "Uptime em Cloud dedicada com CDN",
      metric4Label: "Arquitetura",
      metric4Value: "Zero",
      metric4Desc: "Dependência de plugins ou temas lentos",
    },
    cases: {
      eyebrow: "Cases de Sucesso Internacionais",
      title: "Projetados para competir em mercados exigentes.",
      description:
        "Projetos reais com métricas auditadas, arquitetura dedicada e resultados mensuráveis de negócio.",
      featuredBadge: "Case de Destaque",
      challengeTitle: "O Desafio",
      solutionTitle: "A Solução de Engenharia",
      viewLive: "Ver Projeto ao Vivo",
      readFullCase: "Ler estudo completo",
      viewAllCasesCta: "Ver Todos os Cases de Sucesso",
      transcontinentalTitle: "Presença Transcontinental",
      transcontinentalDesc:
        "Projetos ativos e entregues em múltiplos fusos horários:",
    },
    infrastructure: {
      eyebrow: "Infraestrutura & Engenharia",
      titlePart1: "O rigor de um estúdio de engenharia.",
      titlePart2: "Sem os atalhos de agências convencionais.",
      description:
        "Construímos a presença digital da sua marca como um ativo de software durável, rápido e seguro.",
      p1Title: "01. Velocidade Extrema & Borda",
      p1Desc:
        "Páginas lentas reduzem faturamento e penalizam o SEO. Implementamos arquitetura Cloud com caching em memória (Redis/LiteSpeed) e distribuição via CDN global com nós em Lisboa, Londres, Frankfurt e São Paulo.",
      p1Item1: "Google Core Web Vitals 100% auditados",
      p1Item2: "Cloudflare CDN com HTTP/3 e TLS 1.3",
      p1Item3: "Compressão Brotli e imagens WebP nativas",
      p1Metric: "Métrica: Tempo de carregamento < 1.0s",
      p2Title: "02. Design Editorial & Conversão",
      p2Desc:
        "Não utilizamos modelos genéricos nem construtores visuais inchados. Cada layout é desenhado sob medida, com tipografia de alta precisão e hierarquia visual focada na tomada de decisão de clientes corporativos.",
      p2Item1: "Identidade visual sóbria e moderna",
      p2Item2: "Grid matemático responsivo em todos os devices",
      p2Item3: "Fluxos diretos para WhatsApp e agendamentos",
      p2Metric: "Métrica: +40% de conversão média em formulários",
      p3Title: "03. Engenharia Assistida por IA",
      p3Desc:
        "Incorporamos IA na fase de prototipagem, análise estática de código e testes automatizados. Isso reduz o ciclo de entrega em até 60%, permitindo lançar produtos de alta engenharia com custo competitivo.",
      p3Item1: "Prazo de entrega ágil: 10 a 30 dias úteis",
      p3Item2: "Código limpo, sustentável e auditável",
      p3Item3: "Conformidade estrita com RGPD (Europa) e LGPD (Brasil)",
      p3Metric: "Métrica: Redução de 60% no tempo de time-to-market",
      p4Title: "Suporte e monitoramento",
      p4Desc:
        "Monitoramento, backups automáticos e suporte técnico conforme o escopo e nível de serviço contratados.",
      specsCloud: "Hostinger Cloud Dedicada",
      specsCache: "LiteSpeed & Redis Caching",
      specsSecurity: "Cloudflare Edge Security & SSL",
      specsBackups: "Backups Automáticos Diários",
    },
    services: {
      eyebrow: "Serviços Estratégicos",
      title: "Soluções digitais de alta performance",
      description:
        "Combinamos engenharia de vanguarda, acabamento de UX/UI refinado e infraestrutura em nuvem.",
      differential:
        "Nosso diferencial: mais de 8 anos de experiência prática em engenharia web e design de produtos.",
      viewDetails: "Ver detalhes do serviço",
      moreSolutions: "Mais soluções:",
    },
    process: {
      eyebrow: "Fluxo de Execução",
      title: "Da concepção ao lançamento em 4 etapas lineares.",
      description:
        "Metodologia ágil, entregas pontuais e validação contínua sem reuniões improdutivas.",
      stepPrefix: "Etapa",
      s1Title: "01. Briefing & Escopo Técnico",
      s1Desc:
        "Alinhamos objetivos, público, referências visuais e requisitos num formulário estruturado e uma sessão rápida de alinhamento. Escopo fechado com cronograma e preço fixos.",
      s1Tag: "Alinhamento",
      s2Title: "02. Protótipo & Design Editorial",
      s2Desc:
        "Criamos a identidade visual e o layout de todas as telas com acabamento de alto padrão. Sua equipe aprova a experiência visual antes de qualquer linha de código de produção.",
      s2Tag: "Validação",
      s3Title: "03. Engenharia & Performance",
      s3Desc:
        "Construímos a aplicação com código limpo e renderização rápida. Aplicamos otimizações para Core Web Vitals, implementamos SEO técnico e testamos em múltiplos dispositivos.",
      s3Tag: "Construção",
      s4Title: "04. Go-Live & Suporte Contínuo",
      s4Desc:
        "Migração de DNS com zero downtime, ativação de certificados SSL e entrega das chaves da aplicação. O site entra no ar sob a guarda contínua da nossa infraestrutura.",
      s4Tag: "Lançamento",
    },
    pricing: {
      eyebrow: "Planos & Investimento Transparente",
      title: "Engenharia de alto padrão com preços transparentes.",
      description:
        "Sem custos ocultos. Escopo fechado, cronograma acordado e suporte contínuo de infraestrutura.",
      regionProposal: "Região da Proposta:",
      recommended: "Recomendado",
      mostChosen: "Mais Escolhido",
      monthlyMaintenance: "(hospedagem & manutenção Cloud)",
      maintenanceBoxTitle:
        "O que está rigorosamente incluso na sua manutenção recorrente:",
      maintenanceBoxSubtitle:
        "Zero preocupação operacional para a sua equipe. O seu ativo digital monitorado 24 horas por dia.",
      maintenanceSla: "SLA de Resposta Rápida",
      m1Title: "Hospedagem Cloud Dedicada",
      m1Desc:
        "Ambiente isolado de alta performance com LiteSpeed e cache em memória Redis.",
      m2Title: "Backups Automáticos Diários",
      m2Desc:
        "Cópias de segurança completas retidas em servidores seguros com restauração instantânea.",
      m3Title: "Segurança & Certificado SSL",
      m3Desc:
        "Criptografia HTTPS nativa e escudo contra ataques DDoS via Cloudflare.",
      m4Title: "Atualizações de Segurança",
      m4Desc:
        "Patches contínuos de código e bibliotecas para prevenir vulnerabilidades.",
      m5Title: "Pequenas Alterações Mensais",
      m5Desc:
        "Ajustes de textos, telefones, fotografias e publicação de comunicados inclusos.",
      m6Title: "Monitoração Contínua de Uptime",
      m6Desc:
        "Vigilância ativa de estabilidade com intervenção proativa em qualquer incidente.",
    },
    faq: {
      eyebrow: "Transparência & Contratos",
      title: "Perguntas Frequentes",
      description:
        "Respostas diretas sobre governança, prazos, faturamento e propriedade técnica.",
      needHelp: "Ficou com alguma dúvida técnica ou jurídica?",
      chatWhatsapp: "Converse diretamente pelo WhatsApp →",
    },
    contact: {
      eyebrow: "Contato Direto",
      title: "Vamos construir o seu próximo produto.",
      description:
        "Preencha os campos abaixo para receber um diagnóstico preliminar ou proposta técnica detalhada.",
      nameLabel: "Seu nome",
      emailLabel: "Seu e-mail profissional",
      phoneLabel: "WhatsApp ou telefone",
      subjectLabel: "Tipo de projeto",
      messageLabel: "Conte um pouco sobre as suas metas",
      submitButton: "Enviar Proposta",
      directContact: "Ou se preferir, fale imediatamente no WhatsApp:",
    },
    footer: {
      preTitle: "Próximo Passo",
      preHeadline:
        "Pronto para posicionar a sua marca no padrão global da web?",
      preSub:
        "Converse diretamente com os nossos engenheiros de software. Estruturamos uma proposta técnica detalhada com escopo, prazo e preço fixo em até 24 horas úteis.",
      btnWhatsapp: "Falar via WhatsApp Comercial",
      btnEmail: "contato@evolvestecnologia.com.br",
      brandDesc:
        "Estúdio de engenharia digital e arquitetura de software para a web moderna. Projetos corporativos e presença digital de alta conversão no Brasil e na Europa.",
      systemStatus: "Todos os sistemas 100% operacionais",
      navTitle: "Navegação",
      complianceTitle: "Conformidade",
      opsTitle: "Operação",
      opsDesc: "Atendimento remoto assíncrono em múltiplos fusos.",
      countryPT: "Portugal",
      countryUK: "Reino Unido",
      countryBR: "Brasil",
      countryNZ: "Nova Zelândia",
      copyright: "© 2026 Evolves Tecnologia. Todos os direitos reservados.",
      subCopyright:
        "Desenvolvido com precisão editorial e engenharia de software.",
    },
    assistant: {
      agentTitle: "Evo",
      agentSub: "Agente da Evolves",
      restart: "Reiniciar",
      close: "Fechar conversa",
      initialGreeting:
        "Olá, meu nome é Evo, agente da Evolves. O que você busca para o seu negócio?",
      services: [
        "Sites Inteligentes",
        "Sistemas Customizados",
        "Consultoria UX/UI",
        "Hospedagem & Performance",
        "Branding & Design",
        "Outro",
      ],
      otherOptions: [
        "SEO e crescimento digital",
        "Integrações e automações",
        "Estratégia e consultoria digital",
        "Ainda estou definindo o que preciso",
        "Tenho outra ideia",
      ],
      whichClosest:
        "Tudo bem. Qual dessas opções chega mais perto do que você precisa?",
      tellInFewWords: "Conte em poucas palavras o que você tem em mente.",
      howToCallYou: "Legal. Como posso chamar você?",
      thanksExplaining: "Obrigado por explicar. Como posso chamar você?",
      pleasedMeeting: "Prazer",
      channelsPrompt: "Quer continuar pelo WhatsApp ou preencher o formulário?",
      continueWhatsapp: "Continuar pelo WhatsApp",
      fillForm: "Preencher Formulário",
      placeholder: "Digite a sua resposta...",
      whatsappIntro: "Olá! Vim pelo site da Evolves e conversei com a Evo.",
    },
    exitModal: {
      eyebrow: "Antes de ir",
      headline: "Seu projeto merece uma proposta real.",
      subtext:
        "Deixe seu contato e um engenheiro da Evolves retorna em até 24 horas com uma proposta técnica sem custo.",
      namePlaceholder: "Seu nome",
      emailPlaceholder: "seu@email.com",
      messagePlaceholder: "Descreva brevemente o projeto ou a dúvida...",
      submitBtn: "Enviar pelo WhatsApp",
      dismissBtn: "Continuar navegando",
    },
  },
  "pt-PT": {
    nav: {
      services: "Serviços",
      cases: "Cases de Sucesso",
      infrastructure: "Infraestrutura",
      pricing: "Planos",
      about: "Sobre",
      contact: "Contactos",
      startProject: "Iniciar Projeto",
      tagline: "Engenharia Digital",
      regionCurrency: "Região & Moeda",
      language: "Idioma",
    },
    hero: {
      badge:
        "Infraestrutura Ativa · Servidores Frankfurt & São Paulo · 99.99% Uptime",
      headlinePart1: "Engenharia digital sóbria.",
      headlinePart2: "Performance sem concessões.",
      subheadline:
        "Desenvolvemos plataformas institucionais, landing pages de alta conversão e infraestrutura em nuvem para marcas que exigem velocidade técnica, acabamento editorial e estabilidade global.",
      ctaPrimary: "Falar com Engenheiro",
      ctaSecondary: "Ver Projetos Entregues",
      microCopy:
        "Prazo de entrega ágil: 10 a 30 dias úteis · Sem modelos pré-fabricados · Propriedade integral do código",
      metric1Label: "Velocidade",
      metric1Value: "< 1.0s",
      metric1Desc: "Tempo médio de carregamento na Europa",
      metric2Label: "Qualidade",
      metric2Value: "100/100",
      metric2Desc: "Google Core Web Vitals auditados",
      metric3Label: "Disponibilidade",
      metric3Value: "99.99%",
      metric3Desc: "Uptime em Nuvem dedicada com CDN",
      metric4Label: "Arquitetura",
      metric4Value: "Zero",
      metric4Desc: "Dependência de plugins ou temas pesados",
    },
    cases: {
      eyebrow: "Cases de Sucesso Internacionais",
      title: "Concebidos para competir em mercados exigentes.",
      description:
        "Projetos reais com métricas auditadas, arquitetura dedicada e resultados mensuráveis de negócio.",
      featuredBadge: "Caso de Destaque",
      challengeTitle: "O Desafio",
      solutionTitle: "A Solução de Engenharia",
      viewLive: "Ver Projeto ao Vivo",
      readFullCase: "Ler estudo completo",
      viewAllCasesCta: "Ver Todos os Cases de Sucesso",
      transcontinentalTitle: "Presença Transcontinental",
      transcontinentalDesc:
        "Projetos ativos e entregues em múltiplos fusos horários:",
    },
    infrastructure: {
      eyebrow: "Infraestrutura & Engenharia",
      titlePart1: "O rigor de um estúdio de engenharia.",
      titlePart2: "Sem os atalhos de agências convencionais.",
      description:
        "Construímos a presença digital da sua marca como um ativo de software durável, veloz e seguro.",
      p1Title: "01. Velocidade Extrema & Borda",
      p1Desc:
        "Páginas lentas reduzem faturação e penalizam o SEO. Implementamos arquitetura Cloud com caching em memória (Redis/LiteSpeed) e CDN com nós em Lisboa, Londres e Frankfurt.",
      p1Item1: "Google Core Web Vitals 100% auditados",
      p1Item2: "Cloudflare CDN com HTTP/3 e TLS 1.3",
      p1Item3: "Compressão Brotli e imagens WebP nativas",
      p1Metric: "Métrica: Tempo de carregamento < 1.0s",
      p2Title: "02. Design Editorial & Conversão",
      p2Desc:
        "Não utilizamos modelos genéricos nem construtores visuais pesados. Cada layout é desenhado à medida, com tipografia de alta precisão e hierarquia visual focada na tomada de decisão corporativa.",
      p2Item1: "Identidade visual sóbria e contemporânea",
      p2Item2: "Grelha matemática responsiva em todos os ecrãs",
      p2Item3: "Fluxos diretos para WhatsApp e agendamentos",
      p2Metric: "Métrica: +40% de conversão média em formulários",
      p3Title: "03. Engenharia Assistida por IA",
      p3Desc:
        "Incorporamos IA na fase de prototipagem, análise estática de código e testes automatizados. Isto reduz o ciclo de entrega em até 60%, permitindo lançar produtos com rigor e custo competitivo.",
      p3Item1: "Prazo de entrega ágil: 10 a 30 dias úteis",
      p3Item2: "Código limpo, sustentável e auditável",
      p3Item3: "Conformidade estrita com o RGPD (Europa)",
      p3Metric: "Métrica: Redução de 60% no tempo de time-to-market",
      p4Title: "Suporte e monitorização",
      p4Desc:
        "Monitorização, cópias de segurança automáticas e apoio técnico de acordo com o âmbito e nível de serviço contratados.",
      specsCloud: "Hostinger Cloud Dedicada",
      specsCache: "LiteSpeed & Redis Caching",
      specsSecurity: "Cloudflare Edge Security & SSL",
      specsBackups: "Cópias de Segurança Diárias",
    },
    services: {
      eyebrow: "Serviços Especializados",
      title: "Soluções digitais de alta performance",
      description:
        "Aliamos engenharia moderna, acabamento de UX/UI refinado e infraestrutura Cloud.",
      differential:
        "O nosso diferencial: mais de 8 anos de experiência prática em engenharia web e design de produtos.",
      viewDetails: "Ver detalhes do serviço",
      moreSolutions: "Mais soluções:",
    },
    process: {
      eyebrow: "Fluxo de Execução",
      title: "Da conceção ao lançamento em 4 etapas lineares.",
      description:
        "Metodologia ágil, entregas pontuais e validação contínua sem reuniões improdutivas.",
      stepPrefix: "Etapa",
      s1Title: "01. Briefing & Escopo Técnico",
      s1Desc:
        "Alinhamos objetivos, público, referências visuais e requisitos num formulário estruturado e uma sessão rápida de alinhamento. Escopo fechado com cronograma e preço fixos.",
      s1Tag: "Alinhamento",
      s2Title: "02. Protótipo & Design Editorial",
      s2Desc:
        "Criamos a identidade visual e o layout de todos os ecrãs com acabamento de alto padrão. A sua equipa aprova a experiência visual antes de qualquer linha de código de produção.",
      s2Tag: "Validação",
      s3Title: "03. Engenharia & Performance",
      s3Desc:
        "Construímos a aplicação com código limpo e renderização rápida. Aplicamos otimizações para Core Web Vitals, implementamos SEO técnico e testamos em múltiplos dispositivos.",
      s3Tag: "Construção",
      s4Title: "04. Go-Live & Suporte Contínuo",
      s4Desc:
        "Migração de DNS sem tempo de inatividade, ativação de certificados SSL e entrega das chaves da aplicação. O site entra no ar sob a guarda contínua da nossa infraestrutura.",
      s4Tag: "Lançamento",
    },
    pricing: {
      eyebrow: "Planos & Investimento Transparente",
      title: "Engenharia de alto padrão com preços transparentes.",
      description:
        "Sem custos ocultos. Escopo fechado, cronograma acordado e suporte contínuo de infraestrutura.",
      regionProposal: "Região da Proposta:",
      recommended: "Recomendado",
      mostChosen: "Mais Escolhido",
      monthlyMaintenance: "(alojamento & manutenção Cloud)",
      maintenanceBoxTitle:
        "O que está rigorosamente incluído na sua manutenção recorrente:",
      maintenanceBoxSubtitle:
        "Zero preocupação operacional para a sua equipa. O seu ativo digital monitorizado 24 horas por dia.",
      maintenanceSla: "SLA de Resposta Rápida",
      m1Title: "Alojamento Cloud Dedicado",
      m1Desc:
        "Ambiente isolado de alta performance com LiteSpeed e cache em memória Redis.",
      m2Title: "Cópias de Segurança Diárias",
      m2Desc:
        "Cópias de segurança completas guardadas em servidores seguros com restauro imediato.",
      m3Title: "Segurança & Certificado SSL",
      m3Desc:
        "Cifragem HTTPS nativa e escudo contra ataques DDoS via Cloudflare.",
      m4Title: "Atualizações de Segurança",
      m4Desc:
        "Patches contínuos de código e bibliotecas para prevenir vulnerabilidades.",
      m5Title: "Pequenas Alterações Mensais",
      m5Desc:
        "Ajustes de textos, telefones, fotografias e publicação de comunicados incluídos.",
      m6Title: "Monitorização Contínua de Uptime",
      m6Desc:
        "Vigilância ativa de estabilidade com intervenção proativa em qualquer incidente.",
    },
    faq: {
      eyebrow: "Transparência & Contratos",
      title: "Perguntas Frequentes",
      description:
        "Respostas diretas sobre governação, prazos, faturação e propriedade técnica.",
      needHelp: "Ficou com alguma dúvida técnica ou jurídica?",
      chatWhatsapp: "Converse diretamente pelo WhatsApp →",
    },
    contact: {
      eyebrow: "Contacto Direto",
      title: "Vamos construir o seu próximo produto.",
      description:
        "Preencha os campos abaixo para receber um diagnóstico preliminar ou proposta técnica detalhada.",
      nameLabel: "O seu nome",
      emailLabel: "O seu e-mail profissional",
      phoneLabel: "WhatsApp ou telefone",
      subjectLabel: "Tipo de projeto",
      messageLabel: "Conte-nos um pouco sobre as suas metas",
      submitButton: "Enviar Proposta",
      directContact: "Ou se preferir, fale de imediato pelo WhatsApp:",
    },
    footer: {
      preTitle: "Próximo Passo",
      preHeadline:
        "Pronto para posicionar a sua marca no padrão global da web?",
      preSub:
        "Converse diretamente com os nossos engenheiros de software. Estruturamos uma proposta técnica detalhada com escopo, prazo e preço fixo em até 24 horas úteis.",
      btnWhatsapp: "Falar via WhatsApp Comercial",
      btnEmail: "contato@evolvestecnologia.com.br",
      brandDesc:
        "Estúdio de engenharia digital e arquitetura de software para a web moderna. Projetos corporativos e presença digital de alta conversão na Europa e no Brasil.",
      systemStatus: "Todos os sistemas 100% operacionais",
      navTitle: "Navegação",
      complianceTitle: "Conformidade",
      opsTitle: "Operação",
      opsDesc: "Atendimento remoto assíncrono em múltiplos fusos horários.",
      countryPT: "Portugal",
      countryUK: "Reino Unido",
      countryBR: "Brasil",
      countryNZ: "Nova Zelândia",
      copyright: "© 2026 Evolves Tecnologia. Todos os direitos reservados.",
      subCopyright:
        "Desenvolvido com precisão editorial e engenharia de software.",
    },
    assistant: {
      agentTitle: "Evo",
      agentSub: "Agente da Evolves",
      restart: "Reiniciar",
      close: "Fechar conversa",
      initialGreeting:
        "Olá, o meu nome é Evo, assistente da Evolves. O que procura para a sua empresa?",
      services: [
        "Websites Inteligentes",
        "Sistemas por Medida",
        "Consultoria de UX/UI",
        "Alojamento & Performance",
        "Branding & Design",
        "Outro",
      ],
      otherOptions: [
        "SEO e crescimento digital",
        "Integrações e automações",
        "Estratégia e consultoria digital",
        "Ainda a definir requisitos",
        "Tenho outra ideia",
      ],
      whichClosest:
        "Muito bem. Qual destas opções mais se aproxima do que necessita?",
      tellInFewWords: "Descreva em poucas palavras o que tem em mente.",
      howToCallYou: "Excelente. Como posso tratar-lhe?",
      thanksExplaining: "Obrigado pela explicação. Como posso tratar-lhe?",
      pleasedMeeting: "Muito gosto",
      channelsPrompt:
        "Deseja continuar pelo WhatsApp ou preencher o formulário?",
      continueWhatsapp: "Continuar pelo WhatsApp",
      fillForm: "Preencher Formulário",
      placeholder: "Escreva a sua resposta...",
      whatsappIntro:
        "Olá! Vim através do website da Evolves e estive a conversar com a Evo.",
    },
    exitModal: {
      eyebrow: "Antes de sair",
      headline: "O seu projeto merece uma proposta real.",
      subtext:
        "Deixe o seu contacto e um engenheiro da Evolves responde em até 24 horas com uma proposta técnica sem custo.",
      namePlaceholder: "O seu nome",
      emailPlaceholder: "o-seu@email.com",
      messagePlaceholder: "Descreva brevemente o projeto ou a questão...",
      submitBtn: "Enviar pelo WhatsApp",
      dismissBtn: "Continuar a navegar",
    },
  },
  "en-US": {
    nav: {
      services: "Services",
      cases: "Success Stories",
      infrastructure: "Infrastructure",
      pricing: "Pricing",
      about: "About",
      contact: "Contact",
      startProject: "Start Project",
      tagline: "Digital Engineering",
      regionCurrency: "Region & Currency",
      language: "Language",
    },
    hero: {
      badge:
        "Active Infrastructure · Frankfurt & São Paulo Nodes · 99.99% Uptime",
      headlinePart1: "Sober digital engineering.",
      headlinePart2: "Uncompromising performance.",
      subheadline:
        "We engineer high-performance platforms, high-converting landing pages, and cloud infrastructure for brands demanding technical speed, editorial finish, and global stability.",
      ctaPrimary: "Talk to an Engineer",
      ctaSecondary: "View Delivered Work",
      microCopy:
        "Agile delivery: 10 to 30 business days · Zero generic templates · 100% Code Ownership",
      metric1Label: "Speed",
      metric1Value: "< 1.0s",
      metric1Desc: "Average global load time",
      metric2Label: "Quality",
      metric2Value: "100/100",
      metric2Desc: "Audited Google Core Web Vitals",
      metric3Label: "Availability",
      metric3Value: "99.99%",
      metric3Desc: "Dedicated Cloud uptime with global CDN",
      metric4Label: "Architecture",
      metric4Value: "Zero",
      metric4Desc: "Bloated plugin or theme dependencies",
    },
    cases: {
      eyebrow: "International Success Stories",
      title: "Engineered to compete in demanding markets.",
      description:
        "Real production projects with audited metrics, dedicated architecture, and measurable business ROI.",
      featuredBadge: "Featured Case Study",
      challengeTitle: "The Challenge",
      solutionTitle: "The Engineering Solution",
      viewLive: "View Live Application",
      readFullCase: "Read full study",
      viewAllCasesCta: "Explore All Success Stories",
      transcontinentalTitle: "Transcontinental Operations",
      transcontinentalDesc:
        "Active clients and deployments across multiple timezones:",
    },
    infrastructure: {
      eyebrow: "Infrastructure & Engineering",
      titlePart1: "The discipline of a software studio.",
      titlePart2: "Without the shortcuts of legacy agencies.",
      description:
        "We build your brand's digital presence as a durable, fast, and secure software asset.",
      p1Title: "01. Extreme Speed & Edge Optimization",
      p1Desc:
        "Slow pages degrade conversion and hurt search ranking. We deploy on dedicated Cloud nodes with in-memory caching (LiteSpeed/Redis) and global CDN distribution across Lisbon, London, Frankfurt, and São Paulo.",
      p1Item1: "100% Green Google Core Web Vitals",
      p1Item2: "Cloudflare Enterprise CDN with HTTP/3 & TLS 1.3",
      p1Item3: "Brotli compression and modern WebP assets",
      p1Metric: "Benchmark: Average page load < 1.0s",
      p2Title: "02. Editorial Design & Conversion",
      p2Desc:
        "We never use marketplace themes or bulky visual page-builders. Every layout is mathematically structured, featuring refined typography and clear visual hierarchy optimized for corporate decision-makers.",
      p2Item1: "Modern, sober editorial design identity",
      p2Item2: "Responsive 8pt grid across all form factors",
      p2Item3: "Frictionless direct conversion funnels",
      p2Metric: "Benchmark: +40% average lead form conversion",
      p3Title: "03. AI-Assisted Engineering Pipeline",
      p3Desc:
        "We leverage AI throughout prototyping, automated testing, and static analysis. This slashes turnaround by up to 60%, delivering enterprise-grade software on strict deadlines and competitive pricing.",
      p3Item1: "Agile delivery: 10 to 30 business days",
      p3Item2: "Clean, auditable, and maintainable codebase",
      p3Item3: "Strict GDPR (Europe) and LGPD (Brazil) compliance",
      p3Metric: "Benchmark: 60% faster time-to-market",
      p4Title: "Support and monitoring",
      p4Desc:
        "Monitoring, automated backups and technical support according to the agreed scope and service level.",
      specsCloud: "Dedicated Hostinger Cloud",
      specsCache: "LiteSpeed & Redis Caching",
      specsSecurity: "Cloudflare Edge Security & SSL",
      specsBackups: "Automated Daily Backups",
    },
    services: {
      eyebrow: "Core Services",
      title: "High-performance digital solutions",
      description:
        "Combining cutting-edge web engineering, editorial UI/UX polish, and dedicated cloud hosting.",
      differential:
        "Our edge: 8+ years of hands-on software engineering and digital product design.",
      viewDetails: "View service details",
      moreSolutions: "More capabilities:",
    },
    process: {
      eyebrow: "Execution Roadmap",
      title: "From initial briefing to live launch in 4 linear steps.",
      description:
        "Agile methodology, guaranteed deadlines, and continuous validation with zero unproductive meetings.",
      stepPrefix: "Step",
      s1Title: "01. Technical Briefing & Scope",
      s1Desc:
        "We define core business goals, target audience, visual references, and integration needs in a structured format. Fixed scope, fixed deadline, and fixed pricing.",
      s1Tag: "Alignment",
      s2Title: "02. Prototype & Editorial Design",
      s2Desc:
        "We craft custom typography and UI mockups for all viewports. Your team reviews and approves the full design before any production code is written.",
      s2Tag: "Validation",
      s3Title: "03. Engineering & Performance",
      s3Desc:
        "We engineer the application with lean code and instant rendering. Deep Core Web Vitals optimization, technical SEO structure, and cross-browser QA.",
      s3Tag: "Build",
      s4Title: "04. Go-Live & Managed Cloud",
      s4Desc:
        "Zero-downtime DNS transition, SSL certificate deployment, form validation, and credential handover. Your platform launches backed by 24/7 cloud surveillance.",
      s4Tag: "Launch",
    },
    pricing: {
      eyebrow: "Transparent Pricing & Plans",
      title: "High-end engineering with crystal-clear pricing.",
      description:
        "Zero hidden fees. Fixed deliverables, agreed turnaround, and continuous managed cloud care.",
      regionProposal: "Proposal Region:",
      recommended: "Recommended",
      mostChosen: "Most Popular",
      monthlyMaintenance: "(managed Cloud hosting & updates)",
      maintenanceBoxTitle:
        "What is strictly included in your monthly managed plan:",
      maintenanceBoxSubtitle:
        "Zero operational headache for your team. Your digital assets continuously guarded 24/7.",
      maintenanceSla: "Priority SLA Support",
      m1Title: "Dedicated Cloud Hosting",
      m1Desc:
        "High-throughput isolated environment with LiteSpeed and Redis in-memory cache.",
      m2Title: "Automated Daily Backups",
      m2Desc:
        "Full daily snapshots stored on offsite encrypted servers with one-click restoration.",
      m3Title: "SSL & Edge Security",
      m3Desc:
        "Native HTTPS encryption and enterprise-grade anti-DDoS shielding via Cloudflare.",
      m4Title: "Security & Dependency Updates",
      m4Desc:
        "Regular kernel, library, and framework patches to prevent emerging vulnerabilities.",
      m5Title: "Monthly Content Alterations",
      m5Desc:
        "Text edits, phone updates, photo replacements, and banner publications included.",
      m6Title: "Continuous Uptime Monitoring",
      m6Desc:
        "Active health-checks with immediate proactive intervention upon any anomaly.",
    },
    faq: {
      eyebrow: "Governance & Transparency",
      title: "Frequently Asked Questions",
      description:
        "Straightforward answers about global operations, payment methods, IP ownership, and deadlines.",
      needHelp: "Have a specific technical or legal question?",
      chatWhatsapp: "Talk directly to an engineer via WhatsApp →",
    },
    contact: {
      eyebrow: "Direct Contact",
      title: "Let's engineer your next digital platform.",
      description:
        "Fill out the fields below to receive a preliminary technical roadmap and itemized proposal.",
      nameLabel: "Your name",
      emailLabel: "Corporate email address",
      phoneLabel: "Phone or WhatsApp number",
      subjectLabel: "Project scope",
      messageLabel: "Tell us about your objectives and timeframe",
      submitButton: "Request Proposal",
      directContact: "Or reach out instantly via WhatsApp:",
    },
    footer: {
      preTitle: "Next Step",
      preHeadline: "Ready to elevate your brand to the global web benchmark?",
      preSub:
        "Speak directly with our senior software engineers. We deliver an itemized technical proposal with fixed scope, timeline, and pricing within 24 business hours.",
      btnWhatsapp: "Chat via Commercial WhatsApp",
      btnEmail: "contato@evolvestecnologia.com.br",
      brandDesc:
        "Digital engineering and software studio for the modern web. Corporate platforms and high-converting web applications across Europe and the Americas.",
      systemStatus: "All systems 100% operational",
      navTitle: "Navigation",
      complianceTitle: "Compliance",
      opsTitle: "Operations",
      opsDesc: "Asynchronous remote collaboration across global timezones.",
      countryPT: "Portugal",
      countryUK: "United Kingdom",
      countryBR: "Brazil",
      countryNZ: "New Zealand",
      copyright: "© 2026 Evolves Tecnologia. All rights reserved.",
      subCopyright:
        "Engineered with editorial precision and software craftsmanship.",
    },
    assistant: {
      agentTitle: "Evo",
      agentSub: "Evolves AI Agent",
      restart: "Restart",
      close: "Close conversation",
      initialGreeting:
        "Hello! My name is Evo from Evolves. What are you looking to build for your business?",
      services: [
        "High-Converting Websites",
        "Custom Software & Systems",
        "UX/UI Design Consulting",
        "Managed Cloud Hosting",
        "Branding & Visual Identity",
        "Other",
      ],
      otherOptions: [
        "SEO & Organic Growth",
        "Integrations & Automations",
        "Digital Strategy & Advisory",
        "Still defining my scope",
        "I have a unique idea",
      ],
      whichClosest:
        "Got it. Which of these comes closest to what you have in mind?",
      tellInFewWords: "Briefly describe your idea or vision.",
      howToCallYou: "Great. What is your name?",
      thanksExplaining: "Thank you for sharing. How may I address you?",
      pleasedMeeting: "Pleasure to meet you",
      channelsPrompt:
        "Would you like to connect on WhatsApp or send a message via our form?",
      continueWhatsapp: "Continue on WhatsApp",
      fillForm: "Fill Contact Form",
      placeholder: "Type your response...",
      whatsappIntro:
        "Hello! I reached out via Evolves website and chatted with Evo.",
    },
    exitModal: {
      eyebrow: "Before you leave",
      headline: "Your project deserves a real proposal.",
      subtext:
        "Leave your contact details and an Evolves engineer will get back to you within 24 hours with a free technical proposal.",
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Briefly describe your project or question...",
      submitBtn: "Send via WhatsApp",
      dismissBtn: "Continue browsing",
    },
  },
  "en-GB": {
    nav: {
      services: "Services",
      cases: "Success Stories",
      infrastructure: "Infrastructure",
      pricing: "Pricing",
      about: "About",
      contact: "Contact",
      startProject: "Start Project",
      tagline: "Digital Engineering",
      regionCurrency: "Region & Currency",
      language: "Language",
    },
    hero: {
      badge:
        "Active Infrastructure · Frankfurt & São Paulo Nodes · 99.99% Uptime",
      headlinePart1: "Sober digital engineering.",
      headlinePart2: "Uncompromising performance.",
      subheadline:
        "We engineer high-performance platforms, high-converting landing pages, and cloud infrastructure for brands demanding technical speed, editorial finish, and global stability.",
      ctaPrimary: "Talk to an Engineer",
      ctaSecondary: "View Delivered Work",
      microCopy:
        "Agile delivery: 10 to 30 business days · Zero generic templates · 100% Code Ownership",
      metric1Label: "Speed",
      metric1Value: "< 1.0s",
      metric1Desc: "Average global load time",
      metric2Label: "Quality",
      metric2Value: "100/100",
      metric2Desc: "Audited Google Core Web Vitals",
      metric3Label: "Availability",
      metric3Value: "99.99%",
      metric3Desc: "Dedicated Cloud uptime with global CDN",
      metric4Label: "Architecture",
      metric4Value: "Zero",
      metric4Desc: "Bloated plugin or theme dependencies",
    },
    cases: {
      eyebrow: "International Success Stories",
      title: "Engineered to compete in demanding markets.",
      description:
        "Real production projects with audited metrics, dedicated architecture, and measurable business ROI.",
      featuredBadge: "Featured Case Study",
      challengeTitle: "The Challenge",
      solutionTitle: "The Engineering Solution",
      viewLive: "View Live Application",
      readFullCase: "Read full study",
      viewAllCasesCta: "Explore All Success Stories",
      transcontinentalTitle: "Transcontinental Operations",
      transcontinentalDesc:
        "Active clients and deployments across multiple timezones:",
    },
    infrastructure: {
      eyebrow: "Infrastructure & Engineering",
      titlePart1: "The discipline of a software studio.",
      titlePart2: "Without the shortcuts of legacy agencies.",
      description:
        "We build your brand's digital presence as a durable, fast, and secure software asset.",
      p1Title: "01. Extreme Speed & Edge Optimisation",
      p1Desc:
        "Slow pages degrade conversion and hurt search ranking. We deploy on dedicated Cloud nodes with in-memory caching (LiteSpeed/Redis) and global CDN distribution across Lisbon, London, Frankfurt, and São Paulo.",
      p1Item1: "100% Green Google Core Web Vitals",
      p1Item2: "Cloudflare Enterprise CDN with HTTP/3 & TLS 1.3",
      p1Item3: "Brotli compression and modern WebP assets",
      p1Metric: "Benchmark: Average page load < 1.0s",
      p2Title: "02. Editorial Design & Conversion",
      p2Desc:
        "We never use marketplace themes or bulky visual page-builders. Every layout is mathematically structured, featuring refined typography and clear visual hierarchy optimised for corporate decision-makers.",
      p2Item1: "Modern, sober editorial design identity",
      p2Item2: "Responsive 8pt grid across all form factors",
      p2Item3: "Frictionless direct conversion funnels",
      p2Metric: "Benchmark: +40% average lead form conversion",
      p3Title: "03. AI-Assisted Engineering Pipeline",
      p3Desc:
        "We leverage AI throughout prototyping, automated testing, and static analysis. This slashes turnaround by up to 60%, delivering enterprise-grade software on strict deadlines and competitive pricing.",
      p3Item1: "Agile delivery: 10 to 30 business days",
      p3Item2: "Clean, auditable, and maintainable codebase",
      p3Item3: "Strict GDPR (Europe) and LGPD (Brazil) compliance",
      p3Metric: "Benchmark: 60% faster time-to-market",
      p4Title: "Support and monitoring",
      p4Desc:
        "Monitoring, automated backups and technical support according to the agreed scope and service level.",
      specsCloud: "Dedicated Hostinger Cloud",
      specsCache: "LiteSpeed & Redis Caching",
      specsSecurity: "Cloudflare Edge Security & SSL",
      specsBackups: "Automated Daily Backups",
    },
    services: {
      eyebrow: "Core Services",
      title: "High-performance digital solutions",
      description:
        "Combining cutting-edge web engineering, editorial UI/UX polish, and dedicated cloud hosting.",
      differential:
        "Our edge: 8+ years of hands-on software engineering and digital product design.",
      viewDetails: "View service details",
      moreSolutions: "More capabilities:",
    },
    process: {
      eyebrow: "Execution Roadmap",
      title: "From initial briefing to live launch in 4 linear steps.",
      description:
        "Agile methodology, guaranteed deadlines, and continuous validation with zero unproductive meetings.",
      stepPrefix: "Step",
      s1Title: "01. Technical Briefing & Scope",
      s1Desc:
        "We define core business goals, target audience, visual references, and integration needs in a structured format. Fixed scope, fixed deadline, and fixed pricing.",
      s1Tag: "Alignment",
      s2Title: "02. Prototype & Editorial Design",
      s2Desc:
        "We craft custom typography and UI mockups for all viewports. Your team reviews and approves the full design before any production code is written.",
      s2Tag: "Validation",
      s3Title: "03. Engineering & Performance",
      s3Desc:
        "We engineer the application with lean code and instant rendering. Deep Core Web Vitals optimisation, technical SEO structure, and cross-browser QA.",
      s3Tag: "Build",
      s4Title: "04. Go-Live & Managed Cloud",
      s4Desc:
        "Zero-downtime DNS transition, SSL certificate deployment, form validation, and credential handover. Your platform launches backed by 24/7 cloud surveillance.",
      s4Tag: "Launch",
    },
    pricing: {
      eyebrow: "Transparent Pricing & Plans",
      title: "High-end engineering with crystal-clear pricing.",
      description:
        "Zero hidden fees. Fixed deliverables, agreed turnaround, and continuous managed cloud care.",
      regionProposal: "Proposal Region:",
      recommended: "Recommended",
      mostChosen: "Most Popular",
      monthlyMaintenance: "(managed Cloud hosting & updates)",
      maintenanceBoxTitle:
        "What is strictly included in your monthly managed plan:",
      maintenanceBoxSubtitle:
        "Zero operational headache for your team. Your digital assets continuously guarded 24/7.",
      maintenanceSla: "Priority SLA Support",
      m1Title: "Dedicated Cloud Hosting",
      m1Desc:
        "High-throughput isolated environment with LiteSpeed and Redis in-memory cache.",
      m2Title: "Automated Daily Backups",
      m2Desc:
        "Full daily snapshots stored on offsite encrypted servers with one-click restoration.",
      m3Title: "SSL & Edge Security",
      m3Desc:
        "Native HTTPS encryption and enterprise-grade anti-DDoS shielding via Cloudflare.",
      m4Title: "Security & Dependency Updates",
      m4Desc:
        "Regular kernel, library, and framework patches to prevent emerging vulnerabilities.",
      m5Title: "Monthly Content Alterations",
      m5Desc:
        "Text edits, phone updates, photo replacements, and banner publications included.",
      m6Title: "Continuous Uptime Monitoring",
      m6Desc:
        "Active health-checks with immediate proactive intervention upon any anomaly.",
    },
    faq: {
      eyebrow: "Governance & Transparency",
      title: "Frequently Asked Questions",
      description:
        "Straightforward answers about global operations, payment methods, IP ownership, and deadlines.",
      needHelp: "Have a specific technical or legal question?",
      chatWhatsapp: "Talk directly to an engineer via WhatsApp →",
    },
    contact: {
      eyebrow: "Direct Contact",
      title: "Let's engineer your next digital platform.",
      description:
        "Fill out the fields below to receive a preliminary technical roadmap and itemised proposal.",
      nameLabel: "Your name",
      emailLabel: "Corporate email address",
      phoneLabel: "Phone or WhatsApp number",
      subjectLabel: "Project scope",
      messageLabel: "Tell us about your objectives and timeframe",
      submitButton: "Request Proposal",
      directContact: "Or reach out instantly via WhatsApp:",
    },
    footer: {
      preTitle: "Next Step",
      preHeadline: "Ready to elevate your brand to the global web benchmark?",
      preSub:
        "Speak directly with our senior software engineers. We deliver an itemised technical proposal with fixed scope, timeline, and pricing within 24 business hours.",
      btnWhatsapp: "Chat via Commercial WhatsApp",
      btnEmail: "contato@evolvestecnologia.com.br",
      brandDesc:
        "Digital engineering and software studio for the modern web. Corporate platforms and high-converting web applications across Europe and the Americas.",
      systemStatus: "All systems 100% operational",
      navTitle: "Navigation",
      complianceTitle: "Compliance",
      opsTitle: "Operations",
      opsDesc: "Asynchronous remote collaboration across global timezones.",
      countryPT: "Portugal",
      countryUK: "United Kingdom",
      countryBR: "Brazil",
      countryNZ: "New Zealand",
      copyright: "© 2026 Evolves Tecnologia. All rights reserved.",
      subCopyright:
        "Engineered with editorial precision and software craftsmanship.",
    },
    assistant: {
      agentTitle: "Evo",
      agentSub: "Evolves AI Agent",
      restart: "Restart",
      close: "Close conversation",
      initialGreeting:
        "Hello! My name is Evo from Evolves. What are you looking to build for your business?",
      services: [
        "High-Converting Websites",
        "Custom Software & Systems",
        "UX/UI Design Consulting",
        "Managed Cloud Hosting",
        "Branding & Visual Identity",
        "Other",
      ],
      otherOptions: [
        "SEO & Organic Growth",
        "Integrations & Automations",
        "Digital Strategy & Advisory",
        "Still defining my scope",
        "I have a unique idea",
      ],
      whichClosest:
        "Got it. Which of these comes closest to what you have in mind?",
      tellInFewWords: "Briefly describe your idea or vision.",
      howToCallYou: "Great. What is your name?",
      thanksExplaining: "Thank you for sharing. How may I address you?",
      pleasedMeeting: "Pleasure to meet you",
      channelsPrompt:
        "Would you like to connect on WhatsApp or send a message via our form?",
      continueWhatsapp: "Continue on WhatsApp",
      fillForm: "Fill Contact Form",
      placeholder: "Type your response...",
      whatsappIntro:
        "Hello! I reached out via Evolves website and chatted with Evo.",
    },
    exitModal: {
      eyebrow: "Before you leave",
      headline: "Your project deserves a real proposal.",
      subtext:
        "Leave your contact details and an Evolves engineer will get back to you within 24 hours with a free technical proposal.",
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Briefly describe your project or question...",
      submitBtn: "Send via WhatsApp",
      dismissBtn: "Continue browsing",
    },
  },
  get en(): Translations {
    return this["en-US"];
  },
  es: {
    nav: {
      services: "Servicios",
      cases: "Casos de Éxito",
      infrastructure: "Infraestructura",
      pricing: "Planes",
      about: "Nosotros",
      contact: "Contacto",
      startProject: "Iniciar Proyecto",
      tagline: "Ingeniería Digital",
      regionCurrency: "Región y Moneda",
      language: "Idioma",
    },
    hero: {
      badge:
        "Infraestructura Activa · Servidores Frankfurt y São Paulo · 99.99% Uptime",
      headlinePart1: "Ingeniería digital sobria.",
      headlinePart2: "Rendimiento sin concesiones.",
      subheadline:
        "Desarrollamos plataformas institucionales, landing pages de alta conversión e infraestructura cloud para marcas que exigen velocidad técnica, acabado editorial y estabilidad global.",
      ctaPrimary: "Hablar con un Ingeniero",
      ctaSecondary: "Ver Proyectos Entregados",
      microCopy:
        "Plazo de entrega ágil: 10 a 30 días hábiles · Sin plantillas genéricas · Propiedad 100% del código",
      metric1Label: "Velocidad",
      metric1Value: "< 1.0s",
      metric1Desc: "Tiempo medio de carga global",
      metric2Label: "Calidad",
      metric2Value: "100/100",
      metric2Desc: "Google Core Web Vitals auditados",
      metric3Label: "Disponibilidad",
      metric3Value: "99.99%",
      metric3Desc: "Uptime en Cloud dedicada con CDN",
      metric4Label: "Arquitectura",
      metric4Value: "Cero",
      metric4Desc: "Sin dependencias de plugins pesados",
    },
    cases: {
      eyebrow: "Casos de Éxito Internacionales",
      title: "Diseñados para competir en mercados exigentes.",
      description:
        "Proyectos reales en producción con métricas auditadas, arquitectura dedicada y retorno comprobado.",
      featuredBadge: "Caso Destacado",
      challengeTitle: "El Desafío",
      solutionTitle: "La Solución de Ingeniería",
      viewLive: "Ver Proyecto en Vivo",
      readFullCase: "Leer estudio completo",
      viewAllCasesCta: "Ver Todos los Casos de Éxito",
      transcontinentalTitle: "Presencia Transcontinental",
      transcontinentalDesc:
        "Proyectos activos y entregados en múltiples husos horarios:",
    },
    infrastructure: {
      eyebrow: "Infraestructura e Ingeniería",
      titlePart1: "El rigor de un estudio de ingeniería.",
      titlePart2: "Sin los atajos de las agencias tradicionales.",
      description:
        "Construimos la presencia digital de su empresa como un activo de software duradero, rápido y seguro.",
      p1Title: "01. Velocidad Extrema y Borde",
      p1Desc:
        "Las páginas lentas reducen ventas y perjudican el SEO. Desplegamos en nodos Cloud dedicados con caché en memoria (Redis/LiteSpeed) y CDN global en Lisboa, Londres, Frankfurt y São Paulo.",
      p1Item1: "Google Core Web Vitals 100% auditados",
      p1Item2: "Cloudflare CDN con HTTP/3 y TLS 1.3",
      p1Item3: "Compresión Brotli e imágenes WebP nativas",
      p1Metric: "Métrica: Carga promedio < 1.0s",
      p2Title: "02. Diseño Editorial y Conversión",
      p2Desc:
        "No usamos plantillas de catálogo ni constructores visuales pesados. Cada diseño se proyecta a medida, con tipografía de alta precisión y jerarquía visual pensada para tomadores de decisión.",
      p2Item1: "Identidad visual sobria y contemporánea",
      p2Item2: "Retícula matemática responsiva en todas las pantallas",
      p2Item3: "Embudos directos a WhatsApp y citas online",
      p2Metric: "Métrica: +40% de conversión media en formularios",
      p3Title: "03. Ingeniería Asistida por IA",
      p3Desc:
        "Integramos IA en el prototipado, análisis estático de código y pruebas automáticas. Esto reduce los tiempos de entrega hasta un 60%, garantizando plazos estrictos y coste competitivo.",
      p3Item1: "Plazo de entrega ágil: 10 a 30 días hábiles",
      p3Item2: "Código limpio, sostenible y auditable",
      p3Item3: "Cumplimiento estricto de RGPD (Europa) y LGPD (Brasil)",
      p3Metric: "Métrica: Reducción del 60% en time-to-market",
      p4Title: "Soporte y monitorización",
      p4Desc:
        "Monitorización, copias de seguridad automáticas y soporte técnico según el alcance y nivel de servicio contratados.",
      specsCloud: "Hostinger Cloud Dedicada",
      specsCache: "LiteSpeed & Redis Caching",
      specsSecurity: "Cloudflare Edge Security & SSL",
      specsBackups: "Copias de Seguridad Diarias",
    },
    services: {
      eyebrow: "Servicios Estratégicos",
      title: "Soluciones digitales de alto rendimiento",
      description:
        "Combinamos ingeniería avanzada, diseño UI/UX editorial e infraestructura Cloud de alta velocidad.",
      differential:
        "Nuestra ventaja: más de 8 años de experiencia en ingeniería web y desarrollo de productos.",
      viewDetails: "Ver detalles del servicio",
      moreSolutions: "Más capacidades:",
    },
    process: {
      eyebrow: "Flujo de Trabajo",
      title: "De la conceptualización al lanzamiento en 4 pasos lineales.",
      description:
        "Metodología ágil, entregas puntuales y validación continua sin reuniones innecesarias.",
      stepPrefix: "Paso",
      s1Title: "01. Briefing y Alcance Técnico",
      s1Desc:
        "Alineamos objetivos, público, referencias estéticas y requisitos en un documento estructurado. Alcance cerrado con cronograma y precio fijos.",
      s1Tag: "Alineación",
      s2Title: "02. Prototipo y Diseño Editorial",
      s2Desc:
        "Diseñamos la identidad visual y todas las interfaces con acabado de lujo. Su equipo aprueba la experiencia visual antes de codificar.",
      s2Tag: "Validación",
      s3Title: "03. Ingeniería y Rendimiento",
      s3Desc:
        "Construimos la aplicación con código optimizado y renderizado veloz. Optimizamos Core Web Vitals, estructuramos el SEO técnico y testeamos en múltiples dispositivos.",
      s3Tag: "Construcción",
      s4Title: "04. Go-Live y Soporte Continuo",
      s4Desc:
        "Migración de DNS con cero tiempo de inactividad, certificados SSL y entrega de accesos. Su web entra en funcionamiento bajo monitoreo 24/7.",
      s4Tag: "Lanzamiento",
    },
    pricing: {
      eyebrow: "Planes e Inversión Transparente",
      title: "Ingeniería de alto nivel con precios transparentes.",
      description:
        "Sin costes ocultos. Alcance cerrado, cronograma acordado y soporte continuo de infraestructura.",
      regionProposal: "Región de la Propuesta:",
      recommended: "Recomendado",
      mostChosen: "Más Elegido",
      monthlyMaintenance: "(alojamiento y mantenimiento Cloud)",
      maintenanceBoxTitle:
        "Lo que está estrictamente incluido en su mantenimiento mensual:",
      maintenanceBoxSubtitle:
        "Cero preocupación operativa para su equipo. Su activo digital protegido las 24 horas del día.",
      maintenanceSla: "SLA de Soporte Prioritario",
      m1Title: "Alojamiento Cloud Dedicado",
      m1Desc:
        "Entorno aislado de alto rendimiento con LiteSpeed y caché en memoria Redis.",
      m2Title: "Copias de Seguridad Diarias",
      m2Desc:
        "Backups completos almacenados en servidores seguros con restauración inmediata.",
      m3Title: "Seguridad y Certificado SSL",
      m3Desc:
        "Cifrado HTTPS nativo y protección anti-DDoS corporativa mediante Cloudflare.",
      m4Title: "Actualizaciones de Seguridad",
      m4Desc:
        "Parches continuos de bibliotecas y código para prevenir brechas de seguridad.",
      m5Title: "Pequeños Ajustes Mensuales",
      m5Desc:
        "Cambios de textos, teléfonos, fotografías y publicación de comunicados incluidos.",
      m6Title: "Monitoreo Continuo de Uptime",
      m6Desc:
        "Vigilancia activa de disponibilidad con respuesta proactiva ante cualquier incidencia.",
    },
    faq: {
      eyebrow: "Gobernanza y Contratos",
      title: "Preguntas Frecuentes",
      description:
        "Respuestas claras sobre gestión remota, medios de pago, plazos y propiedad del código.",
      needHelp: "¿Tiene alguna duda técnica o legal específica?",
      chatWhatsapp: "Hable directamente por WhatsApp →",
    },
    contact: {
      eyebrow: "Contacto Directo",
      title: "Construyamos su próxima plataforma digital.",
      description:
        "Rellene el formulario para recibir una propuesta técnica con alcance, plazo y presupuesto fijo.",
      nameLabel: "Su nombre",
      emailLabel: "Su correo electrónico corporativo",
      phoneLabel: "WhatsApp o teléfono",
      subjectLabel: "Tipo de proyecto",
      messageLabel: "Cuéntenos sobre sus objetivos",
      submitButton: "Solicitar Propuesta",
      directContact: "O si lo prefiere, hable directamente por WhatsApp:",
    },
    footer: {
      preTitle: "Próximo Paso",
      preHeadline:
        "¿Listo para posicionar su marca en el estándar global de la web?",
      preSub:
        "Converse directamente con nuestros ingenieros de software. Presentamos una propuesta técnica desglosada en menos de 24 horas hábiles.",
      btnWhatsapp: "Hablar por WhatsApp Comercial",
      btnEmail: "contato@evolvestecnologia.com.br",
      brandDesc:
        "Estudio de ingeniería digital y arquitectura de software para la web moderna. Plataformas corporativas de alta conversión en Europa y América Latina.",
      systemStatus: "Todos los sistemas 100% operativos",
      navTitle: "Navegación",
      complianceTitle: "Cumplimiento",
      opsTitle: "Operación",
      opsDesc: "Colaboración remota asíncrona en múltiples husos horarios.",
      countryPT: "Portugal",
      countryUK: "Reino Unido",
      countryBR: "Brasil",
      countryNZ: "Nueva Zelanda",
      copyright: "© 2026 Evolves Tecnologia. Todos los derechos reservados.",
      subCopyright:
        "Desarrollado con precisión editorial e ingeniería de software.",
    },
    assistant: {
      agentTitle: "Evo",
      agentSub: "Agente de Evolves",
      restart: "Reiniciar",
      close: "Cerrar conversación",
      initialGreeting:
        "¡Hola! Mi nombre es Evo, asistente de Evolves. ¿Qué necesita construir para su negocio?",
      services: [
        "Sitios Web Inteligentes",
        "Sistemas a Medida",
        "Consultoría UI/UX",
        "Hosting y Rendimiento",
        "Branding y Diseño",
        "Otro",
      ],
      otherOptions: [
        "SEO y posicionamiento",
        "Integraciones y automatización",
        "Estrategia digital",
        "Aún definiendo el alcance",
        "Tengo otra idea",
      ],
      whichClosest:
        "De acuerdo. ¿Cuál de estas opciones describe mejor lo que busca?",
      tellInFewWords: "Describa brevemente lo que tiene en mente.",
      howToCallYou: "Perfecto. ¿Cómo le gustaría que le llamemos?",
      thanksExplaining: "Gracias por la información. ¿Cómo le llamamos?",
      pleasedMeeting: "Un gusto",
      channelsPrompt:
        "¿Prefiere continuar por WhatsApp o rellenar el formulario?",
      continueWhatsapp: "Continuar por WhatsApp",
      fillForm: "Rellenar Formulario",
      placeholder: "Escriba su respuesta...",
      whatsappIntro:
        "¡Hola! He contactado a través de la web de Evolves y he hablado con Evo.",
    },
    exitModal: {
      eyebrow: "Antes de salir",
      headline: "Tu proyecto merece una propuesta real.",
      subtext:
        "Déjanos tu contacto y un ingeniero de Evolves te responderá en 24 horas con una propuesta técnica sin coste.",
      namePlaceholder: "Tu nombre",
      emailPlaceholder: "tu@email.com",
      messagePlaceholder: "Describe brevemente tu proyecto o consulta...",
      submitBtn: "Enviar por WhatsApp",
      dismissBtn: "Seguir navegando",
    },
  },
  fr: {
    nav: {
      services: "Services",
      cases: "Réalisations",
      infrastructure: "Infrastructure",
      pricing: "Tarifs",
      about: "À propos",
      contact: "Contact",
      startProject: "Démarrer un Projet",
      tagline: "Ingénierie Digitale",
      regionCurrency: "Région & Devise",
      language: "Langue",
    },
    hero: {
      badge:
        "Infrastructure Active · Nœuds Francfort & São Paulo · 99.99% Uptime",
      headlinePart1: "Ingénierie digitale sobre.",
      headlinePart2: "Performance sans compromis.",
      subheadline:
        "Nous concevons des plateformes institutionnelles, des landing pages à haute conversion et des architectures cloud pour les marques exigeant vitesse technique, finition éditoriale et stabilité mondiale.",
      ctaPrimary: "Échanger avec un Ingénieur",
      ctaSecondary: "Voir Nos Réalisations",
      microCopy:
        "Délai de livraison agile : 10 à 30 jours ouvrés · Zéro template générique · Propriété 100% du code",
      metric1Label: "Vitesse",
      metric1Value: "< 1.0s",
      metric1Desc: "Temps moyen de chargement mondial",
      metric2Label: "Qualité",
      metric2Value: "100/100",
      metric2Desc: "Google Core Web Vitals audités",
      metric3Label: "Disponibilité",
      metric3Value: "99.99%",
      metric3Desc: "Uptime Cloud dédié avec CDN mondial",
      metric4Label: "Architecture",
      metric4Value: "Zéro",
      metric4Desc: "Dépendance à des plugins lourds",
    },
    cases: {
      eyebrow: "Réalisations Internationales",
      title: "Conçus pour rivaliser sur les marchés les plus exigeants.",
      description:
        "Des projets en production réels avec métriques auditées, architecture dédiée et ROI d'affaires mesurable.",
      featuredBadge: "Projet Phare",
      challengeTitle: "Le Défi",
      solutionTitle: "La Solution d'Ingénierie",
      viewLive: "Voir le Site en Ligne",
      readFullCase: "Lire l'étude complète",
      viewAllCasesCta: "Voir Toutes les Réalisations",
      transcontinentalTitle: "Présence Transcontinentale",
      transcontinentalDesc:
        "Projets actifs et livrés sur plusieurs fuseaux horaires :",
    },
    infrastructure: {
      eyebrow: "Infrastructure & Ingénierie",
      titlePart1: "La rigueur d'un studio d'ingénierie.",
      titlePart2: "Sans les raccourcis des agences conventionnelles.",
      description:
        "Nous construisons la présence numérique de votre marque comme un actif logiciel durable, rapide et sécurisé.",
      p1Title: "01. Vitesse Extrême & Edge",
      p1Desc:
        "Les sites lents réduisent le chiffre d'affaires et pénalisent le SEO. Nous déployons sur des serveurs Cloud dédiés avec cache mémoire (Redis/LiteSpeed) et CDN global à Lisbonne, Londres, Francfort et São Paulo.",
      p1Item1: "Score Google Core Web Vitals 100%",
      p1Item2: "Cloudflare Enterprise CDN avec HTTP/3 et TLS 1.3",
      p1Item3: "Compression Brotli et images WebP optimisées",
      p1Metric: "Métrique : Chargement moyen < 1.0s",
      p2Title: "02. Design Éditorial & Conversion",
      p2Desc:
        "Nous n'utilisons aucun thème préconçu ni constructeur lourd. Chaque interface est dessinée sur mesure, avec une typographie de précision et une hiérarchie visuelle étudiée pour les décideurs.",
      p2Item1: "Identité visuelle moderne et épurée",
      p2Item2: "Grille mathématique responsive tous formats",
      p2Item3: "Parcours directs vers WhatsApp et prise de rendez-vous",
      p2Metric: "Métrique : +40% de conversion moyenne",
      p3Title: "03. Ingénierie Assistée par IA",
      p3Desc:
        "Nous intégrons l'IA dès la phase de prototypage, d'analyse statique et de tests automatisés. Cela réduit les délais de développement de 60%, garantissant des livraisons rapides à budget maîtrisé.",
      p3Item1: "Délai de livraison agile : 10 à 30 jours ouvrés",
      p3Item2: "Code source propre, durable et auditable",
      p3Item3: "Conformité stricte au RGPD européen",
      p3Metric: "Métrique : 60% d'accélération du time-to-market",
      p4Title: "Assistance et surveillance",
      p4Desc:
        "Surveillance, sauvegardes automatiques et assistance technique selon le périmètre et le niveau de service contractuels.",
      specsCloud: "Hostinger Cloud Dédié",
      specsCache: "LiteSpeed & Redis Caching",
      specsSecurity: "Cloudflare Edge Security & SSL",
      specsBackups: "Sauvegardes Quotidiennes",
    },
    services: {
      eyebrow: "Services Spécialisés",
      title: "Solutions digitales de haute performance",
      description:
        "Alliant ingénierie de pointe, finition UX/UI soignée et infrastructure cloud sur mesure.",
      differential:
        "Notre avantage : plus de 8 ans d'expérience en ingénierie logicielle et design de produits web.",
      viewDetails: "Détails du service",
      moreSolutions: "Autres expertises :",
    },
    process: {
      eyebrow: "Processus d'Exécution",
      title: "De la conception au lancement en 4 étapes linéaires.",
      description:
        "Méthodologie agile, délais respectés et validation continue sans réunions superflues.",
      stepPrefix: "Étape",
      s1Title: "01. Briefing & Cadrage Technique",
      s1Desc:
        "Nous alignons objectifs, cibles, références visuelles et intégrations dans un document structuré. Périmètre fermé avec calendrier et budget garantis.",
      s1Tag: "Alignement",
      s2Title: "02. Prototype & Design Éditorial",
      s2Desc:
        "Nous concevons l'identité visuelle et les maquettes interactives. Votre équipe valide l'expérience complète avant la moindre ligne de code de production.",
      s2Tag: "Validation",
      s3Title: "03. Ingénierie & Performance",
      s3Desc:
        "Nous développons avec un code épuré et ultra-rapide. Optimisation Core Web Vitals, structure SEO technique et tests multi-navigateurs rigoureux.",
      s3Tag: "Construction",
      s4Title: "04. Mise en Ligne & Infogérance",
      s4Desc:
        "Bascule DNS sans interruption, certificats SSL et transmission des accès. Votre site entre en production sous notre surveillance cloud continue.",
      s4Tag: "Lancement",
    },
    pricing: {
      eyebrow: "Offres & Tarifs Transparents",
      title: "Ingénierie d'excellence avec une tarification claire.",
      description:
        "Aucun frais caché. Livrables définis, calendrier convenu et accompagnement cloud continu.",
      regionProposal: "Région de l'Offre :",
      recommended: "Recommandé",
      mostChosen: "Le Plus Choisi",
      monthlyMaintenance: "(hébergement & infogérance Cloud)",
      maintenanceBoxTitle:
        "Ce qui est rigoureusement inclus dans votre forfait mensuel :",
      maintenanceBoxSubtitle:
        "Zéro contrainte opérationnelle pour vos équipes. Vos actifs numériques protégés 24h/24.",
      maintenanceSla: "SLA Support Prioritaire",
      m1Title: "Hébergement Cloud Dédié",
      m1Desc:
        "Environnement isolé haute performance avec LiteSpeed et cache mémoire Redis.",
      m2Title: "Sauvegardes Automatisées Quotidiennes",
      m2Desc:
        "Snapshots journaliers stockés sur serveurs sécurisés avec restauration immédiate.",
      m3Title: "Sécurité & Certificat SSL",
      m3Desc:
        "Chiffrement HTTPS natif et protection anti-DDoS d'entreprise via Cloudflare.",
      m4Title: "Mises à Jour de Sécurité",
      m4Desc:
        "Patches continus des dépendances et du code pour prévenir toute vulnérabilité.",
      m5Title: "Modifications Mensuelles Incluses",
      m5Desc:
        "Ajustements de textes, numéros, photos et annonces sans surcoût.",
      m6Title: "Surveillance Continue du Temps de Fonctionnement",
      m6Desc:
        "Monitoring proactif avec intervention immédiate en cas de signal anormal.",
    },
    faq: {
      eyebrow: "Gouvernance & Transparence",
      title: "Foire Aux Questions",
      description:
        "Réponses directes concernant la gestion à distance, les modes de facturation et la propriété intellectuelle.",
      needHelp: "Vous avez une interrogation technique ou juridique ?",
      chatWhatsapp: "Échangez directement sur WhatsApp →",
    },
    contact: {
      eyebrow: "Contact Direct",
      title: "Construisons votre prochaine plateforme web.",
      description:
        "Remplissez le formulaire ci-dessous pour obtenir une proposition technique détaillée et chiffrée.",
      nameLabel: "Votre nom",
      emailLabel: "Votre adresse e-mail professionnelle",
      phoneLabel: "Numéro de téléphone ou WhatsApp",
      subjectLabel: "Nature du projet",
      messageLabel: "Présentez brièvement vos objectifs",
      submitButton: "Demander une Proposition",
      directContact: "Ou échangez immédiatement par WhatsApp :",
    },
    footer: {
      preTitle: "Prochaine Étape",
      preHeadline:
        "Prêt à positionner votre entreprise au plus haut standard du web ?",
      preSub:
        "Échangez directement avec nos ingénieurs. Nous remettons une proposition technique chiffrée sous 24 heures ouvrées.",
      btnWhatsapp: "Discuter via WhatsApp Commercial",
      btnEmail: "contato@evolvestecnologia.com.br",
      brandDesc:
        "Studio d'ingénierie logicielle et d'architecture web moderne. Plateformes d'entreprise et landing pages à forte conversion en Europe et aux Amériques.",
      systemStatus: "Tous les systèmes 100% opérationnels",
      navTitle: "Navigation",
      complianceTitle: "Conformité",
      opsTitle: "Opérations",
      opsDesc:
        "Collaboration à distance asynchrone sur plusieurs fuseaux horaires.",
      countryPT: "Portugal",
      countryUK: "Royaume-Uni",
      countryBR: "Brésil",
      countryNZ: "Nouvelle-Zélande",
      copyright: "© 2026 Evolves Tecnologia. Tous droits réservés.",
      subCopyright:
        "Conçu avec rigueur éditoriale et savoir-faire d'ingénierie logicielle.",
    },
    assistant: {
      agentTitle: "Evo",
      agentSub: "Assistant Evolves",
      restart: "Recommencer",
      close: "Fermer la discussion",
      initialGreeting:
        "Bonjour ! Je m'appelle Evo, agent virtuel d'Evolves. Quel est votre projet pour votre entreprise ?",
      services: [
        "Sites Web Intelligents",
        "Systèmes Sur Mesure",
        "Conseil UI/UX",
        "Hébergement & Performance",
        "Branding & Design",
        "Autre",
      ],
      otherOptions: [
        "SEO et croissance digitale",
        "Intégrations et automatisations",
        "Stratégie et conseil digital",
        "En cours de définition du besoin",
        "J'ai une autre idée",
      ],
      whichClosest:
        "Très bien. Laquelle de ces options correspond le mieux à votre besoin ?",
      tellInFewWords:
        "Décrivez en quelques mots ce que vous souhaitez réaliser.",
      howToCallYou: "Parfait. Comment puis-je vous appeler ?",
      thanksExplaining: "Merci pour ces précisions. Quel est votre prénom ?",
      pleasedMeeting: "Ravi de faire votre connaissance",
      channelsPrompt:
        "Souhaitez-vous poursuivre sur WhatsApp ou remplir notre formulaire de contact ?",
      continueWhatsapp: "Poursuivre sur WhatsApp",
      fillForm: "Remplir le Formulaire",
      placeholder: "Écrivez votre message...",
      whatsappIntro:
        "Bonjour ! Je vous contacte depuis le site Evolves après avoir échangé avec Evo.",
    },
    exitModal: {
      eyebrow: "Avant de partir",
      headline: "Votre projet mérite une vraie proposition.",
      subtext:
        "Laissez vos coordonnées et un ingénieur Evolves vous répondra sous 24 heures avec une proposition technique gratuite.",
      namePlaceholder: "Votre nom",
      emailPlaceholder: "votre@email.com",
      messagePlaceholder:
        "Décrivez brièvement votre projet ou votre question...",
      submitBtn: "Envoyer via WhatsApp",
      dismissBtn: "Continuer la navigation",
    },
  },
  it: {
    nav: {
      services: "Servizi",
      cases: "Progetti di Successo",
      infrastructure: "Infrastruttura",
      pricing: "Piani",
      about: "Chi Siamo",
      contact: "Contatti",
      startProject: "Inizia Progetto",
      tagline: "Ingegneria Digitale",
      regionCurrency: "Regione & Valuta",
      language: "Lingua",
    },
    hero: {
      badge:
        "Infrastruttura Attiva · Nodi Francoforte e San Paolo · 99.99% Uptime",
      headlinePart1: "Ingegneria digitale sobria.",
      headlinePart2: "Prestazioni senza compromessi.",
      subheadline:
        "Progettiamo e sviluppiamo piattaforme istituzionali, landing page ad alta conversione e infrastrutture cloud per marchi che esigono velocità tecnica, eleganza editoriale e stabilità globale.",
      ctaPrimary: "Parla con un Ingegnere",
      ctaSecondary: "Guarda i Progetti Consegnati",
      microCopy:
        "Tempi di consegna agili: 10 a 30 giorni lavorativi · Zero template preconfezionati · Proprietà integrale del codice",
      metric1Label: "Velocità",
      metric1Value: "< 1.0s",
      metric1Desc: "Tempo medio di caricamento globale",
      metric2Label: "Qualità",
      metric2Value: "100/100",
      metric2Desc: "Google Core Web Vitals certificati",
      metric3Label: "Disponibilità",
      metric3Value: "99.99%",
      metric3Desc: "Uptime su Cloud dedicato con CDN",
      metric4Label: "Architettura",
      metric4Value: "Zero",
      metric4Desc: "Dipendenze da plugin o temi pesanti",
    },
    cases: {
      eyebrow: "Progetti di Successo Internazionali",
      title: "Progettati per competere nei mercati più esigenti.",
      description:
        "Progetti reali in produzione con metriche verificate, architettura dedicata e ROI d'impresa misurabile.",
      featuredBadge: "Caso in Evidenza",
      challengeTitle: "La Sfida",
      solutionTitle: "La Soluzione Ingegneristica",
      viewLive: "Vedi Progetto Online",
      readFullCase: "Leggi lo studio completo",
      viewAllCasesCta: "Vedi Tutti i Progetti di Successo",
      transcontinentalTitle: "Presenza Transcontinentale",
      transcontinentalDesc:
        "Progetti attivi e consegnati su fusi orari multipli:",
    },
    infrastructure: {
      eyebrow: "Infrastruttura & Ingegneria",
      titlePart1: "Il rigore di uno studio d'ingegneria.",
      titlePart2: "Senza le scorciatoie delle agenzie convenzionali.",
      description:
        "Costruiamo la presenza digitale del vostro marchio come una risorsa software duratura, veloce e sicura.",
      p1Title: "01. Velocità Estrema & Edge",
      p1Desc:
        "I siti lenti riducono il fatturato e penalizzano la SEO. Distribuiamo su nodi Cloud dedicati con cache in memoria (Redis/LiteSpeed) e CDN globale a Lisbona, Londra, Francoforte e San Paolo.",
      p1Item1: "Google Core Web Vitals 100% ottimali",
      p1Item2: "Cloudflare Enterprise CDN con HTTP/3 e TLS 1.3",
      p1Item3: "Compressione Brotli e immagini WebP native",
      p1Metric: "Metrica: Caricamento medio < 1.0s",
      p2Title: "02. Design Editoriale & Conversione",
      p2Desc:
        "Non utilizziamo template generici né page builder ingombranti. Ogni interfaccia è disegnata su misura, con tipografia d'alta precisione e gerarchia visiva studiata per i decision-maker.",
      p2Item1: "Identità visiva sobria e moderna",
      p2Item2: "Griglia matematica responsive per tutti i dispositivi",
      p2Item3: "Canali diretti verso WhatsApp e prenotazioni online",
      p2Metric: "Metrica: +40% conversione media sui moduli",
      p3Title: "03. Ingegneria Assistita da IA",
      p3Desc:
        "Applichiamo l'IA nelle fasi di prototipazione, analisi statica del codice e collaudi automatizzati. Questo riduce i tempi di consegna fino al 60%, garantendo puntualità e costi competitivi.",
      p3Item1: "Tempi di consegna agili: 10 a 30 giorni lavorativi",
      p3Item2: "Codice pulito, sostenibile e verificabile",
      p3Item3: "Conformità rigorosa al GDPR europeo",
      p3Metric: "Metrica: Riduzione del 60% del time-to-market",
      p4Title: "Assistenza e monitoraggio",
      p4Desc:
        "Monitoraggio, backup automatici e assistenza tecnica secondo il perimetro e il livello di servizio concordati.",
      specsCloud: "Hostinger Cloud Dedicato",
      specsCache: "LiteSpeed & Redis Caching",
      specsSecurity: "Cloudflare Edge Security & SSL",
      specsBackups: "Backup Automatici Giornalieri",
    },
    services: {
      eyebrow: "Servizi Strategici",
      title: "Soluzioni digitali ad alte prestazioni",
      description:
        "Uniamo ingegneria d'avanguardia, cura del design UI/UX e infrastruttura cloud dedicata.",
      differential:
        "Il nostro punto di forza: oltre 8 anni d'esperienza sul campo in ingegneria software e digital design.",
      viewDetails: "Dettagli del servizio",
      moreSolutions: "Altre soluzioni:",
    },
    process: {
      eyebrow: "Flusso di Esecuzione",
      title: "Dall'idea iniziale al lancio in 4 passaggi lineari.",
      description:
        "Metodologia agile, consegne puntuali e convalida continua senza riunioni superflue.",
      stepPrefix: "Passo",
      s1Title: "01. Briefing & Criteri Tecnici",
      s1Desc:
        "Definiamo obiettivi, target, riferimenti visivi e integrazioni in un format strutturato. Ambito concordato con tempistiche e prezzo fissi.",
      s1Tag: "Allineamento",
      s2Title: "02. Prototipo & Design Editoriale",
      s2Desc:
        "Progettiamo l'identità visiva e le schermate con finiture di alto profilo. Il vostro team approva l'esperienza prima di scrivere codice definitivo.",
      s2Tag: "Convalida",
      s3Title: "03. Ingegneria & Prestazioni",
      s3Desc:
        "Sviluppiamo l'applicazione con codice snello e rendering istantaneo. Ottimizzazione profonda dei Core Web Vitals, SEO tecnico e test completi.",
      s3Tag: "Costruzione",
      s4Title: "04. Go-Live & Supporto Continuo",
      s4Desc:
        "Migrazione DNS senza interruzioni, certificati SSL e consegna degli accessi. Il vostro sito debutta online sotto la sorveglianza della nostra infrastruttura.",
      s4Tag: "Lancio",
    },
    pricing: {
      eyebrow: "Piani e Investimento Trasparente",
      title: "Ingegneria d'alto profilo con prezzi trasparenti.",
      description:
        "Nessun costo nascosto. Obiettivi precisi, tempistiche garantite e supporto cloud continuo.",
      regionProposal: "Regione della Proposta:",
      recommended: "Consigliato",
      mostChosen: "Il Più Scelto",
      monthlyMaintenance: "(hosting & manutenzione Cloud)",
      maintenanceBoxTitle:
        "Cosa è rigorosamente incluso nel vostro canone mensile:",
      maintenanceBoxSubtitle:
        "Zero preoccupazioni operative per il vostro team. Le vostre risorse digitali presidiate 24 ore su 24.",
      maintenanceSla: "SLA con Supporto Prioritario",
      m1Title: "Hosting Cloud Dedicato",
      m1Desc:
        "Ambiente isolato ad alte prestazioni con LiteSpeed e cache in memoria Redis.",
      m2Title: "Backup Automatici Giornalieri",
      m2Desc:
        "Salvataggi completi conservati su server protetti con ripristino immediato.",
      m3Title: "Sicurezza & Certificato SSL",
      m3Desc:
        "Crittografia HTTPS nativa e protezione anti-DDoS aziendale tramite Cloudflare.",
      m4Title: "Aggiornamenti di Sicurezza",
      m4Desc:
        "Rilascio costante di patch e aggiornamenti delle librerie per azzerare le vulnerabilità.",
      m5Title: "Piccoli Interventi Mensili",
      m5Desc:
        "Revisioni di testi, recapiti, foto e pubblicazione di avvisi inclusi nel canone.",
      m6Title: "Monitoraggio Continuo dell'Uptime",
      m6Desc:
        "Controllo costante della stabilità con intervento immediato in caso di anomalie.",
    },
    faq: {
      eyebrow: "Governance e Trasparenza",
      title: "Domande Frequenti",
      description:
        "Risposte immediate su collaborazione remota, pagamenti internazionali, tempistiche e proprietà del codice.",
      needHelp: "Avete una domanda tecnica o contrattuale specifica?",
      chatWhatsapp: "Contattateci subito via WhatsApp →",
    },
    contact: {
      eyebrow: "Contatto Diretto",
      title: "Costruiamo la vostra prossima piattaforma digitale.",
      description:
        "Compilate i campi sottostanti per ricevere una proposta tecnica con ambito, tempi e budget fissi.",
      nameLabel: "Il vostro nome",
      emailLabel: "Indirizzo e-mail aziendale",
      phoneLabel: "Numero di telefono o WhatsApp",
      subjectLabel: "Tipo di progetto",
      messageLabel: "Descriveteci i vostri obiettivi",
      submitButton: "Richiedi Proposta",
      directContact: "Oppure scriveteci direttamente su WhatsApp:",
    },
    footer: {
      preTitle: "Prossimo Passo",
      preHeadline:
        "Pronti a posizionare la vostra azienda ai vertici del web moderno?",
      preSub:
        "Confrontatevi direttamente con i nostri ingegneri software. Presentiamo una proposta tecnica dettagliata entro 24 ore lavorative.",
      btnWhatsapp: "Parla su WhatsApp Commerciale",
      btnEmail: "contato@evolvestecnologia.com.br",
      brandDesc:
        "Studio di ingegneria digitale e architettura software per il web contemporaneo. Piattaforme aziendali ad alta conversione in Europa e nelle Americhe.",
      systemStatus: "Tutti i sistemi 100% operativi",
      navTitle: "Navigazione",
      complianceTitle: "Conformità",
      opsTitle: "Operatività",
      opsDesc: "Collaborazione remota asincrona su fusi orari multipli.",
      countryPT: "Portogallo",
      countryUK: "Regno Unito",
      countryBR: "Brasile",
      countryNZ: "Nuova Zelanda",
      copyright: "© 2026 Evolves Tecnologia. Tutti i diritti riservati.",
      subCopyright:
        "Sviluppato con precisione editoriale e maestria ingegneristica.",
    },
    assistant: {
      agentTitle: "Evo",
      agentSub: "Agente Evolves",
      restart: "Riavvia",
      close: "Chiudi chat",
      initialGreeting:
        "Buongiorno! Mi chiamo Evo, assistente di Evolves. Cosa state cercando per la vostra azienda?",
      services: [
        "Siti Web Intelligenti",
        "Sistemi Su Misura",
        "Consulenza UX/UI",
        "Hosting & Performance",
        "Branding & Design",
        "Altro",
      ],
      otherOptions: [
        "SEO e visibilità organica",
        "Integrazioni e automazioni",
        "Strategia e consulenza digitale",
        "Sto ancora definendo i requisiti",
        "Ho un'altra idea",
      ],
      whichClosest:
        "Molto bene. Quale di queste opzioni si avvicina maggiormente alle vostre esigenze?",
      tellInFewWords: "Descrivete in breve ciò che avete in mente.",
      howToCallYou: "Ottimo. Come posso chiamarvi?",
      thanksExplaining: "Grazie per il chiarimento. Qual è il vostro nome?",
      pleasedMeeting: "Piacere di conoscervi",
      channelsPrompt:
        "Desiderate proseguire su WhatsApp o completare il modulo di contatto?",
      continueWhatsapp: "Continua su WhatsApp",
      fillForm: "Compila il Modulo",
      placeholder: "Digitate la vostra risposta...",
      whatsappIntro:
        "Buongiorno! Vi contatto dal sito web di Evolves dopo aver parlato con Evo.",
    },
    exitModal: {
      eyebrow: "Prima di andare",
      headline: "Il tuo progetto merita una proposta reale.",
      subtext:
        "Lascia i tuoi contatti e un ingegnere Evolves ti risponderà entro 24 ore con una proposta tecnica gratuita.",
      namePlaceholder: "Il tuo nome",
      emailPlaceholder: "tua@email.com",
      messagePlaceholder:
        "Descrivi brevemente il tuo progetto o la tua domanda...",
      submitBtn: "Invia via WhatsApp",
      dismissBtn: "Continua a navigare",
    },
  },
};

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  languages: LanguageOption[];
  currentLanguageOption: LanguageOption;
}

const I18nContext = createContext<I18nContextType>({
  language: "pt-BR",
  setLanguage: () => {},
  t: DICTIONARY["pt-BR"],
  languages: LANGUAGES,
  currentLanguageOption: LANGUAGES[0],
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const language = localeToLanguage(localeFromPathname(pathname));
  const { setRegion } = useRegion();

  useEffect(() => {
    setRegion(regionForLanguage(language));
  }, [language, setRegion]);

  const setLanguage = (newLang: Language) => {
    try {
      localStorage.setItem("evolves_lang_preference", newLang);
    } catch {
      // ignore
    }
    setRegion(regionForLanguage(newLang));
  };

  const currentLanguageOption =
    LANGUAGES.find((item) => item.code === language) || LANGUAGES[0];

  return (
    <I18nContext.Provider
      value={{
        language,
        setLanguage,
        t: DICTIONARY[language],
        languages: LANGUAGES,
        currentLanguageOption,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => useContext(I18nContext);
