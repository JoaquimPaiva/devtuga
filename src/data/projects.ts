export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  year: string;
  metric: string;
  challenge: string;
  solution: string;
  results: string[];
  stack: { category: string; tools: string[] }[];
}

export const projects: Project[] = [
  {
    slug: "saas-analytics",
    title: "Plataforma SaaS de Analytics",
    description: "Dashboard em tempo real processando +2M de eventos/dia com latência inferior a 50ms. Arquitectura event-driven com filas distribuídas.",
    longDescription: "Uma plataforma de analytics empresarial construída para processar milhões de eventos em tempo real, com dashboards interactivos e alertas inteligentes.",
    tags: ["React", "TypeScript", "PostgreSQL", "Redis", "Kafka", "Docker"],
    year: "2024",
    metric: "2M eventos/dia",
    challenge: "O cliente precisava de visualizar dados de telemetria em tempo real de centenas de serviços distribuídos, com latência máxima de 50ms entre a ingestão e a visualização.",
    solution: "Implementei uma arquitectura event-driven com Apache Kafka para ingestão, Redis para cache de agregações em tempo real, e WebSockets para push de dados para o frontend React.",
    results: [
      "Latência média de 23ms (abaixo dos 50ms requeridos)",
      "Processamento de 2M+ eventos/dia sem degradação",
      "Redução de 60% nos custos de infraestrutura vs. solução anterior",
      "Dashboard com refresh rate de 1s para métricas críticas",
    ],
    stack: [
      { category: "Frontend", tools: ["React", "TypeScript", "D3.js", "TanStack Query"] },
      { category: "Backend", tools: ["Node.js", "Kafka", "Redis", "PostgreSQL"] },
      { category: "Infra", tools: ["Docker", "Kubernetes", "Terraform", "AWS"] },
    ],
  },
  {
    slug: "sistema-pagamentos",
    title: "Sistema de Pagamentos",
    description: "Infraestrutura de pagamentos com 99.99% de disponibilidade e conformidade PCI-DSS completa. Zero downtime deployments.",
    longDescription: "Sistema de processamento de pagamentos de alta disponibilidade, com conformidade total PCI-DSS e integração multi-gateway.",
    tags: ["Node.js", "Stripe", "AWS", "Terraform", "Go", "gRPC"],
    year: "2024",
    metric: "99.99% uptime",
    challenge: "A empresa processava pagamentos através de um monolito com downtime frequente. Era necessário migrar para uma arquitectura resiliente sem interromper o serviço.",
    solution: "Desenhei uma arquitectura de microserviços com circuit breakers, retry policies e fallback para múltiplos gateways de pagamento. Implementei blue-green deployments para zero downtime.",
    results: [
      "99.99% de uptime desde o lançamento (12+ meses)",
      "Zero transações perdidas durante a migração",
      "Conformidade PCI-DSS Level 1 certificada",
      "Tempo de processamento reduzido de 3s para 400ms",
    ],
    stack: [
      { category: "Backend", tools: ["Node.js", "Go", "gRPC", "PostgreSQL"] },
      { category: "Pagamentos", tools: ["Stripe", "Adyen", "PayPal"] },
      { category: "Infra", tools: ["AWS", "Terraform", "CloudWatch", "PagerDuty"] },
    ],
  },
  {
    slug: "ecommerce-performance",
    title: "E-commerce de Alta Performance",
    description: "Loja com score Lighthouse 100/100 e conversão 3.2x acima da média do setor. Server-side rendering com edge caching.",
    longDescription: "Reconstrução completa de uma loja online focada em performance extrema, resultando em taxas de conversão significativamente acima da média do mercado.",
    tags: ["Next.js", "Edge Functions", "Headless CMS", "Vercel", "Algolia"],
    year: "2023",
    metric: "3.2x conversão",
    challenge: "A loja existente tinha um Lighthouse score de 34, tempo de carregamento de 8s e uma taxa de conversão abaixo de 1%. O objectivo era reconstruir com foco absoluto em performance.",
    solution: "Migrei para Next.js com ISR e edge caching, implementei um CMS headless para gestão de conteúdo, e optimizei cada asset com lazy loading, WebP/AVIF e critical CSS inlining.",
    results: [
      "Lighthouse score 100/100 em todas as categorias",
      "Tempo de carregamento: 8s → 0.8s",
      "Taxa de conversão: 0.9% → 2.88% (3.2x)",
      "Bounce rate reduzido em 45%",
    ],
    stack: [
      { category: "Frontend", tools: ["Next.js", "React", "Tailwind CSS"] },
      { category: "Conteúdo", tools: ["Sanity CMS", "Algolia", "Cloudinary"] },
      { category: "Deploy", tools: ["Vercel", "Edge Functions", "CloudFlare"] },
    ],
  },
  {
    slug: "design-system",
    title: "Design System Enterprise",
    description: "Sistema de componentes utilizado por 12 equipas, com documentação viva, testes visuais automatizados e versionamento semântico.",
    longDescription: "Design system enterprise-grade que unificou a experiência visual de 12 equipas de produto, com componentes acessíveis, testados e documentados.",
    tags: ["React", "Storybook", "Figma API", "CI/CD", "Chromatic", "a11y"],
    year: "2023",
    metric: "12 equipas",
    challenge: "Com 12 equipas a desenvolver interfaces independentemente, a inconsistência visual e a duplicação de código eram enormes. Cada equipa tinha os seus próprios botões, modais e formulários.",
    solution: "Criei um design system com tokens de design sincronizados com o Figma, componentes React com testes visuais automatizados via Chromatic, e documentação interactiva em Storybook.",
    results: [
      "Adopção por 12 equipas em 3 meses",
      "Redução de 70% no tempo de desenvolvimento de UI",
      "100% dos componentes com testes de acessibilidade",
      "Zero regressões visuais em 6 meses de produção",
    ],
    stack: [
      { category: "Componentes", tools: ["React", "TypeScript", "Radix UI"] },
      { category: "Documentação", tools: ["Storybook", "MDX", "Figma API"] },
      { category: "Qualidade", tools: ["Chromatic", "Jest", "axe-core", "CI/CD"] },
    ],
  },
];
