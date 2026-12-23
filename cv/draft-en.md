# Cristopher Ettienne Scott Mendoza

**Backend / Full Stack Developer · Enterprise Integrations & Applied AI**

Puebla, Mexico (UTC−6, overlaps US business hours) · Open to remote roles
crisscottmendoza@gmail.com · [crisscott.dev/en](https://crisscott.dev/en/) · [github.com/crisscott](https://github.com/crisscott) · [linkedin.com/in/crisscott](https://www.linkedin.com/in/crisscott)

## Summary

Developer with 7+ years integrating enterprise systems: real-time order processing, electronic invoicing and legacy modernization with Java, Oracle, TypeScript and Next.js. I add AI to real software without handing it the critical decisions: I published an open-source Mexican e-invoice validator that runs as an MCP server, where validation is deterministic and the model only explains.

## Skills

- **Backend:** Java (8 to 25), Spring Boot, Hibernate, Node.js, Python (Flask), PHP (Laravel)
- **Frontend and mobile:** TypeScript, React, Next.js, Astro, React Native (Expo)
- **Applied AI:** Model Context Protocol (MCP) servers, Claude API, agentic coding (Claude Code, Codex), spec-driven development (GitHub Spec Kit)
- **Data:** Oracle (PL/SQL), PostgreSQL, MySQL, SQLite, Firebird
- **Integrations:** REST, SOAP, webhooks, RMI, SAP
- **Delivery and quality:** GitHub Actions, AWS (S3, CloudFront), Docker, Nginx, PM2, Maven, JUnit, Jest, Playwright

## Experience

### Programmer Analyst · Grupo Telnet
*January 2023 – present · Puebla, Mexico*

**Food delivery integration (DiDi, Rappi, Uber Eats) with a point-of-sale system**
- Designed and built the Java 8 backend that processes orders in real time via webhooks, using asynchronous processing (ThreadPoolExecutor) so the point of sale never blocks.
- Cut per-order processing time from 90 to 10 seconds by tuning threading and JDBC connections.
- Added retries for failed webhooks and sustained 50+ orders per minute, with RMI communication under 200 ms.
- Persisted orders in Oracle 19c through PL/SQL procedures and functions that enforce transactional consistency.

**Legacy modernization**
- Replaced an Oracle ADF 11 / WebLogic system with Next.js 14 and a Node.js REST API on Oracle 19c, with connection pooling for 50+ concurrent requests and PM2 clustering.
- Migrated the reporting system from ADF 11 / Java 6 to ADF 12c / Java 8.
- Refactored in-house invoicing for Mexico's e-invoice standard upgrade (CFDI 3.3 to 4.0).

**Other systems**
- Internal ordering (Next.js + Spring Boot) and cash delivery tracking (Next.js + Flask) applications.
- Oracle 19c to Firebird synchronization for the Microsip ERP (Java, JDBC).
- Maintenance of catalog, payroll and attendance modules in ADF 11 and PL/SQL.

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
