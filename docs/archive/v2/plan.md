# Plan de implementación: rediseño AI-first

> Spec: [`docs/specs/redesign-ai-first.md`](specs/redesign-ai-first.md) (aprobada). Rama de integración: `redesign/ai-first`.
> Cada tarea es **una rama `feat/*`, `chore/*` o `docs/*` y un PR hacia `redesign/ai-first`**. Marca la casilla cuando el PR se fusione.

## Resumen

Rehacer crisscott.dev como sitio bilingüe (ES en `/`, EN en `/en/`) con nueva identidad visual, casos de estudio, notas y una landing que presente a Cristopher como developer que trabaja con IA y además la integra en sistemas. El orden sigue el mapa de la spec: `foundation` → `case-studies` y `blog` (en paralelo) → `landing` → pulido y lanzamiento.

## Decisiones de arquitectura

- **Subrutas en producción con una CloudFront Function.** CloudFront lee S3 como bucket privado (REST), así que `/en/` responde hoy 403 en vez de servir `en/index.html`. Una CloudFront Function de *viewer request* reescribe `/<ruta>/` a `/<ruta>/index.html`, y la distribución muestra `404.html` como página de error. Se mantiene `build.format: "directory"` y URLs limpias (`/en/`, `/casos/delivery-pos/`).
- **i18n nativo de Astro:** `defaultLocale: "es"` y `prefixDefaultLocale: false`. Los diccionarios tipados en `src/i18n/` hacen que faltar una clave en un idioma rompa `pnpm check`.
- **Contenido en content collections** con esquemas zod (`src/content.config.ts`). Cada caso o nota existe por idioma y se empareja con su traducción mediante `translationKey`.
- **Convivencia durante la migración.** Las tareas de base cambian layout y estilos sin romper las secciones actuales. La landing nueva reemplaza a la vieja sección por sección, y el código viejo se borra al final (T16).
- **Menos JavaScript:** las animaciones de scroll pasan a CSS. `framer-motion` se elimina en T16 si ya nada lo usa.
- **Dependencias nuevas** (`@astrojs/check`, `typescript`, `@astrojs/sitemap`, `@astrojs/mdx`, `@astrojs/rss`): quedan aprobadas en la spec §5, siempre que cumplan la regla de 7 días de antigüedad mínima.

## Grafo de dependencias

```
T1 check ─┬─ T2 CloudFront (infra, lo hace Cristopher)
          ├─ T3 direcciones visuales ── T4 tokens + layout ─┐
          └─ T5 i18n base ──────────────────────────────────┴─ T6 nav/footer ── T7 SEO
                                                                    │
                     ┌──────────────────────────────────────────────┤
                     ▼                                              ▼
          T8 → T9 → T10 casos                              T11 notas (+ T12 contenido)
                     │                                              │
                     └──────────────┬───────────────────────────────┘
                                    ▼
              T13 hero → T14 cómo trabajo → T15 casos/stack → T16 experiencia/contacto/limpieza
                                    ▼
                         T17 pulido y Lighthouse → T18 lanzamiento
```

## Tareas

### Fase 0: Preparación

