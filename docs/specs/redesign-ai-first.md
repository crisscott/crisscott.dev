# Spec: Rediseño AI-first de crisscott.dev

> Estado: **aprobada. Sin preguntas abiertas (ver §13)**. Rama de integración: `redesign/ai-first`.

## 1. Objetivo

Rehacer el portafolio para posicionar a Cristopher Scott como **developer fullstack que usa la IA como herramienta principal de desarrollo y que además integra IA en sistemas empresariales**.

El sitio atiende por igual a dos públicos:

| Público | Qué necesita ver en menos de 30 s | Acción que buscamos |
|---|---|---|
| Reclutadores y empresas que contratan | Seniority (más de 7 años), stack, cómo trabaja con IA y resultados medibles | Descargar el CV o escribir por LinkedIn o email |
| Clientes por proyecto | Qué problemas resuelve, casos con resultados y cómo es trabajar con él | Escribir para un proyecto (email o contacto) |

**Mensaje central (aprobado):**
- ES: *"Construyo software empresarial con IA como herramienta principal, y llevo la IA a tus sistemas."*
- EN: *"I build enterprise software with AI as my main tool, and bring AI into your systems."*

**Prueba viva:** el propio repo es parte del portafolio. Usa specs, ramas, CI, agentes y revisión automatizada, y la sección "Cómo trabajo con IA" enlaza a él.

## 2. Supuestos (corregir si no aplican)

1. El sitio sigue siendo **estático**: Astro con salida `static`, S3 y CloudFront. No hay backend ni formulario con servidor. El contacto es por `mailto:`, LinkedIn y GitHub.
2. **Español es el idioma por omisión** y vive en `/`. El inglés vive en `/en/`. Cada página tiene su par traducido; no hay traducción automática en el navegador.
3. Los **casos de estudio y el blog se escriben en Markdown o MDX** dentro del repo, con content collections de Astro. No hay CMS.
4. Los casos de estudio usan **los proyectos reales actuales** (delivery-POS, migración ADF, CRM, facturación). Como son propiedad de los empleadores, se documentan siguiendo las reglas de confidencialidad de §4.3. El caso con IA como funcionalidad es un **proyecto propio y público**: el Asistente CFDI (§4.5).
5. El diseño se **rehace desde cero**: identidad visual nueva, se mantienen tema claro y oscuro, y la terminal animada actual no es obligatoria.
6. El blog **sale con 1 a 2 notas** escritas por Cristopher, que la IA puede ayudar a redactar. Si no hay notas listas, la sección se oculta hasta tener contenido.

## 3. Mapa de capacidades

El rediseño agrupa cuatro capacidades que se pueden verificar por separado. Comparten una base, así que hay **una sola spec con una sección por módulo**, y el plan las construye en este orden.

| Módulo | Responsabilidad | Depende de |
|---|---|---|
| `foundation` | Sistema de diseño (tokens, tipografía, tema claro/oscuro), layout, i18n (rutas, diccionarios, selector de idioma), SEO base (meta, OG, hreflang, sitemap, favicon) | — |
| `landing` | Página principal: hero, propuesta de valor, "Cómo trabajo con IA", stack (técnico + IA), experiencia, casos destacados, CTA y contacto | foundation, case-studies (para destacados) |
| `case-studies` | Colección de casos, índice `/casos` (`/en/case-studies`) y página por caso | foundation |
| `blog` | Colección de notas, índice `/notas` (`/en/notes`), página por nota y RSS | foundation |

Orden de construcción: `foundation` → `case-studies`, `blog` (en paralelo) → `landing`.

## 4. Requisitos por módulo

