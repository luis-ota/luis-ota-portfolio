// luis-ota · language: English by default, Portuguese optional
// Applies the dictionary to data-i18n* attributes and persists the choice.

(function () {
  "use strict";

  var CHAVE = "luis-ota:lang";

  var DICIONARIO = {
    en: {
      "meta.title": "Luís Otávio · Full-Stack & AI Engineer · Python, TypeScript, Rust",
      "meta.description":
        "Full-stack and AI engineer in Curitiba, Brazil. I build production software with Python, TypeScript, and Rust: APIs, MCP servers, web and mobile apps, CI/CD, and zero-recurring-cost cloud infrastructure.",
      "meta.ogTitle": "Luís Otávio · Full-Stack & AI Engineer · Python, TypeScript, Rust",
      "meta.ogDescription":
        "Production software and applied AI: Python, TypeScript, Rust, MCP servers, and zero-recurring-cost infrastructure.",
      "meta.ogLocale": "en_US",
      "meta.ogLocaleAlt": "pt_BR",
      "meta.imageAlt": "Luís Otávio · Full-Stack & AI Engineer · Python, TypeScript, Rust",
      "skip": "Skip to content",
      "brand.aria": "Luís Otávio · back to top",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.projects": "Projects",
      "nav.tech": "Technologies",
      "nav.reviews": "Reviews",
      "nav.contact": "Contact",
      "nav.cta": "Book a call",
      "nav.openMenu": "Open menu",
      "nav.closeMenu": "Close menu",
      "nav.langAria": "Language",
      "nav.mainAria": "Main navigation",
      "hero.eyebrow": "Full-Stack & AI Engineer · Curitiba, Brazil",
      "hero.title": "Production software, from API to infrastructure",
      "hero.sub":
        "I'm <strong>Luís Otávio</strong>, founder of <strong>Wired Layer Co.</strong> and a software developer at Amber. For five years I've built web platforms, APIs, mobile apps, and AI systems, including a production MCP server with 25 tools, human-in-the-loop approvals, and OAuth 2.1.",
      "hero.ctaPrimary": "Book a conversation",
      "hero.ctaSecondary": "View projects",
      "hero.stat1dt": "5+",
      "hero.stat1dd": "Years building software",
      "hero.stat2dt": "2",
      "hero.stat2dd": "Years in applied AI",
      "hero.stat3dt": "160+",
      "hero.stat3dd": "GitHub stars on Swaptop",
      "hero.terminalAria": "Terminal showing Luís Otávio's technologies",
      "hero.coords": "25.4284° S · 49.2733° W",
      "hero.techNoteBottom": "operating system: <em>shipping to production</em>",
      "sobre.eyebrow": "About me",
      "sobre.title": "Five years building software that ships",
      "sobre.p1":
        "I'm Luís Otávio, a full-stack and AI engineer in Curitiba. I work as a software developer at <strong>Amber</strong> and run <strong>Wired Layer Co.</strong>, a studio where I take products from discovery to production: backend, frontend, infrastructure, and AI.",
      "sobre.p2":
        "Over five years, including freelance and personal projects, I've built systems for manufacturing and technology companies, from process automation to complete web platforms. Before Wired Layer, I built factory systems at Serdia and provided L1/L2 support at Equalize. In the last two years I've focused on applied AI: production MCP servers, human-in-the-loop agents, RAG, and AI cost controls.",
      "sobre.p3":
        "I'm finishing a B.S. in Software Engineering at PUCPR in December 2026. I work in English (B2) and keep production infrastructure at zero recurring cost on Oracle Always Free, Cloudflare, Tailscale, and Coolify.",
      "sobre.quote": "Good software is measured by the outcome, not by the technology behind it.",
      "sobre.fichaAria": "Spec sheet",
      "sobre.fichaTitle": "Spec sheet",
      "sobre.fName": "Name",
      "sobre.fCompany": "Company",
      "sobre.fRole": "Role",
      "sobre.fRoleV": "Full-Stack & AI Engineer",
      "sobre.fExp": "Experience",
      "sobre.fExpV": "5+ years building software · Amber and Wired Layer Co. (2025–present)",
      "sobre.fEdu": "Education",
      "sobre.fEduV": "B.S. in Software Engineering · PUCPR (Dec 2026)",
      "sobre.fLoc": "Location",
      "sobre.fLocV": "Curitiba, PR · Brazil",
      "sobre.fFocus": "Focus",
      "sobre.fFocusV": "Python · TypeScript · Rust · AI · Infrastructure",
      "sobre.fLang": "Languages",
      "sobre.fLangV": "Portuguese (native) · English (B2) · German (basic)",
      "sobre.fAvail": "Availability",
      "sobre.fAvailV": "Projects and partnerships",
      "servicos.eyebrow": "Services",
      "servicos.title": "What I can build for you",
      "servicos.sub":
        "From the first idea to a working delivery. Every service is tailor-made, focused on solving your business problem, not on piling on features.",
      "s1.tag": "web",
      "s1.title": "Web & custom systems",
      "s1.p":
        "Web platforms, admin panels, dashboards, and landing pages with Next.js, React, TypeScript, and PostgreSQL, from prototype to production.",
      "s1.l1": "Institutional and sales websites",
      "s1.l2": "Control and management panels",
      "s1.l3": "Payment and API integrations",
      "s1.l4": "Cache, queues, and messaging (Redis, RabbitMQ)",
      "s2.tag": "mobile",
      "s2.title": "Mobile apps",
      "s2.p":
        "Cross-platform apps for Android and iOS with Expo (React Native) or Flutter, integrated with APIs, payments, and push notifications.",
      "s2.l1": "Apps for field teams",
      "s2.l2": "Delivery and service management",
      "s2.l3": "Real-time notifications",
      "s3.tag": "automation",
      "s3.title": "Automation & API integration",
      "s3.p":
        "Python services and scripts that automate repetitive work, consolidate spreadsheet and report data, and connect platforms through APIs, webhooks, and queues.",
      "s3.l1": "Automatically generated reports",
      "s3.l2": "Integration between systems and spreadsheets",
      "s3.l3": "Eliminating manual work",
      "s4.tag": "infrastructure",
      "s4.title": "Infrastructure, deployment & reliability",
      "s4.p":
        "Linux, Docker, Coolify, GitHub Actions, Cloudflare, and Tailscale. From static site deploys to full applications, with CI/CD, observability, and backups.",
      "s4.l1": "Deploy and hosting for sites and apps",
      "s4.l2": "CI/CD, observability, and backups",
      "s4.l3": "Zero-recurring-cost cloud infrastructure",
      "s5.tag": "artificial intelligence",
      "s5.title": "AI engineering",
      "s5.p":
        "Production MCP servers, agents, and RAG pipelines with human-in-the-loop approvals, tool calling, and AI cost controls.",
      "s5.l1": "MCP servers and tool integrations",
      "s5.l2": "Agents with human approval",
      "s5.l3": "RAG over internal documents",
      "projetos.eyebrow": "Selected projects",
      "projetos.title": "Work that has already shipped",
      "p1.tag": "AI SaaS",
      "p1.title": "Cryptolab, market analytics with a production MCP server",
      "p1.desc":
        "Market analytics and paper-trading platform with an MCP server exposing 25 tools to the in-product AI chat and external clients. Writes are human-approved proposals with diffs and inverse patches; OAuth 2.1 + PKCE, background workers, and PostgreSQL.",
      "p1.live": "Live site",
      "p2.tag": "AI prospecting",
      "p2.title": "Wired Leads, AI-assisted prospecting",
      "p2.desc":
        "Tool that consolidates public business data, scores opportunities, and drafts outreach with a user-configurable LLM provider. CI runs migration and AI-budget tests before deploy.",
      "p2.live": "Live site",
      "p3.tag": "Creator commerce",
      "p3.title": "Vitrines, storefronts for creators",
      "p3.desc":
        "Creator storefront platform built as an Expo/React Native and Next.js monorepo, with a shared TypeScript codebase and a production deploy.",
      "p3.live": "Live site",
      "p4.tag": "Mobile bookings",
      "p4.title": "Peladafy, bookings and payments for football matches",
      "p4.desc":
        "Mobile app for booking football matches and paying with Pix, built with React Native and Expo.",
      "p4.live": "Live site",
      "p5.tag": "Infrastructure",
      "p5.title": "Infra Portfolio, a production cloud at zero recurring cost",
      "p5.desc":
        "Reference architecture for a production-like personal cloud: three Always Free VMs, Coolify, an ephemeral GitHub Actions runner, GHCR, shared PostgreSQL and Redis, backup and healthcheck scripts, OpenTofu examples, and ADRs.",
      "p6.tag": "Real-time game",
      "p6.title": "Movestop, an online duel game",
      "p6.desc":
        "Online duel game with an authoritative WebSocket server, a single-player campaign, end-to-end tests, and automated deployment through CI.",
      "p6.live": "Live site",
      "p7.tag": "Rust tooling",
      "p7.title": "Swaptop, a real-time swap monitor",
      "p7.desc":
        "Rust TUI that monitors Linux swap usage per process, with live graphs, Windows cross-compilation, CI releases, and a crates.io package. 160+ GitHub stars and under 5 MB of memory.",
      "p8.tag": "Security tooling",
      "p8.title": "SmartSec, LLM-assisted security analysis",
      "p8.desc":
        "B.S. capstone with a Ratatui TUI and headless mode, LLM-assisted finding analysis, and real Nmap/Nuclei execution in rootless Podman containers with timeouts and resource limits.",
      "p9.tag": "AI agents",
      "p9.title": "Data Analysis Agent, ReAct + RAG",
      "p9.desc":
        "UFPR Data Hackathon 2025 hybrid agent that routes between Pandas calculations and RAG semantic search over PDFs, spreadsheets, and CSVs, with a persisted vector index and a public demo.",
      "p10.tag": "Agent infrastructure",
      "p10.title": "sheeps, a control plane for autonomous agents",
      "p10.desc":
        "Rust workspace for orchestrating teams of autonomous coding agents: TUI, durable memory, multi-account model registry, deterministic admission, and a capacity-wait scheduler. In development, with CI and an extensive test suite.",
      "p10.status": "In development",
      "p11.tag": "AI platform",
      "p11.title": "Trendia, an AI image-remix platform",
      "p11.desc":
        "Paused MVP with a Rust backend (Axum, Tokio, Sea-ORM, PostgreSQL, Redis, RabbitMQ, S3) and a React/TypeScript frontend. Multi-provider AI router with fallback and moderation, payment gateways with signed webhooks, and hundreds of automated tests.",
      "tec.eyebrow": "Technologies & tools",
      "tec.title": "The toolkit I use every day",
      "tec.languages": "Languages",
      "tec.frontend": "Frontend & Web",
      "tec.backend": "Backend",
      "tec.mobile": "Mobile",
      "tec.databases": "Databases & storage",
      "tec.devops": "Cloud & DevOps",
      "tec.observability": "Observability",
      "tec.ai": "AI & data APIs",
      "relatos.eyebrow": "Client reviews",
      "relatos.title": "What clients say about working with me",
      "relato1.context": "Client review · AfroRetratos",
      "relato1.quote":
        "Luís built the AfroRetratos platform exactly as we envisioned: fast, easy to use, and with a level of finish I rarely see. He then built my portfolio and my band communications page with the same care. Communication was clear from day one, and every detail was handled with care. The result went beyond what we expected. I recommend him without hesitation.",
      "relato1.role": "Advertising professional · AfroRetratos",
      "relato1.handle": "@isacreates.comm",
      "relato1.site": "Band communications page",
      "contato.eyebrow": "Scheduling & contact",
      "contato.title": "Let's talk about your project",
      "ag.badge": "Free discovery call",
      "ag.title": "Book a conversation, no strings attached",
      "ag.p":
        "Need a custom system, an app, or an AI solution for your company? Send a message and let's talk about your project, free of charge and with no obligation.",
      "ag.btn": "Message on WhatsApp",
      "ag.obs": "Online worldwide · In person in Curitiba, Brazil",
      "canais.title": "Other ways to reach me",
      "canais.email": "Email",
      "canais.location": "Location",
      "canais.locationV": "Curitiba, PR · Brazil",
      "footer.text": "· Luís Otávio Silva Santos · Full-Stack & AI Engineer · Curitiba, Brazil",
      "footer.back": "Back to top ↑",
      "terminal.lines": [
        "luis-ota@curitiba: ~",
        "$ luis --stack",
        "lang .... python · typescript · rust",
        "backend . fastapi · axum · next.js",
        "ai ...... mcp · rag · agents",
        "cloud ... coolify · actions · oracle",
        "data .... postgresql · redis · s3",
        "ops ..... prometheus · grafana · e2e"
      ]
    },

    pt: {
      "meta.title": "Luís Otávio · Engenheiro Full-Stack e de IA · Python, TypeScript, Rust",
      "meta.description":
        "Engenheiro full-stack e de IA em Curitiba. Construo software de produção com Python, TypeScript e Rust: APIs, servidores MCP, aplicações web e mobile, CI/CD e infraestrutura em nuvem de custo recorrente zero.",
      "meta.ogTitle": "Luís Otávio · Engenheiro Full-Stack e de IA · Python, TypeScript, Rust",
      "meta.ogDescription":
        "Software de produção e IA aplicada: Python, TypeScript, Rust, servidores MCP e infraestrutura de custo recorrente zero.",
      "meta.ogLocale": "pt_BR",
      "meta.ogLocaleAlt": "en_US",
      "meta.imageAlt": "Luís Otávio · Engenheiro Full-Stack e de IA · Python, TypeScript, Rust",
      "skip": "Pular para o conteúdo",
      "brand.aria": "Luís Otávio · voltar ao início",
      "nav.about": "Sobre",
      "nav.services": "Serviços",
      "nav.projects": "Projetos",
      "nav.tech": "Tecnologias",
      "nav.reviews": "Relatos",
      "nav.contact": "Contato",
      "nav.cta": "Agendar conversa",
      "nav.openMenu": "Abrir menu",
      "nav.closeMenu": "Fechar menu",
      "nav.langAria": "Idioma",
      "nav.mainAria": "Navegação principal",
      "hero.eyebrow": "Engenheiro Full-Stack e de IA · Curitiba, PR",
      "hero.title": "Software de produção, da API à infraestrutura",
      "hero.sub":
        "Sou o <strong>Luís Otávio</strong>, fundador da <strong>Wired Layer Co.</strong> e desenvolvedor de software na Amber. Há cinco anos construo plataformas web, APIs, aplicativos e sistemas de IA, incluindo um servidor MCP em produção com 25 ferramentas, aprovação humana no fluxo e OAuth 2.1.",
      "hero.ctaPrimary": "Agendar uma conversa",
      "hero.ctaSecondary": "Ver projetos",
      "hero.stat1dt": "5+",
      "hero.stat1dd": "anos construindo software",
      "hero.stat2dt": "2",
      "hero.stat2dd": "anos em IA aplicada",
      "hero.stat3dt": "160+",
      "hero.stat3dd": "estrelas no Swaptop (GitHub)",
      "hero.terminalAria": "Terminal demonstrando as tecnologias do Luís Otávio",
      "hero.coords": "25.4284° S · 49.2733° O",
      "hero.techNoteBottom": "sistema operacional: <em>entregar em produção</em>",
      "sobre.eyebrow": "Sobre mim",
      "sobre.title": "Cinco anos construindo software que chega à produção",
      "sobre.p1":
        "Sou o Luís Otávio, engenheiro full-stack e de IA em Curitiba. Trabalho como desenvolvedor de software na <strong>Amber</strong> e conduzo a <strong>Wired Layer Co.</strong>, estúdio onde levo produtos da descoberta à produção: backend, frontend, infraestrutura e IA.",
      "sobre.p2":
        "Ao longo de cinco anos, incluindo trabalhos freelance e projetos pessoais, construí sistemas para indústrias e empresas de tecnologia, da automação de processos a plataformas web completas. Antes da Wired Layer, construí sistemas fabris na Serdia e prestei suporte L1/L2 na Equalize. Nos últimos dois anos, foquei em IA aplicada: servidores MCP em produção, agentes com aprovação humana, RAG e controle de custos de IA.",
      "sobre.p3":
        "Estou concluindo o bacharelado em Engenharia de Software na PUCPR em dezembro de 2026. Trabalho em inglês (B2) e mantenho a infraestrutura de produção com custo recorrente zero na Oracle Always Free, Cloudflare, Tailscale e Coolify.",
      "sobre.quote": "Software bem feito se mede pelo resultado, não pela tecnologia usada.",
      "sobre.fichaAria": "Ficha técnica",
      "sobre.fichaTitle": "Ficha técnica",
      "sobre.fName": "Nome",
      "sobre.fCompany": "Empresa",
      "sobre.fRole": "Função",
      "sobre.fRoleV": "Engenheiro Full-Stack e de IA",
      "sobre.fExp": "Experiência",
      "sobre.fExpV": "5+ anos construindo software · Amber e Wired Layer Co. (2025–atual)",
      "sobre.fEdu": "Formação",
      "sobre.fEduV": "Bacharelado em Engenharia de Software · PUCPR (dez 2026)",
      "sobre.fLoc": "Localização",
      "sobre.fLocV": "Curitiba, PR · Brasil",
      "sobre.fFocus": "Foco",
      "sobre.fFocusV": "Python · TypeScript · Rust · IA · Infraestrutura",
      "sobre.fLang": "Idiomas",
      "sobre.fLangV": "Português (nativo) · Inglês (B2) · Alemão (básico)",
      "sobre.fAvail": "Disponibilidade",
      "sobre.fAvailV": "Projetos e parcerias",
      "servicos.eyebrow": "Serviços",
      "servicos.title": "O que eu posso construir para você",
      "servicos.sub":
        "Da primeira ideia à entrega funcionando. Cada serviço é feito sob medida, com foco em resolver o problema do seu negócio, não em encher de funcionalidades.",
      "s1.tag": "web",
      "s1.title": "Web & sistemas sob medida",
      "s1.p":
        "Plataformas web, painéis administrativos, dashboards e landing pages com Next.js, React, TypeScript e PostgreSQL, do protótipo à produção.",
      "s1.l1": "Sites institucionais e de vendas",
      "s1.l2": "Painéis de controle e gestão",
      "s1.l3": "Integração com pagamentos e APIs",
      "s1.l4": "Cache, filas e mensageria (Redis, RabbitMQ)",
      "s2.tag": "mobile",
      "s2.title": "Aplicativos mobile",
      "s2.p":
        "Aplicativos multiplataforma (Android e iOS) com Expo (React Native) ou Flutter, integrados a APIs, pagamentos e notificações push.",
      "s2.l1": "Aplicativos para equipes de campo",
      "s2.l2": "Gestão de entregas e serviços",
      "s2.l3": "Notificações em tempo real",
      "s3.tag": "automação",
      "s3.title": "Automação & integração de APIs",
      "s3.p":
        "Serviços e rotinas em Python que automatizam trabalho repetitivo, consolidam planilhas e relatórios e conectam plataformas por APIs, webhooks e filas.",
      "s3.l1": "Relatórios gerados automaticamente",
      "s3.l2": "Integração entre sistemas e planilhas",
      "s3.l3": "Eliminação de trabalho manual",
      "s4.tag": "infraestrutura",
      "s4.title": "Infraestrutura, deploy & confiabilidade",
      "s4.p":
        "Linux, Docker, Coolify, GitHub Actions, Cloudflare e Tailscale. Do deploy de sites estáticos a aplicações completas, com CI/CD, observabilidade e backups.",
      "s4.l1": "Deploy e hospedagem de sites e aplicativos",
      "s4.l2": "CI/CD, observabilidade e backups",
      "s4.l3": "Infraestrutura em nuvem de custo recorrente zero",
      "s5.tag": "inteligência artificial",
      "s5.title": "Engenharia de IA",
      "s5.p":
        "Servidores MCP, agentes e pipelines RAG em produção, com aprovação humana, tool calling e controle de custos de IA.",
      "s5.l1": "Servidores MCP e integrações de ferramentas",
      "s5.l2": "Agentes com aprovação humana",
      "s5.l3": "RAG sobre documentos internos",
      "projetos.eyebrow": "Projetos em destaque",
      "projetos.title": "Trabalhos que já chegaram à produção",
      "p1.tag": "SaaS de IA",
      "p1.title": "Cryptolab, análise de mercado com servidor MCP em produção",
      "p1.desc":
        "Plataforma de análise de mercado e paper trading com servidor MCP que expõe 25 ferramentas ao chat de IA do produto e a clientes externos. Escritas são propostas aprovadas por humanos, com diff e patch inverso; OAuth 2.1 + PKCE, workers assíncronos e PostgreSQL.",
      "p1.live": "Site no ar",
      "p2.tag": "prospecção com IA",
      "p2.title": "Wired Leads, prospecção assistida por IA",
      "p2.desc":
        "Ferramenta que consolida dados públicos de empresas, pontua oportunidades e redige abordagens com um provedor de LLM configurável pelo usuário. O CI roda testes de migração e de orçamento de IA antes do deploy.",
      "p2.live": "Site no ar",
      "p3.tag": "comércio para criadores",
      "p3.title": "Vitrines, lojas digitais para criadores",
      "p3.desc":
        "Plataforma de lojas digitais para criadores construída como monorepo Expo/React Native e Next.js, com base TypeScript compartilhada e deploy em produção.",
      "p3.live": "Site no ar",
      "p4.tag": "reservas mobile",
      "p4.title": "Peladafy, reservas e pagamentos para partidas de futebol",
      "p4.desc":
        "Aplicativo para reservar partidas de futebol e pagar com Pix, construído com React Native e Expo.",
      "p4.live": "Site no ar",
      "p5.tag": "infraestrutura",
      "p5.title": "Infra Portfolio, uma nuvem de produção com custo recorrente zero",
      "p5.desc":
        "Arquitetura de referência para uma nuvem pessoal próxima de produção: três VMs Always Free, Coolify, runner efêmero do GitHub Actions, GHCR, PostgreSQL e Redis compartilhados, rotinas de backup e healthcheck, exemplos em OpenTofu e ADRs.",
      "p6.tag": "jogo em tempo real",
      "p6.title": "Movestop, um jogo de duelo online",
      "p6.desc":
        "Jogo de duelo online com servidor WebSocket autoritativo, campanha single-player, testes end-to-end e deploy automatizado via CI.",
      "p6.live": "Site no ar",
      "p7.tag": "ferramenta Rust",
      "p7.title": "Swaptop, monitor de swap em tempo real",
      "p7.desc":
        "TUI em Rust que monitora o uso de swap por processo no Linux, com gráficos ao vivo, compilação cruzada para Windows, releases via CI e publicação no crates.io. Mais de 160 estrelas no GitHub e menos de 5 MB de memória.",
      "p8.tag": "ferramenta de segurança",
      "p8.title": "SmartSec, análise de segurança assistida por LLM",
      "p8.desc":
        "TCC com TUI em Ratatui e modo headless, análise de achados assistida por LLM e execução real de Nmap/Nuclei em contêineres Podman rootless, com timeouts e limites de recursos.",
      "p9.tag": "agentes de IA",
      "p9.title": "Data Analysis Agent, ReAct + RAG",
      "p9.desc":
        "Agente híbrido do Hackathon de Dados da UFPR 2025 que alterna entre cálculos com Pandas e busca semântica RAG em PDFs, planilhas e CSVs, com índice vetorial persistido e demo pública.",
      "p10.tag": "infraestrutura de agentes",
      "p10.title": "sheeps, plano de controle para agentes autônomos",
      "p10.desc":
        "Workspace em Rust para orquestrar equipes de agentes de código autônomos: TUI, memória durável, registro de modelos multiconta, admissão determinística e agendador com espera por capacidade. Em desenvolvimento, com CI e uma suíte de testes extensa.",
      "p10.status": "Em desenvolvimento",
      "p11.tag": "plataforma de IA",
      "p11.title": "Trendia, uma plataforma de remix de imagens com IA",
      "p11.desc":
        "MVP pausado com backend em Rust (Axum, Tokio, Sea-ORM, PostgreSQL, Redis, RabbitMQ, S3) e frontend em React/TypeScript. Roteador de IA multiprovedor com fallback e moderação, gateways de pagamento com webhooks assinados e centenas de testes automatizados.",
      "tec.eyebrow": "Tecnologias & ferramentas",
      "tec.title": "O conjunto de ferramentas que uso no dia a dia",
      "tec.languages": "Linguagens",
      "tec.frontend": "Frontend & Web",
      "tec.backend": "Backend",
      "tec.mobile": "Mobile",
      "tec.databases": "Bancos e armazenamento",
      "tec.devops": "Cloud & DevOps",
      "tec.observability": "Observabilidade",
      "tec.ai": "IA & APIs de dados",
      "relatos.eyebrow": "Relatos de clientes",
      "relatos.title": "O que dizem sobre trabalhar comigo",
      "relato1.context": "Relato de cliente · AfroRetratos",
      "relato1.quote":
        "O Luís construiu a plataforma do AfroRetratos exatamente como imaginamos: rápida, fácil de usar e com um nível de acabamento que raramente vejo. Depois, fez o meu portfólio e a página de comunicação para bandas com o mesmo cuidado. A comunicação foi clara desde o primeiro dia, e cada detalhe foi tratado com cuidado. O resultado superou o que esperávamos. Recomendo sem hesitar.",
      "relato1.role": "Publicitária · AfroRetratos",
      "relato1.handle": "@isacreates.comm",
      "relato1.site": "Página de comunicação para bandas",
      "contato.eyebrow": "Agendamento & contato",
      "contato.title": "Vamos conversar sobre o seu projeto",
      "ag.badge": "Reunião de diagnóstico gratuita",
      "ag.title": "Agende uma conversa sem compromisso",
      "ag.p":
        "Precisa de um sistema sob medida, um aplicativo ou uma solução de IA para a sua empresa? Envie uma mensagem e vamos conversar sobre o seu projeto, sem custo e sem compromisso.",
      "ag.btn": "Chamar no WhatsApp",
      "ag.obs": "Atendimento online no mundo todo · Presencial em Curitiba, PR",
      "canais.title": "Outros canais de contato",
      "canais.email": "E-mail",
      "canais.location": "Localização",
      "canais.locationV": "Curitiba, PR · Brasil",
      "footer.text": "· Luís Otávio Silva Santos · Engenheiro Full-Stack e de IA · Curitiba, PR",
      "footer.back": "Voltar ao início ↑",
      "terminal.lines": [
        "luis-ota@curitiba: ~",
        "$ luis --stack",
        "lang .... python · typescript · rust",
        "backend . fastapi · axum · next.js",
        "ia ...... mcp · rag · agentes",
        "cloud ... coolify · actions · oracle",
        "dados ... postgresql · redis · s3",
        "ops ..... prometheus · grafana · e2e"
      ]
    }
  };

  var idioma = "en";

  try {
    if (localStorage.getItem(CHAVE) === "pt") idioma = "pt";
  } catch (e) {}

  function t(chave, lang) {
    var dic = DICIONARIO[lang || idioma] || DICIONARIO.en;
    var valor = dic[chave];
    return valor === undefined ? DICIONARIO.en[chave] : valor;
  }

  function aplicar(lang) {
    idioma = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      el.setAttribute("content", t(el.getAttribute("data-i18n-content")));
    });

    document.title = t("meta.title");
    setMeta("name", "description", t("meta.description"));
    setMeta("property", "og:title", t("meta.ogTitle"));
    setMeta("property", "og:description", t("meta.ogDescription"));
    setMeta("property", "og:locale", t("meta.ogLocale"));

    var html = document.documentElement;
    html.lang = lang === "pt" ? "pt-BR" : "en";
    html.setAttribute("data-lang", lang);

    document.querySelectorAll(".lang-opcao").forEach(function (botao) {
      var ativo = botao.getAttribute("data-lang") === lang;
      botao.setAttribute("aria-pressed", String(ativo));
    });

    try {
      localStorage.setItem(CHAVE, lang);
    } catch (e) {}

    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  function setMeta(atributo, valor, conteudo) {
    var el = document.querySelector("meta[" + atributo + '="' + valor + '"]');
    if (el) el.setAttribute("content", conteudo);
  }

  window.I18N = {
    t: t,
    get idioma() {
      return idioma;
    },
    linhasTerminal: function () {
      return t("terminal.lines");
    },
    trocar: aplicar
  };

  document.querySelectorAll(".lang-opcao").forEach(function (botao) {
    botao.addEventListener("click", function () {
      var alvo = botao.getAttribute("data-lang");
      if (alvo !== idioma) aplicar(alvo);
    });
  });

  // applies the saved language (or the default) when the script runs at the end of body
  aplicar(idioma);
})();