- [x] **T1 · `chore/astro-check`: verificación de tipos y contenido**
  - Agregar `@astrojs/check` y `typescript`, el script `check`, el alias `@/*` → `src/*` en `tsconfig.json` y el paso `pnpm check` en `ci.yml`.
  - **Acepta:** `pnpm check` corre sin errores sobre el código actual y el CI lo ejecuta antes del build.
  - **Verifica:** `pnpm check && pnpm build`; CI en verde.
  - **Archivos:** `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `.github/workflows/ci.yml`, y los arreglos de tipos que salgan. · **Tamaño:** S

- [x] **T2 · Infra: subrutas y 404 en CloudFront** ⚠️ *riesgo alto, va temprano*
  - Crear y asociar una CloudFront Function (viewer request): las rutas que terminan en `/` sirven su `index.html`, y las rutas sin extensión ni `/` final redirigen con 301 a la versión con `/`.
  - **Aplicado el 2026-12-05:** función `crisscott-index-rewrite` (LIVE) asociada al behavior por defecto de la distribución `E22AHYSYZ5PWWR`. Se probó con una subruta temporal en S3: `/x/` → 200 y `/x` → 301.
  - La distribución **ya tenía** una respuesta de error 403 → `/404.html` (404). Empieza a funcionar en cuanto `404.html` exista (T7 → T18); en T18 solo se verifica.
  - **Quién:** el agente con el perfil AWS `portfolio-infra` (mínimo privilegio), con confirmación de Cristopher antes de cada cambio.
  - **Acepta:** `https://www.crisscott.dev/en/` (después de T5) y cualquier subruta existente devuelven 200. Una ruta inexistente devuelve 404 con la página del sitio.
  - **Verifica:** `curl -I` a `/`, `/en/`, `/en` y `/no-existe/`.
  - **Archivos:** `infra/cloudfront/index-rewrite.js` (referencia versionada) y `index-rewrite.test.mjs`. · **Tamaño:** S

### Fase 1: Base (`foundation`)

- [x] **T3 · `docs/visual-direction`: elegir la dirección visual**
  - Proponer 2 direcciones (paleta clara/oscura, tipografía, tono y un hero de muestra) como maquetas que no se publican. Cristopher elige una y la decisión se anota en `docs/design/direction.md`.
  - **Hecho:** se eligió "Nocturne Editorial" (generada en Google Stitch) después de descartar dos maquetas propias y una propuesta de Stitch. Ver `docs/design/direction.md`.
  - **Acepta:** existe `direction.md` con la dirección elegida, los tokens de color, las fuentes y su escala.
  - **Verifica:** Cristopher aprueba la dirección.
  - **Archivos:** `docs/design/direction.md`. · **Tamaño:** S

- [x] **T4 · `feat/design-tokens`: sistema de diseño y layout base**
  - Tokens en `global.css` (`@theme` de Tailwind 4), fuentes servidas por el propio sitio, `BaseLayout.astro` con tema claro/oscuro sin parpadeo y piezas `ui/` (Button, Card, Tag, `cn()`).
  - **Acepta:** el sitio actual se renderiza con los tokens nuevos sin romperse; el tema persiste y no parpadea al cargar.
  - **Verifica:** `pnpm check && pnpm build`; revisión visual a 375 y 1280 px en ambos temas.
  - **Archivos:** `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/ui/{Button,Card,Tag}.astro`, `src/lib/cn.ts`. · **Tamaño:** M
  - **Depende de:** T1, T3

- [x] **T5 · `feat/i18n-base`: rutas y diccionarios ES/EN**
  - Configurar i18n en `astro.config.mjs`; crear `src/i18n/{es,en}.ts` y `utils.ts` (`t()`, `getLang()`, `localizePath()`) y la página `/en/` mínima.
  - Actualizar `AGENTS.md`: el contenido es bilingüe y ES y EN se cambian en el mismo PR.
  - **Acepta:** `/` y `/en/` generan HTML con `lang` correcto; si falta una clave en `en.ts`, `pnpm check` falla.
  - **Verifica:** `pnpm check && pnpm build`; existe `dist/en/index.html`.
  - **Archivos:** `astro.config.mjs`, `src/i18n/{es,en,utils}.ts`, `src/pages/en/index.astro`, `AGENTS.md`. · **Tamaño:** M
  - **Depende de:** T1

- [x] **T6 · `feat/navigation`: barra de navegación, selector de idioma y footer**
  - Navbar, menú móvil, ThemeToggle, LanguagePicker (lleva a la página equivalente) y Footer rehechos con los tokens y las traducciones. La navegación oculta "Notas" si no hay ninguna publicada.
  - **Acepta:** desde cualquier página, el selector lleva a su par en el otro idioma; el menú móvil funciona con teclado.
  - **Verifica:** revisión en navegador ES/EN, 375 y 1280 px, solo con teclado.
  - **Archivos:** `src/components/layout/{Navbar,MobileMenu,LanguagePicker,ThemeToggle,Footer}.*`. · **Tamaño:** M
  - **Depende de:** T4, T5