### 4.1 `foundation`
- **Rutas:** `/` (ES) y `/en/` (EN) con el i18n routing de Astro (`defaultLocale: "es"`, `prefixDefaultLocale: false`).
- **Textos de interfaz:** viven en `src/i18n/{es,en}.ts` con las mismas claves. TypeScript falla si a un idioma le falta una clave.
- **Selector de idioma:** en la barra de navegación. Lleva a la página equivalente en el otro idioma, no a la portada.
- **Tema claro/oscuro:** sin parpadeo al cargar. Respeta `prefers-color-scheme` y recuerda la elección.
- **SEO:** `<title>` y description por página e idioma, `hreflang` en ambos sentidos, canonical, Open Graph y Twitter card con imagen, `sitemap.xml`, `robots.txt` y favicon (SVG más PNG para Apple).
- **CV:** solo existe en español. En `/en/` el botón dice "Download CV (Spanish)" hasta que exista la versión en inglés. Actualizar el contenido del CV es trabajo de Cristopher fuera de este repo.
- **Dirección visual:** la primera tarea de `foundation` es presentar **2 direcciones visuales** (paleta, tipografía y un hero de muestra) para que Cristopher elija una antes de construir el sistema de diseño.
- **Íconos:** dejan de cargarse desde el CDN `cdn.simpleicons.org` y se sirven desde el propio sitio.

### 4.2 `landing`
Secciones, en orden:
1. **Hero:** nombre, mensaje central, subtítulo con **+7 años** de experiencia (desde ago. 2019) y especialidad, y CTAs "Hablemos de un proyecto" y "Descargar CV".
2. **Qué hago:** 3 tarjetas: desarrollo fullstack acelerado con IA, integración de IA en sistemas (LLMs, agentes, MCP) e integración de sistemas empresariales.
3. **Cómo trabajo con IA:** el flujo spec → plan → ramas → agentes → revisión → CI, explicado en 4 a 6 pasos con enlace a este repo como ejemplo.
4. **Casos destacados:** 3 tarjetas que salen de `case-studies` (`featured: true`) y enlazan al caso completo.
5. **Stack:** técnico (actual, revisado) más **Stack de IA**: Claude Code (CLI y app de escritorio), Claude Desktop, Codex y servidores/herramientas MCP.
6. **Experiencia:** línea de tiempo, con los datos en `src/data/`.
7. **Contacto:** email, LinkedIn, GitHub y CV. **Sin teléfono.**

### 4.3 `case-studies`
- **Esquema de la colección:** `title`, `summary`, `role`, `period`, `stack[]`, `aiRole` (qué papel tuvo la IA: herramienta de desarrollo, funcionalidad del producto o ninguno), `metrics[]` (`{label, value}`), `featured`, `lang`, `translationKey` y `links?` (solo enlaces reales, nunca `#`).
- **Página de cada caso:** contexto → problema → solución → resultado (métricas) → papel de la IA → stack.
- **Mínimo para lanzar:** 5 casos en ES y EN: los 4 actuales más el Asistente CFDI, que es el único con IA como funcionalidad del producto y lleva enlaces reales a repo y demo.
- **Confidencialidad (proyectos del empleador):**
  - Se cuenta el **problema, el enfoque, la arquitectura a alto nivel, el rol de Cristopher y el resultado**. Nada de código, nombres de sistemas internos, endpoints, esquemas de BD, nombres de clientes ni capturas de pantallas internas.
  - Los diagramas se hacen desde cero y son genéricos (por ejemplo "POS ← adaptador ← webhooks de plataformas de delivery").
  - Las métricas se publican en términos relativos o redondeados ("−90 % de latencia", "50+ pedidos/min") y solo si Cristopher confirma que son publicables.
  - Se marca como "Proyecto para [empresa]". Sin enlaces a repos ni demos privadas.
  - Cuando haga falta mostrar código, se usa un **proyecto propio y público** que reproduce el patrón con datos ficticios (por ejemplo, un servidor MCP de ejemplo). Ese proyecto sí enlaza a GitHub.

### 4.4 `blog`
- **Esquema:** `title`, `description`, `pubDate`, `updatedDate?`, `tags[]`, `lang`, `translationKey?` y `draft`.
- Las notas pueden existir en un solo idioma. En ese caso, el índice del otro idioma no las muestra.
- RSS por idioma: `/rss.xml` y `/en/rss.xml`.
- Si no hay ninguna nota publicada, el enlace "Notas" no aparece en la navegación.

### 4.5 Caso con IA: Asistente CFDI (proyecto externo)

