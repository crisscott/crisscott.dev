# Spec: Rediseño AI-first de crisscott.dev

> Estado: **borrador para revisión**. Rama de integración: `redesign/ai-first`.

## 1. Objetivo

Rehacer el portafolio para posicionar a Cristopher Scott como **developer fullstack que usa la IA como herramienta principal de desarrollo y que además integra IA en sistemas empresariales**.

El sitio atiende por igual a dos públicos:

| Público | Qué necesita ver en menos de 30 s | Acción que buscamos |
|---|---|---|
| Reclutadores y empresas que contratan | Seniority (más de 7 años), stack, cómo trabaja con IA y resultados medibles | Descargar el CV o escribir por LinkedIn o email |
| Clientes por proyecto | Qué problemas resuelve, casos con resultados y cómo es trabajar con él | Escribir para un proyecto (email o contacto) |

**Mensaje central (borrador, a validar):**
- ES: *"Construyo software empresarial con IA como herramienta principal, y llevo la IA a tus sistemas."*
- EN: *"I build enterprise software with AI as my main tool, and bring AI into your systems."*

**Prueba viva:** el propio repo es parte del portafolio. Usa specs, ramas, CI, agentes y revisión automatizada, y la sección "Cómo trabajo con IA" enlaza a él.

## 2. Supuestos (corregir si no aplican)

1. El sitio sigue siendo **estático**: Astro con salida `static`, S3 y CloudFront. No hay backend ni formulario con servidor. El contacto es por `mailto:`, LinkedIn y GitHub.
2. **Español es el idioma por omisión** y vive en `/`. El inglés vive en `/en/`. Cada página tiene su par traducido; no hay traducción automática en el navegador.
3. Los **casos de estudio y el blog se escriben en Markdown o MDX** dentro del repo, con content collections de Astro. No hay CMS.
4. Los casos de estudio usan **los proyectos reales actuales** (delivery-POS, migración ADF, CRM, facturación) y **al menos uno nuevo con IA**, que Cristopher proporciona. Si un proyecto es privado, se describe sin código ni enlaces.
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
- **Íconos:** dejan de cargarse desde el CDN `cdn.simpleicons.org` y se sirven desde el propio sitio.

### 4.2 `landing`
Secciones, en orden:
1. **Hero:** nombre, mensaje central, subtítulo con años de experiencia y especialidad, y CTAs "Hablemos de un proyecto" y "Descargar CV".
2. **Qué hago:** 3 tarjetas: desarrollo fullstack acelerado con IA, integración de IA en sistemas (LLMs, agentes, MCP) e integración de sistemas empresariales.
3. **Cómo trabajo con IA:** el flujo spec → plan → ramas → agentes → revisión → CI, explicado en 4 a 6 pasos con enlace a este repo como ejemplo.
4. **Casos destacados:** 3 tarjetas que salen de `case-studies` (`featured: true`) y enlazan al caso completo.
5. **Stack:** técnico (actual, revisado) más **Stack de IA** (herramientas y modelos que Cristopher usa de verdad).
6. **Experiencia:** línea de tiempo, con los datos en `src/data/`.
7. **Contacto:** email, LinkedIn, GitHub y CV.

### 4.3 `case-studies`
- **Esquema de la colección:** `title`, `summary`, `role`, `period`, `stack[]`, `aiRole` (qué papel tuvo la IA: herramienta de desarrollo, funcionalidad del producto o ninguno), `metrics[]` (`{label, value}`), `featured`, `lang`, `translationKey` y `links?` (solo enlaces reales, nunca `#`).
- **Página de cada caso:** contexto → problema → solución → resultado (métricas) → papel de la IA → stack.
- **Mínimo para lanzar:** 4 casos en ES y EN, al menos 1 con IA como funcionalidad del producto.

### 4.4 `blog`
- **Esquema:** `title`, `description`, `pubDate`, `updatedDate?`, `tags[]`, `lang`, `translationKey?` y `draft`.
- Las notas pueden existir en un solo idioma. En ese caso, el índice del otro idioma no las muestra.
- RSS por idioma: `/rss.xml` y `/en/rss.xml`.
- Si no hay ninguna nota publicada, el enlace "Notas" no aparece en la navegación.

