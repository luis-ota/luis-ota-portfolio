# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: business owners, managers, and founders in Brazil and abroad who need a
website, custom system, mobile app, automation, or AI solution, and are evaluating
who to hire. They usually arrive from LinkedIn, GitHub, or referral, often on
mobile, and want to judge competence quickly.

Secondary: recruiters and peers checking the same page for remote full-stack work.

## Product Purpose

A portfolio for Luís Otávio Silva Santos, full-stack and AI engineer
in Curitiba, PR. It presents services, selected projects, and technologies, then
converts interest into a direct WhatsApp conversation. Success means qualified
conversations and contacts.

## Positioning

Hands-on full-stack and AI engineer who ships outcomes across web, mobile,
automation, infrastructure, and AI, from first prototype to production. Five
years building software, two of them focused on applied AI, including a
production MCP server with 25 tools. Software carried by results, not by stack
buzzwords. Curitiba-based, available remotely.

## Operating Context

Contact flows through WhatsApp, e-mail, LinkedIn, and GitHub. The primary CTA
opens WhatsApp. The site is statically generated content served by a Bun HTTP
server, originally Brazilian Portuguese; English is now the default language
with a Brazilian Portuguese option. Deploys run through GitHub Actions, GHCR,
and Coolify.

## Capabilities and Constraints

- Static pages: HTML, CSS, and vanilla JS; no framework, no build step.
- Served by `server.ts` (Bun) in Docker; deploy runs through GitHub Actions,
  GHCR, and Coolify.
- Bilingual: English default on `/`, PT-BR default on `/creative`, client-side
  toggle, preference persisted.
- Confirmed facts only: five years building software (including freelance and
  personal projects), two years of applied AI, a production MCP server with 25
  tools, human-in-the-loop approvals, OAuth 2.1 + PKCE, Swaptop with 160+ GitHub
  stars, PUCPR Software Engineering graduating in December 2026, English B2, and
  the published contact details (WhatsApp, e-mail, LinkedIn, GitHub, location).
- Public, linkable projects: Infra Portfolio, Movestop, Swaptop, SmartSec, and
  the UFPR Data Analysis Agent (GitHub and live links where available). sheeps is
  in development and has no public link yet.
- Private products are named with live sites only, never repository names:
  Cryptolab, Wired Leads, Vitrines, and Peladafy. Trendia is a paused MVP with no
  link. No private repository names, secrets, internal hostnames, client data, or
  commercial details may be published.
- One client review is shown: Isabella Monteiro (@isacreates.comm), advertising
  professional (publicitária), about AfroRetratos. The current quote is a
  draft prepared at the owner's request and must be confirmed with her before it
  is treated as verified copy; only real, approved testimonials may be added.
- The review's Instagram link uses the stable `/instagram` redirect from
  `server.ts` (`INSTAGRAM_URL`), so the URL survives a handle change.
- Stack highlights include Python, TypeScript, Rust, Expo/React Native,
  PostgreSQL, CI/CD, observability, and zero-recurring-cost cloud infrastructure.
- SEO metadata, JSON-LD, robots.txt, and sitemap.xml must stay valid.
- Respect `prefers-reduced-motion`; keep the page lightweight and fast.

## Brand Commitments

Name and handle `luis-ota`. Luís Otávio operates as **Wired Layer Co.**, his
software studio; the company name appears in the about copy, spec sheet, footer,
metadata, and JSON-LD. Brazilian Portuguese voice in PT mode; direct,
plain-spoken, outcome-focused English in EN mode. No fabricated proof.

## Evidence on Hand

- Cryptolab: market analytics and paper-trading SaaS with a production MCP server
  (25 tools), human-approved write proposals, OAuth 2.1 + PKCE, background
  workers, and PostgreSQL. Live: https://cryptolab.wired.rs
- Wired Leads: AI-assisted prospecting with a user-configurable LLM provider and
  migration/AI-budget tests in CI. Live: https://leads.wired.rs
- Vitrines: creator storefront platform built as an Expo/React Native and Next.js
  monorepo. Live: https://vitrines.me
- Peladafy: React Native/Expo bookings and Pix payments. Live: https://peladafy.wired.rs
- Trendia: paused AI image-remix MVP with a Rust/Axum/Sea-ORM backend, a
  React/TypeScript frontend, a multi-provider AI router, and signed payment
  webhooks. No public link.
- Infra Portfolio: zero-recurring-cost reference cloud with Oracle Always Free,
  Coolify, GitHub Actions, GHCR, PostgreSQL, Redis, OpenTofu examples, and ADRs.
  Code: github.com/luis-ota/infra-portfolio
- Movestop: authoritative WebSocket duel game with E2E tests and CI deploy.
  Live: https://movestop.wired.rs · Code: github.com/luis-ota/movestop
- Swaptop: Rust TUI swap monitor, 160+ GitHub stars, published on crates.io.
  Code: github.com/luis-ota/swaptop
- SmartSec: Rust capstone with LLM-assisted security analysis and Nmap/Nuclei in
  rootless Podman. Code: github.com/luis-ota/smartsec-rust
- Data Analysis Agent: ReAct + RAG hybrid agent from the UFPR Data Hackathon 2025.
  Code: github.com/luis-ota/hackathon-ufpr-dados-2025
- sheeps: Rust multi-agent orchestration control plane, in development.
- AfroRetratos: live cultural platform (Next.js, React, PostgreSQL, Redis) with
  an event agenda and anonymous moderated community feed. The client review is
  about this project. Live: https://afroretratos.wired.rs
- Live site: https://portfolio.wired.rs
- Source: github.com/luis-ota/luis-ota-portfolio

## Product Principles

1. Outcome over technology: every claim ties to a real result.
2. Private by default: private products show a live site only, never a repository
   name, client data, or commercial detail.
3. English-first reach, Portuguese-native hospitality.
4. Fast, light, and accessible on any device.
5. A clear next step is always one action away.