Proyecto propio, open source y con datos ficticios. Vive en **su propio repositorio** con su propia spec. Este sitio solo lo documenta como caso de estudio cuando tenga una versión publicada.

- **Qué hace:** valida CFDI 4.0 (XML) y explica los problemas en lenguaje claro.
  - Validación determinista: estructura contra los XSD oficiales del SAT, cadena original (XSLT oficial), verificación del sello con el certificado y reglas de negocio (totales, impuestos, catálogos).
  - Capa de IA (LLM): explica cada error en español o inglés, sugiere cómo corregirlo y extrae los datos clave a JSON.
  - La IA **no decide** si un CFDI es válido. Eso lo resuelve la validación determinista; la IA explica.
- **Cómo se usa:** como CLI y como **servidor MCP**, para que Claude Code, Claude Desktop o Codex validen y expliquen CFDIs como herramienta.
- **Stack:** Java 25 LTS, SDK oficial de MCP para Java y Saxon-HE (XSLT 2.0 para la cadena original). El LLM se usa a través de la API de Claude.
- **Por qué Java:** XSD, XSLT 2.0 y firmas XML vienen resueltos en el ecosistema, y es el stack principal de Cristopher.
- **Fuera de alcance:** timbrado, integración con PACs, datos fiscales reales y almacenamiento de CFDIs.
- **Qué muestra el caso en el portafolio:** el problema, la arquitectura (validación determinista + capa de IA + MCP), una demo grabada usándolo desde un agente y el enlace al repo.
- **Dependencia:** si el proyecto no está publicado cuando el resto del rediseño esté listo, el sitio puede lanzar con 4 casos y sumar este después. Esa decisión la toma Cristopher.

## 5. Stack técnico

- Node 26 LTS, pnpm 12, Astro 7 (static), React 19 solo para islas interactivas y Tailwind CSS 4.
- **Dependencias nuevas propuestas** (se agregan con aprobación, ver §10, y respetando la antigüedad mínima de 7 días de `pnpm-workspace.yaml`): `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/rss`, `@astrojs/check` y `typescript`.
- `framer-motion` se mantiene solo si una animación lo justifica. Para revelar al hacer scroll basta con CSS (`@starting-style` / `animation-timeline`).

## 6. Comandos

```
nvm use                          # Node 26
pnpm install                     # en CI: --frozen-lockfile
pnpm dev                         # http://localhost:4321
pnpm build                       # build de producción en dist/
pnpm preview                     # sirve dist/
pnpm check                       # astro check (tipos y contenido) — nuevo
pnpm audit --audit-level high
```

## 7. Estructura del proyecto

```
src/
  content/
    cases/{es,en}/*.mdx      → casos de estudio
    notes/{es,en}/*.mdx      → blog
  content.config.ts          → esquemas de colecciones (zod)
  i18n/{es,en}.ts, utils.ts  → diccionarios y helpers de idioma
  data/                      → experiencia, stack, stack de IA
  components/
    sections/                → secciones de la landing
    ui/                      → piezas reutilizables (Button, Card, Tag, Icon)
    layout/                  → Navbar, Footer, LanguagePicker, ThemeToggle
  layouts/                   → BaseLayout, ArticleLayout
  pages/
    index.astro, casos/, notas/        → ES
    en/index.astro, en/case-studies/, en/notes/ → EN
public/                      → favicon, og, cv-es.pdf (cv-en.pdf cuando exista)
docs/specs/, docs/plan.md    → specs y plan
```

## 8. Estilo de código

- Componentes `.astro` por omisión. `.tsx` solo para lo interactivo (tema, menú móvil).
- Ningún texto visible queda escrito a mano en un componente: sale del diccionario i18n o de la colección.
- Clases de Tailwind compuestas con `cn()` (`clsx` + `tailwind-merge`).

```astro
---
import { t } from "@/i18n/utils";
import type { Lang } from "@/i18n/utils";
interface Props { lang: Lang }
const { lang } = Astro.props;
---
<section id="how-i-work" aria-labelledby="how-i-work-title" class="py-24">
  <h2 id="how-i-work-title" class="text-3xl font-semibold">{t(lang, "howIWork.title")}</h2>
</section>
```