## 5. Stack técnico

- Node 26 LTS, Astro 7 (static), React 19 solo para islas interactivas y Tailwind CSS 4.
- **Dependencias nuevas propuestas** (se agregan con aprobación, ver §10): `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/rss`, `@astrojs/check` y `typescript`.
- `framer-motion` se mantiene solo si una animación lo justifica. Para revelar al hacer scroll basta con CSS (`@starting-style` / `animation-timeline`).

## 6. Comandos

```
nvm use                          # Node 26
npm run dev                      # http://localhost:4321
npm run build                    # build de producción en dist/
npm run preview                  # sirve dist/
npm run check                    # astro check (tipos y contenido) — nuevo
npm audit --audit-level=high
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
public/                      → favicon, og, cv-es.pdf, cv-en.pdf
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
- **Tipos y contenido:** `npm run check` debe pasar. Los esquemas zod validan cada caso y cada nota, y faltar una clave de i18n rompe los tipos.
- **Build:** `npm run build` sin warnings nuevos. CI corre check, audit y build en cada PR.
- **Revisión visual por PR:** se revisa en el navegador a 375 px y 1280 px, con tema claro y oscuro, en ES y EN.
- **Lighthouse** (móvil) sobre el build antes del PR final a `main`.

## 10. Límites

- **Siempre:** trabajar en ramas `feat/*` que salen de `redesign/ai-first`; correr `check` y `build` antes de cada commit; mantener ES y EN sincronizados en el mismo PR; usar solo enlaces reales.
- **Preguntar antes:** agregar dependencias; cambiar el workflow de deploy o la infraestructura de AWS; publicar datos personales nuevos (teléfono, ubicación); inventar métricas o proyectos.
- **Nunca:** hacer push a `main`; publicar en un caso de estudio código o datos de clientes o de empleadores; afirmar experiencia o resultados que Cristopher no confirmó.

## 11. Criterios de éxito

- [ ] `/` y `/en/` completas, con selector de idioma que lleva a la página equivalente.
- [ ] El hero comunica las dos facetas (dev con IA e integrador de IA) y tiene dos CTAs.
- [ ] La sección "Cómo trabajo con IA" enlaza a este repo.
- [ ] Al menos 4 casos en ES y EN, uno con IA como funcionalidad, y ningún enlace `#`.
- [ ] El blog funciona con RSS por idioma, o queda oculto si no hay notas.
- [ ] Lighthouse móvil: Performance ≥ 95, Accessibility = 100, Best Practices ≥ 95 y SEO = 100, en ambos idiomas.
- [ ] LCP < 2.5 s y CLS < 0.1. Ninguna petición a CDNs de terceros para íconos.
- [ ] `hreflang`, canonical, OG, sitemap y favicon presentes. Sin 404 en la consola.
- [ ] Sin scroll horizontal a 375 px. Contraste AA en tema claro y oscuro.
- [ ] `npm run check`, `npm run build` y `npm audit --audit-level=high` en verde en CI.

## 12. Fuera de alcance

- Formulario de contacto con backend, analítica con cookies y CMS.
- Más idiomas además de ES y EN.
- Migrar el deploy a OIDC (se hará en una tarea aparte de `chore`).

## 13. Preguntas abiertas

1. **Mensaje central:** ¿te representa el borrador de §1 o prefieres otro enfoque o tono?
2. **Caso con IA:** ¿qué proyecto (o proyectos) con IA como funcionalidad podemos documentar? ¿Hay métricas que se puedan publicar?
3. **Stack de IA:** ¿qué herramientas y modelos usas de verdad hoy (Claude Code, MCP, Cursor, Copilot, APIs de LLM, n8n, etc.)?
4. **Teléfono:** hoy el sitio publica tu número. ¿Lo mantenemos o lo quitamos y dejamos solo email y LinkedIn?
5. **CV:** ¿tienes versión en inglés? ¿Actualizamos el PDF con el nuevo posicionamiento?
6. **Dirección visual:** ¿tienes referencias (sitios que te gusten) o colores o tipografía preferidos? Si no, se propondrán 2 direcciones antes de implementar.
7. **Años de experiencia:** ¿"+7 años" (desde ago. 2019) es correcto?
