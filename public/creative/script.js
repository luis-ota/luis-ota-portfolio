// portfolio neo · language (PT default, EN optional) and page details

(function () {
  "use strict";

  var CHAVE = "luis-ota:lang";

  var DICIONARIO = {
    en: {
      "meta.title": "luís otávio · professional portfolios and software · wired layer co.",
      "meta.description":
        "professional portfolios for actors, freelancers, content creators, and photographers, plus custom software. full-stack and AI engineering by wired layer co.",
      "meta.ogTitle": "luís otávio · professional portfolios and software · wired layer co.",
      "meta.ogDescription":
        "professional portfolios and custom software: web, mobile, automation, and AI by wired layer co.",
      "meta.ogLocale": "en_US",
      "meta.ogLocaleAlt": "pt_BR",
      "pular": "skip to content",
      "nav.aria": "main navigation",
      "nav.idioma": "language",
      "nav.sobre": "about",
      "nav.servicos": "services",
      "nav.projetos": "projects",
      "nav.relatos": "reviews",
      "nav.contato": "contact",
      "nav.classico": "classic version",
      "cartaz.kicker": "I build your",
      "cartaz.palavra": "portfolio",
      "cartaz.oficio": "professional",
      "cartaz.publico":
        'for <strong>actors, freelancers, content creators, and photographers</strong>',
      "cartaz.lead":
        "identity, structure, and the site itself: a portfolio at the level of your work. all from the same studio that ships web, mobile, automation, and AI.",
      "cartaz.cta": "message on WhatsApp",
      "cartaz.whats": "WhatsApp",
      "whatsapp.message":
        "Hi Luís! I came from your portfolio and would like to know how it works.",
      "sobre.palavra": "who builds",
      "sobre.p1":
        "I'm <strong>Luís Otávio</strong>, a full-stack and AI engineer in Curitiba and the person behind <strong>Wired Layer Co.</strong> I build portfolios and the systems that carry them: web applications, mobile apps, automations, and AI. I have five years of experience building software, two of them focused on applied AI.",
      "sobre.p2":
        "every portfolio is made for the person, not for a template: what you do, who you want to reach, and how the work should be seen. then the same hands build the site, deploy it, and keep it running.",
      "ficha.nome": "name",
      "ficha.funcao": "role",
      "ficha.funcaoV": "full-stack & AI engineer",
      "ficha.formacao": "education",
      "ficha.formacaoV": "software engineering · PUCPR · Dec 2026",
      "ficha.local": "location",
      "ficha.localV": "Curitiba, PR · Brazil",
      "ficha.foco": "focus",
      "ficha.focoV": "portfolios · web · mobile · AI · infrastructure",
      "ficha.dispo": "availability",
      "ficha.dispoV": "projects and partnerships",
      "servicos.rotulo": "what I build",
      "servicos.titulo": "a portfolio, and everything around it",
      "destaque.selo": "signature service",
      "destaque.titulo": "professional portfolio",
      "destaque.publico": "for actors, freelancers, content creators, and photographers",
      "destaque.texto":
        "from the first conversation to the site online: how your work is organized, written, and presented, plus a fast site you can share in any bio.",
      "destaque.l1": "portfolio site, ready to share",
      "destaque.l2": "structure and presentation of your work",
      "destaque.l3": "texts, sections, and calls to action",
      "destaque.l4": "domain, deploy, and updates",
      "destaque.cta": "start my portfolio",
      "precos.titulo": "prices",
      "precos.p1": "complete portfolio",
      "precos.p2": "simple changes after delivery",
      "precos.p3": "more complex changes",
      "s1.title": "web & custom systems",
      "s1.p":
        "web platforms, panels, dashboards, and landing pages with Next.js, React, TypeScript, and PostgreSQL, from prototype to production.",
      "s2.title": "mobile apps",
      "s2.p":
        "cross-platform apps with Expo (React Native) or Flutter, integrated with APIs, payments, and push notifications.",
      "s3.title": "automation & API integration",
      "s3.p":
        "Python services and scripts that automate repetitive work, consolidate spreadsheets and reports, and connect platforms through APIs, webhooks, and queues.",
      "s4.title": "infrastructure, deploy & reliability",
      "s4.p":
        "Linux, Docker, Coolify, GitHub Actions, Cloudflare, and Tailscale. from static site deploys to full applications, with CI/CD, observability, and backups.",
      "s5.title": "AI engineering",
      "s5.p":
        "production MCP servers, agents, and RAG pipelines with human-in-the-loop approvals, tool calling, and AI cost controls.",
      "projetos.rotulo": "selected projects",
      "projetos.titulo": "work that is already out there",
      "p0.tag": "cultural platform",
      "p0.title": "AfroRetratos cultural platform with anonymous feed",
      "p0.desc":
        "event agenda, institutional pages, and an anonymous community feed with moderation, built for a collective of advertising and cinema students at PUCPR.",
      "p0.live": "live site",
      "p1.tag": "creator storefronts",
      "p1.title": "Vitrines, storefronts for creators",
      "p1.desc":
        "creator storefront platform built as an Expo/React Native and Next.js monorepo, with a shared TypeScript codebase and a production deploy.",
      "p2.tag": "mobile bookings",
      "p2.title": "Peladafy, bookings and payments for football matches",
      "p2.desc":
        "mobile app for booking football matches and paying with Pix, built with React Native and Expo.",
      "p3.tag": "AI SaaS",
      "p3.title": "Cryptolab, market analytics with a production MCP server",
      "p3.desc":
        "market analytics and paper-trading platform with an MCP server exposing 25 tools to the in-product AI chat and external clients, with human-approved writes, OAuth 2.1, and PostgreSQL.",
      "p4.tag": "Rust tooling",
      "p4.title": "Swaptop, a real-time swap monitor",
      "p4.desc":
        "Rust TUI that monitors Linux swap usage per process, with live graphs and a crates.io package. 160+ GitHub stars and under 5 MB of memory.",
      "p5.tag": "portfolio · actress",
      "p5.title": "Isabella Monteiro's portfolio, actress",
      "p5.desc":
        "portfolio site for a theater and audiovisual actress in Curitiba: career, works, and professional contact.",
      "p6.tag": "landing page · bands",
      "p6.title": "band communications, with Isabella Monteiro",
      "p6.desc":
        "landing page and portfolio for band-focused communications: services, real work, and a direct line to WhatsApp for independent musicians.",
      "p7.tag": "AI prospecting",
      "p7.title": "Wired Leads, AI-assisted prospecting",
      "p7.desc":
        "tool that consolidates public business data, scores opportunities, and drafts outreach with a user-configurable LLM provider.",
      "p8.tag": "real-time game",
      "p8.title": "Movestop, an online duel game",
      "p8.desc":
        "online duel game with an authoritative WebSocket server, a single-player campaign, end-to-end tests, and automated deployment through CI.",
      "p9.tag": "security tooling",
      "p9.title": "SmartSec, LLM-assisted security analysis",
      "p9.desc":
        "B.S. capstone with a Ratatui TUI and headless mode, LLM-assisted finding analysis, and real Nmap/Nuclei execution in rootless Podman containers, with timeouts and resource limits.",
      "relatos.rotulo": "client review",
      "relato.quote":
        "Luís built the AfroRetratos platform exactly as we envisioned: fast, easy to use, and with a level of finish I rarely see. then he built my portfolio and the band communications page with the same care: identity, copy, and a site that actually looks like me. communication was clear from day one, and the result went beyond what we expected.",
      "relato.cargo": "advertising professional · AfroRetratos",
      "relato.site": "band communications ➚",
      "tec.rotulo": "tools",
      "tec.titulo": "what the work is made with",
      "tec.linguagens": "languages",
      "tec.front": "frontend & web",
      "tec.back": "backend",
      "tec.mobile": "mobile",
      "tec.dados": "databases & storage",
      "tec.devops": "cloud & DevOps",
      "tec.obs": "observability",
      "tec.ia": "AI & data APIs",
      "fim.kicker": "let's make",
      "fim.palavra": "your portfolio",
      "fim.oficio": "this semester",
      "fim.lead":
        "a free diagnostic conversation, online, anywhere in the world. bring what you have, even if it is only an idea.",
      "fim.cta": "message on WhatsApp",
      "canais.whats": "WhatsApp",
      "canais.email": "email",
      "rodape.direitos": "all rights reserved.",
      "rodape.classico": "classic version"
    },

    pt: {
      "meta.title": "luís otávio · portfólios profissionais e software · wired layer co.",
      "meta.description":
        "portfólios profissionais para atores, freelancers, criadores de conteúdo e fotógrafos, e software sob medida. engenharia full-stack e de IA pela wired layer co.",
      "meta.ogTitle": "luís otávio · portfólios profissionais e software · wired layer co.",
      "meta.ogDescription":
        "portfólios profissionais e software sob medida: web, mobile, automação e IA pela wired layer co.",
      "meta.ogLocale": "pt_BR",
      "meta.ogLocaleAlt": "en_US",
      "pular": "pular para o conteúdo",
      "nav.aria": "navegação principal",
      "nav.idioma": "idioma",
      "nav.sobre": "sobre",
      "nav.servicos": "serviços",
      "nav.projetos": "projetos",
      "nav.relatos": "relatos",
      "nav.contato": "contato",
      "nav.classico": "versão clássica",
      "cartaz.kicker": "eu desenvolvo seu",
      "cartaz.palavra": "portfólio",
      "cartaz.oficio": "profissional",
      "cartaz.publico":
        'para <strong>atores, freelancers, criadores de conteúdo e fotógrafos</strong>',
      "cartaz.lead":
        "identidade, estrutura e o site: um portfólio do nível do seu trabalho. tudo pelo mesmo estúdio que entrega web, mobile, automação e IA.",
      "cartaz.cta": "chamar no WhatsApp",
      "cartaz.whats": "WhatsApp",
      "whatsapp.message":
        "Oi, Luís! Vim pelo site e quero fazer um portfólio. Pode me contar como funciona?",
      "sobre.palavra": "quem constrói",
      "sobre.p1":
        "sou o <strong>Luís Otávio</strong>, engenheiro full-stack e de IA em Curitiba, e a pessoa por trás da <strong>Wired Layer Co.</strong> Construo portfólios e os sistemas que os sustentam: aplicações web, aplicativos, automações e IA. Há cinco anos construo software, com dois anos focados em IA aplicada.",
      "sobre.p2":
        "cada portfólio é feito para a pessoa, não para um modelo: o que você faz, quem quer alcançar e como o trabalho deve ser visto. depois, as mesmas mãos constroem o site, colocam no ar e mantêm rodando.",
      "ficha.nome": "nome",
      "ficha.funcao": "função",
      "ficha.funcaoV": "engenheiro full-stack e de IA",
      "ficha.formacao": "formação",
      "ficha.formacaoV": "engenharia de software · PUCPR · dez 2026",
      "ficha.local": "localização",
      "ficha.localV": "Curitiba, PR · Brasil",
      "ficha.foco": "foco",
      "ficha.focoV": "portfólios · web · mobile · IA · infraestrutura",
      "ficha.dispo": "disponibilidade",
      "ficha.dispoV": "projetos e parcerias",
      "servicos.rotulo": "o que eu construo",
      "servicos.titulo": "um portfólio, e tudo em volta dele",
      "destaque.selo": "serviço principal",
      "destaque.titulo": "portfólio profissional",
      "destaque.publico": "para atores, freelancers, criadores de conteúdo e fotógrafos",
      "destaque.texto":
        "da primeira conversa ao site no ar: como o seu trabalho é organizado, escrito e apresentado, mais um site rápido para colocar em qualquer bio.",
      "destaque.l1": "site de portfólio, pronto para compartilhar",
      "destaque.l2": "estrutura e apresentação do seu trabalho",
      "destaque.l3": "textos, seções e chamadas para ação",
      "destaque.l4": "domínio, deploy e atualizações",
      "destaque.cta": "começar meu portfólio",
      "precos.titulo": "valores",
      "precos.p1": "portfólio completo",
      "precos.p2": "mudanças simples depois da entrega",
      "precos.p3": "mudanças mais complexas",
      "s1.title": "web & sistemas sob medida",
      "s1.p":
        "plataformas web, painéis, dashboards e landing pages com Next.js, React, TypeScript e PostgreSQL, do protótipo à produção.",
      "s2.title": "aplicativos mobile",
      "s2.p":
        "aplicativos multiplataforma com Expo (React Native) ou Flutter, integrados a APIs, pagamentos e notificações push.",
      "s3.title": "automação & integração de APIs",
      "s3.p":
        "serviços e rotinas em Python que automatizam trabalho repetitivo, consolidam planilhas e relatórios e conectam plataformas por APIs, webhooks e filas.",
      "s4.title": "infraestrutura, deploy & confiabilidade",
      "s4.p":
        "Linux, Docker, Coolify, GitHub Actions, Cloudflare e Tailscale. do deploy de sites estáticos a aplicações completas, com CI/CD, observabilidade e backups.",
      "s5.title": "engenharia de IA",
      "s5.p":
        "servidores MCP, agentes e pipelines RAG em produção, com aprovação humana, tool calling e controle de custos de IA.",
      "projetos.rotulo": "projetos em destaque",
      "projetos.titulo": "trabalhos que já estão por aí",
      "p0.tag": "plataforma cultural",
      "p0.title": "plataforma cultural AfroRetratos com feed anônimo",
      "p0.desc":
        "agenda de eventos, páginas institucionais e feed anônimo da comunidade com moderação, feito para um coletivo de estudantes de publicidade e cinema da PUCPR.",
      "p0.live": "site no ar",
      "p1.tag": "lojas para criadores",
      "p1.title": "Vitrines, lojas digitais para criadores",
      "p1.desc":
        "plataforma de lojas digitais para criadores construída como monorepo Expo/React Native e Next.js, com base TypeScript compartilhada e deploy em produção.",
      "p2.tag": "reservas mobile",
      "p2.title": "Peladafy, reservas e pagamentos para partidas de futebol",
      "p2.desc":
        "aplicativo para reservar partidas de futebol e pagar com Pix, construído com React Native e Expo.",
      "p3.tag": "SaaS de IA",
      "p3.title": "Cryptolab, análise de mercado com servidor MCP em produção",
      "p3.desc":
        "plataforma de análise de mercado e paper trading com servidor MCP que expõe 25 ferramentas ao chat de IA do produto e a clientes externos, com escrita aprovada por humanos, OAuth 2.1 e PostgreSQL.",
      "p4.tag": "ferramenta Rust",
      "p4.title": "Swaptop, monitor de swap em tempo real",
      "p4.desc":
        "TUI em Rust que monitora o uso de swap por processo no Linux, com gráficos ao vivo e publicação no crates.io. mais de 160 estrelas no GitHub e menos de 5 MB de memória.",
      "p5.tag": "portfólio · atriz",
      "p5.title": "portfólio de Isabella Monteiro, atriz",
      "p5.desc":
        "site de portfólio para atriz de teatro e audiovisual em Curitiba: trajetória, trabalhos e contato profissional.",
      "p6.tag": "landing page · bandas",
      "p6.title": "comunicação para bandas, com Isabella Monteiro",
      "p6.desc":
        "landing page e portfólio de comunicação especializada em bandas e músicos independentes: serviços, trabalhos reais e contato direto no WhatsApp.",
      "p7.tag": "prospecção com IA",
      "p7.title": "Wired Leads, prospecção assistida por IA",
      "p7.desc":
        "ferramenta de prospecção que consolida dados públicos de empresas, pontua oportunidades e redige abordagens com um provedor de LLM configurável pelo usuário.",
      "p8.tag": "jogo em tempo real",
      "p8.title": "Movestop, um jogo de duelo online",
      "p8.desc":
        "jogo de duelo online com servidor WebSocket autoritativo, campanha single-player, testes end-to-end e deploy automatizado via CI.",
      "p9.tag": "ferramenta de segurança",
      "p9.title": "SmartSec, análise de segurança assistida por LLM",
      "p9.desc":
        "TCC com TUI em Ratatui e modo headless, análise de achados assistida por LLM e execução real de Nmap/Nuclei em contêineres Podman rootless, com timeouts e limites de recursos.",
      "relatos.rotulo": "relato de cliente",
      "relato.quote":
        "o Luís construiu a plataforma do AfroRetratos exatamente como imaginamos: rápida, fácil de usar e com um nível de acabamento que raramente vejo. depois, fez também o meu portfólio e a página de comunicação para bandas, com o mesmo cuidado: identidade, textos e um site com a minha cara. a comunicação foi clara desde o primeiro dia, e o resultado superou o que esperávamos.",
      "relato.cargo": "publicitária · AfroRetratos",
      "relato.site": "comunicação para bandas ➚",
      "tec.rotulo": "ferramentas",
      "tec.titulo": "com o que o trabalho é feito",
      "tec.linguagens": "linguagens",
      "tec.front": "frontend & web",
      "tec.back": "backend",
      "tec.mobile": "mobile",
      "tec.dados": "bancos e armazenamento",
      "tec.devops": "cloud & DevOps",
      "tec.obs": "observabilidade",
      "tec.ia": "IA & APIs de dados",
      "fim.kicker": "vamos fazer",
      "fim.palavra": "o seu portfólio",
      "fim.oficio": "neste semestre",
      "fim.lead":
        "uma conversa de diagnóstico gratuita, online, de qualquer lugar. traga o que você tem, mesmo que seja só a ideia.",
      "fim.cta": "chamar no WhatsApp",
      "canais.whats": "WhatsApp",
      "canais.email": "e-mail",
      "rodape.direitos": "todos os direitos reservados.",
      "rodape.classico": "versão clássica"
    }
  };

  var idioma = "pt";
  try {
    if (localStorage.getItem(CHAVE) === "en") idioma = "en";
  } catch (e) {}

  function t(chave) {
    var valor = DICIONARIO[idioma][chave];
    return valor === undefined ? DICIONARIO.en[chave] : valor;
  }

  function setMeta(conteudo) {
    var el = document.querySelector('meta[name="description"]');
    if (el) el.setAttribute("content", conteudo);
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
    setMeta(t("meta.description"));

    document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (el) {
      el.setAttribute(
        "href",
        "https://wa.me/5541998798238?text=" + encodeURIComponent(t("whatsapp.message"))
      );
    });

    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.documentElement.setAttribute("data-lang", lang);

    document.querySelectorAll(".idioma-opcao").forEach(function (botao) {
      botao.setAttribute("aria-pressed", String(botao.getAttribute("data-lang") === lang));
    });

    try {
      localStorage.setItem(CHAVE, lang);
    } catch (e) {}

    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  document.querySelectorAll(".idioma-opcao").forEach(function (botao) {
    botao.addEventListener("click", function () {
      var alvo = botao.getAttribute("data-lang");
      if (alvo !== idioma) aplicar(alvo);
    });
  });

  /* ---------- e-mail: restores mailto if Cloudflare obfuscates ---------- */
  var linkEmail = document.querySelector("a[data-email]");
  if (linkEmail) linkEmail.setAttribute("href", "mailto:" + linkEmail.getAttribute("data-email"));

  /* ---------- sheet reveal ---------- */
  var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var folhas = document.querySelectorAll(".folha");
  if (!reduzido && "IntersectionObserver" in window) {
    var observador = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    folhas.forEach(function (folha) {
      observador.observe(folha);
    });
  } else {
    folhas.forEach(function (folha) {
      folha.classList.add("visivel");
    });
  }

  /* ---------- year ---------- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());

  aplicar(idioma);
})();