## 9. Estrategia de verificación

El proyecto no tiene tests y no se agregará un framework de pruebas. La verificación descansa en:
- **Tipos y contenido:** `pnpm check` debe pasar. Los esquemas zod validan cada caso y cada nota, y faltar una clave de i18n rompe los tipos.
- **Build:** `pnpm build` sin warnings nuevos. CI corre check, audit y build en cada PR.
- **Revisión visual por PR:** se revisa en el navegador a 375 px y 1280 px, con tema claro y oscuro, en ES y EN.
- **Lighthouse** (móvil) sobre el build antes del PR final a `main`.

## 10. Límites

- **Siempre:** trabajar en ramas `feat/*` que salen de `redesign/ai-first`; correr `pnpm check` y `pnpm build` antes de cada commit; no poner atribución de IA en commits ni PRs (ver `AGENTS.md`); mantener ES y EN sincronizados en el mismo PR; usar solo enlaces reales.
- **Preguntar antes:** agregar dependencias o excepciones a `minimumReleaseAge` / `allowBuilds`; cambiar el workflow de deploy o la infraestructura de AWS; publicar datos personales nuevos (teléfono, ubicación); inventar métricas o proyectos.
- **Nunca:** hacer push a `main`; publicar en un caso de estudio código o datos de clientes o de empleadores; afirmar experiencia o resultados que Cristopher no confirmó.

## 11. Criterios de éxito

- [ ] `/` y `/en/` completas, con selector de idioma que lleva a la página equivalente.
- [ ] El hero comunica las dos facetas (dev con IA e integrador de IA) y tiene dos CTAs.
- [ ] La sección "Cómo trabajo con IA" enlaza a este repo.
- [ ] 5 casos en ES y EN (incluye el Asistente CFDI con repo público enlazado) y ningún enlace `#`.
- [ ] El blog funciona con RSS por idioma, o queda oculto si no hay notas.
- [ ] Lighthouse móvil: Performance ≥ 95, Accessibility = 100, Best Practices ≥ 95 y SEO = 100, en ambos idiomas.
- [ ] LCP < 2.5 s y CLS < 0.1. Ninguna petición a CDNs de terceros para íconos.
- [ ] `hreflang`, canonical, OG, sitemap y favicon presentes. Sin 404 en la consola.
- [ ] Sin scroll horizontal a 375 px. Contraste AA en tema claro y oscuro.
- [ ] `pnpm check`, `pnpm build` y `pnpm audit --audit-level high` en verde en CI.

## 12. Fuera de alcance

- Formulario de contacto con backend, analítica con cookies y CMS.
- Más idiomas además de ES y EN.
- Migrar el deploy a OIDC (se hará en una tarea aparte de `chore`).

## 13. Preguntas abiertas

Ninguna por ahora. Las métricas quedaron decididas (§14, #8 y #10).

## 14. Decisiones registradas

| # | Pregunta | Decisión |
|---|---|---|
| 1 | Mensaje central | Se aprueba el borrador de §1 |
| 2 | Caso con IA | Proyecto propio y público: Asistente CFDI en Java, con su propio repo (§4.5) |
| 3 | Stack de IA | Claude Code (CLI y escritorio), Claude Desktop, Codex y herramientas MCP |
| 4 | Teléfono | Se quita del sitio |
| 5 | CV | Solo ES por ahora; Cristopher lo actualizará. EN muestra "CV (Spanish)" |
| 6 | Dirección visual | Se proponen 2 direcciones como primera tarea de `foundation` |
| 7 | Años | "+7 años" |
| 8 | Métricas de delivery-POS | Se publican "−90 % de latencia (90 s → 10 s)" y "50+ pedidos/min", que ya eran públicas |
| 9 | Empleador en los casos | Nombre real ("Proyecto para Grupo Telnet"); las plataformas de delivery (DiDi, Rappi, Uber Eats) se nombran |
| 10 | Casos de Criteria (2019–2022) | Se publica "2 h → 15 min" de facturación; nombre real de la empresa; IA: ninguno en CRM y facturación |