- [x] **T7 · `feat/seo-base`: SEO, favicon y sitemap**
  - Componente `Seo.astro` (title, description, canonical, `hreflang` en ambos sentidos, Open Graph y Twitter), favicon SVG más `apple-touch-icon`, `robots.txt`, `@astrojs/sitemap`, imagen OG por idioma y `404.astro`.
  - **Acepta:** el `<head>` de `/` y `/en/` tiene hreflang cruzado y canonical; existe `sitemap-index.xml`; la consola ya no muestra el 404 del favicon.
  - **Verifica:** `pnpm build` e inspección de `dist/`; validación del HTML del `<head>`.
  - **Archivos:** `src/components/Seo.astro`, `public/{favicon.svg,apple-touch-icon.png,robots.txt,og-*.png}`, `src/pages/404.astro`, `astro.config.mjs`. · **Tamaño:** M
  - **Depende de:** T6

#### ✅ Checkpoint A: base
- [ ] `pnpm check`, `pnpm build` y CI en verde.
- [ ] `/` y `/en/` navegables con tema y selector de idioma.
- [ ] T2 aplicado: probar `/en/` en un despliegue de prueba o justo después del lanzamiento (ver Riesgos).
- [ ] Cristopher revisa antes de seguir.

### Fase 2: Contenido (`case-studies` y `blog`, en paralelo)

- [x] **T8 · `feat/case-studies-schema`: colección y página de un caso**
  - Esquema `cases` en `src/content.config.ts` (spec §4.3), `@astrojs/mdx` y página de detalle ES/EN (`/casos/[slug]/` y `/en/case-studies/[slug]/`), con el caso **delivery-POS** en ambos idiomas siguiendo las reglas de confidencialidad.
  - **Acepta:** el caso se ve completo en ES y EN; un caso con un campo faltante rompe `pnpm check`.
  - **Verifica:** `pnpm check && pnpm build`; revisión visual.
  - **Archivos:** `src/content.config.ts`, `src/content/cases/{es,en}/delivery-pos.mdx`, `src/pages/casos/[slug].astro`, `src/pages/en/case-studies/[slug].astro`, `src/layouts/ArticleLayout.astro`. · **Tamaño:** M
  - **Depende de:** Checkpoint A

- [x] **T9 · `feat/case-studies-index`: índice de casos y segundo caso**
  - Páginas `/casos/` y `/en/case-studies/`, más el caso **migración ADF → Next.js** en ES y EN.
  - **Acepta:** el índice lista los casos del idioma activo, con su enlace a la versión en el otro idioma.
  - **Archivos:** `src/pages/casos/index.astro`, `src/pages/en/case-studies/index.astro`, `src/content/cases/{es,en}/adf-migration.mdx`. · **Tamaño:** M
  - **Depende de:** T8

- [x] **T10 · `docs/case-studies-content`: casos CRM y facturación**
  - Redactar en ES y EN los casos **CRM integral** y **automatización de facturación** (CFDI y SAP).
  - **Acepta:** 4 casos en ambos idiomas, ningún enlace `#` y métricas solo si están confirmadas (spec §13).
  - **Verifica:** Cristopher revisa la exactitud y la confidencialidad.
  - **Archivos:** `src/content/cases/{es,en}/{crm,invoicing}.mdx`. · **Tamaño:** S

