# Cristopher Ettienne Scott Mendoza

**Backend / Full Stack Developer · Enterprise Integrations & Applied AI**

Puebla, Mexico (UTC−6, overlaps US business hours) · Open to remote roles
crisscottmendoza@gmail.com · [crisscott.dev/en](https://crisscott.dev/en/) · [github.com/crisscott](https://github.com/crisscott) · [linkedin.com/in/crisscott](https://www.linkedin.com/in/crisscott)

## Summary

Developer with 7+ years integrating enterprise systems: online ordering, payments, electronic invoicing and legacy modernization with Java, Oracle, Python, TypeScript and Next.js. I take AI to production without handing it the critical decisions: an MCP server and an agent that query sales data under access rules, and an open-source Mexican e-invoice validator where the model only explains.

## Skills

- **Backend:** Java (8 to 25), Spring Boot, Hibernate, Node.js, Python (FastAPI), PHP (Laravel)
- **Frontend and mobile:** TypeScript, React, Next.js, Astro, React Native (Expo)
- **Applied AI:** Model Context Protocol (MCP) servers, agents (Google ADK, Gemini), Claude API, agentic coding (Claude Code, Codex), spec-driven development (GitHub Spec Kit)
- **Data:** Oracle (PL/SQL), PostgreSQL, MySQL, SQLite, Firebird, Redis
- **Integrations:** REST, SOAP, webhooks, RMI, OAuth 2.0, payments (NetPay), SAP
- **Delivery and quality:** GitHub Actions, AWS (S3, CloudFront), Docker, Nginx, PM2, Maven, JUnit, Jest, Playwright

## Experience

### Programmer Analyst · Grupo Telnet
*January 2023 – present · Puebla, Mexico*

**AI on enterprise data**
- Built an MCP server (Python, FastAPI) that lets Claude, ChatGPT and Gemini query sales, purchasing and attendance data in Oracle: 15 read-only tools, OAuth 2.0 and access limited to each user's branches.
- Built an agent (Google ADK, Gemini) that turns business questions into SQL and reports with charts. Every query is validated before it runs: allowed tables plus mandatory branch and date filters.
- Integrated it into a Next.js and TypeScript sales dashboard I also built, with OTP verification and single sign-on.

**Online ordering, payments and delivery**
- Built the DiDi Food and Justo integrations with the point of sale, and have led the evolution of the Uber Eats and Rappi ones since 2024: they receive orders via webhooks, store them in Oracle 19c and deliver them to each branch over RMI.
- Migrated all four to Java 25 and Tomcat 11, with 1,800+ automated tests and a minimum coverage gate in CI.
- Uber Eats, Rappi and DiDi together account for 900,000+ orders a year.
- Main developer of the online ordering platform (Next.js, Java), with NetPay card payments and 3DS, and of the FastAPI microservices for Uber Direct deliveries and payment links.
- Self-service kiosk in Next.js, with Windows and Android apps.

**Modernization and internal systems**
- Migrated the reporting system from ADF 11 / Java 6 to ADF 12c / Java 8, and the customer self-invoicing portal to Java 25.
- Implemented Mexico's CFDI 4.0 e-invoice standard in the in-house invoicing system, which used version 3.3.
- Integrated Oracle sales and inventory with the Microsip ERP (Java, JDBC, Firebird).
- Development and maintenance of the administration and HR systems (Oracle ADF, PL/SQL).

### Software Developer · Criteria Inteligencia de Negocios
*August 2019 – December 2022 · Puebla, Mexico*

- Automated invoicing from SAP (custom XML, tax-authority stamping and PDF delivery), cutting batch time from 2 hours to 15 minutes.
- Built a Laravel and MySQL CRM for accounting, payroll and sales leads, integrated with Mexican tax authority (SAT) services and SAP (SOAP).

## Personal projects

**[CFDI Assistant](https://github.com/crisscott/cfdi-assistant)** · Java 25, MCP, Claude API · MIT license
- Validates Mexican CFDI 4.0 e-invoices (schema, digital seal and tax rules) with 250+ finding codes, including the payments, payroll, foreign trade and goods transport complements.
- Runs as a CLI or as an MCP server in Claude Code, Claude Desktop and Codex, with installers that don't require Java.
- 1,900+ automated tests, with releases published from CI on Linux, macOS and Windows.
- Privacy by design: validates offline; the AI explanation is optional and never receives the full invoice.

**Finanzas** · React Native (Expo), TypeScript, SQLite · personal Android app, private repository
- Offline-first finance app covering accounts, credit cards, installment purchases, recurring payments and reminders.
- Encrypted local database, fingerprint lock and automatic backups; amounts are computed in integer cents to avoid rounding errors.
- 690+ unit, integration and end-to-end tests, with the Android installer built in CI.

**[crisscott.dev](https://github.com/crisscott/crisscott.dev)** · Astro, React, TypeScript, AWS
- Bilingual site for technical notes and projects, with CI/CD to S3 and CloudFront.

**[Breakout](https://github.com/crisscott/breakout)** · Godot 4, GDScript, GitHub Actions · [play in the browser](https://crisscott.itch.io/breakout)
- My first video game, finished and published; each version ships automatically to GitHub Releases and itch.io.

## Education

**B.Eng. in Information and Communication Technologies** · Instituto Tecnológico de Puebla · 2014 – 2019
Focus on Business Intelligence.

## Languages

Spanish (native) · English (B2, upper-intermediate)