- [x] **T11 · `feat/notes`: notas con RSS**
  - Esquema `notes`, `@astrojs/rss`, páginas de índice y detalle ES/EN y `rss.xml` por idioma, con `draft` respetado. Se incluye una nota de ejemplo en `draft: true` para probar el flujo.
  - **Acepta:** con 0 notas publicadas no hay enlace "Notas" ni páginas generadas; con 1 nota publicada aparecen el índice, el detalle y el RSS.
  - **Verifica:** construir con la nota en borrador y publicada; validar el RSS.
  - **Archivos:** `src/content.config.ts`, `src/pages/notas/{index,[slug]}.astro`, `src/pages/en/notes/{index,[slug]}.astro`, `src/pages/{rss.xml,en/rss.xml}.ts`. · **Tamaño:** M
  - **Depende de:** Checkpoint A (puede ir en paralelo a T8–T10)

- [x] **T12 · Contenido: 1 o 2 notas** *(Cristopher, con ayuda de la IA)*
  - **Acepta:** al menos una nota publicada, o la decisión explícita de lanzar sin notas.
  - **Decisión (2026-12-05):** se lanza sin notas. `como-construyo-este-sitio` sigue como borrador; el enlace "Notas", el índice y el RSS aparecen solos al publicar la primera nota.
  - **Depende de:** T11

#### ✅ Checkpoint B: contenido
- [x] 4 casos en ES/EN; notas funcionando (o desactivadas a propósito).
- [ ] Cristopher revisa la confidencialidad de los casos.

### Fase 3: Landing (`landing`)

- [x] **T13 · `feat/landing-hero`: hero y "Qué hago"**
  - Hero con el mensaje central, "+7 años" y CTAs ("Hablemos de un proyecto" y CV), más 3 tarjetas de "Qué hago". Reemplaza el hero y la terminal actuales en `/` y `/en/`.
  - **Acepta:** se entiende la propuesta sin hacer scroll en 375 px; los CTAs funcionan; en EN el CV dice "(Spanish)".
  - **Archivos:** `src/components/sections/{Hero,WhatIDo}.astro`, `src/pages/index.astro`, `src/pages/en/index.astro`, `src/i18n/{es,en}.ts`. · **Tamaño:** M
  - **Depende de:** Checkpoint A

- [x] **T14 · `feat/landing-how-i-work`: "Cómo trabajo con IA"**
  - El flujo spec → plan → ramas → agentes → revisión → CI en 4 a 6 pasos, con enlace a este repo.
  - **Archivos:** `src/components/sections/HowIWork.astro`, `src/i18n/{es,en}.ts`, páginas index. · **Tamaño:** S
  - **Depende de:** T13

- [x] **T15 · `feat/landing-cases-stack`: casos destacados y stacks**
  - 3 casos destacados leídos de la colección (`featured: true`), stack técnico revisado y stack de IA (Claude Code, Claude Desktop, Codex, MCP), con íconos propios (sin `cdn.simpleicons.org`).
  - **Acepta:** no hay peticiones a CDNs de íconos; las tarjetas enlazan a los casos.
  - **Archivos:** `src/components/sections/{FeaturedCases,Stack}.astro`, `src/data/{techStack,aiStack}.ts`, `src/assets/icons/*`. · **Tamaño:** M
  - **Depende de:** T13, T9

- [x] **T16 · `feat/landing-experience-contact`: experiencia, contacto y limpieza**
  - Línea de experiencia desde `src/data/experience.ts` y contacto sin teléfono. Se borran los componentes viejos (`TerminalHero`, `Welcome`, `AboutSection`, `ProjectsSection`, `RevealOnScroll`, `Layout.astro`), los SVG sin uso de `public/` y `framer-motion` si ya nada lo usa.
  - **Acepta:** no queda código de la landing anterior; el número de teléfono no aparece en ningún archivo.
  - **Verifica:** `pnpm check && pnpm build`; `grep` del teléfono sin resultados.
  - **Archivos:** `src/components/sections/{Experience,Contact}.astro`, `src/data/experience.ts` y los borrados. · **Tamaño:** M
  - **Depende de:** T15

#### ✅ Checkpoint C: landing completa
- [x] `/` y `/en/` tienen todas las secciones de la spec §4.2.
- [x] Recorrido completo en ES y EN, ambos temas, 375 y 1280 px.

### Fase 4: Pulido y lanzamiento

- [x] **T17 · `fix/a11y-perf`: accesibilidad, rendimiento y Lighthouse**
  - Recorrido con teclado, contraste AA, `prefers-reduced-motion` y Lighthouse móvil en `/`, `/en/`, un caso y una nota, corrigiendo hasta cumplir la spec §11.
  - **Acepta:** Performance ≥ 95, Accessibility 100, Best Practices ≥ 95, SEO 100; LCP < 2.5 s; CLS < 0.1.
  - **Resultado (2026-12-05):** Lighthouse 13.6.0 móvil sobre `pnpm preview` da 100/100/100/100 en `/`, `/en/`, `/casos/delivery-pos/`, `/en/case-studies/` y una nota publicada a modo de prueba (LCP ≤ 1.8 s, CLS ≤ 0.021). El recorrido con teclado sigue un orden lógico y todos los elementos muestran el foco. Correcciones: el botón de email ya no se sale de la tarjeta a 375 px, y con movimiento reducido la constelación aparece sin retraso.
  - **Tamaño:** S–M (depende de lo que salga)

- [ ] **T18 · Lanzamiento: PR `redesign/ai-first` → `main`**
  - `public/cv.pdf` reemplazado por una versión sin teléfono: se eliminó el texto (no solo se tapó) y la línea de contacto se recentró.
  - Requiere T2 aplicado. Verificar que la respuesta de error 403 → `/404.html` (estado 404) funciona justo después del deploy. Fusionar, seguir el deploy y verificar en producción todas las rutas, `sitemap`, `robots`, OG y 404.
  - **Acepta:** todos los criterios de la spec §11 verificados en producción.

### Después del lanzamiento

- [x] **T19 · Caso Asistente CFDI.** Cuando el proyecto externo (spec §4.5) tenga una versión pública: caso en ES/EN con demo y enlace al repo, marcado como destacado.
  - Hecho con la release `v0.1.0` (2026-12-10): `src/content/cases/{es,en}/cfdi-assistant.mdx`, destacado con `order: 3` (facturación y CRM pasan a 4 y 5) e imagen de la demo en `src/assets/cases/`, enlazada a la grabación completa del repo.

## Paralelización

- T2 (infra) puede hacerse en cualquier momento antes de T18. Conviene hacerlo pronto.
- T5 puede avanzar en paralelo a T3 y T4.
- Después del Checkpoint A, la cadena T8 → T9 → T10 y la cadena T11 → T12 son independientes.
- T13 puede empezar después del Checkpoint A, pero T15 espera a T9 por los casos destacados.

## Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Las subrutas dan 403 en CloudFront | **Alto**: `/en/`, casos y notas no cargarían en producción | T2 temprano. Antes de T18, probar con `curl` una subruta ya publicada (por ejemplo subir a S3 un `test/index.html` de prueba) |
| El contenido depende de Cristopher (métricas, notas, revisión de confidencialidad) | Medio: puede frenar Checkpoint B | Redactar borradores con IA; T12 permite lanzar sin notas; las métricas no confirmadas se omiten |
| Una dependencia nueva no tiene versión con 7 días de antigüedad | Bajo | Usar la versión madura anterior; no agregar excepciones sin preguntar |
| La rama de integración se aleja mucho de `main` | Medio | Integrar `main` en `redesign/ai-first` cuando `main` cambie; los arreglos urgentes en producción van a `main` |
| El lanzamiento cambia todo de golpe | Medio | Checkpoints con revisión; T18 se verifica en producción ruta por ruta y se puede revertir el merge si algo falla |

## Preguntas abiertas

- **T2:** ¿lo aplicas tú en la consola de AWS, o me das acceso con AWS CLI para hacerlo yo (con tu confirmación antes de cada cambio)?
- **Métricas publicables** (spec §13): se pueden confirmar más adelante; se necesitan hasta T8–T10.
