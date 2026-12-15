# Research: El blog como sección principal

## 1. Slug de etiqueta

- **Decisión**: `tagSlug(texto)` hace lo siguiente:
  - normaliza con NFD;
  - quita los diacríticos y pasa a minúsculas;
  - reemplaza todo lo que no sea `a-z0-9` por `-`;
  - recorta los `-` de los extremos.

  Ejemplos: "Flujo de trabajo" → `flujo-de-trabajo`, "IA" → `ia`, "C#" → `c`. Si dos textos dan el mismo slug en un idioma, comparten página y se muestra el primero en orden alfabético.
- **Por qué**: cumple el caso límite de la spec sin dependencias y es determinista.
- **Alternativas**: el paquete `slugify` (dependencia innecesaria) o un mapa manual de etiquetas (no escala).

## 2. Tiempo de lectura

- **Decisión**: `readingTime(cuerpo)` = `max(1, ceil(palabras / 200))`. Las palabras se cuentan en el cuerpo MDX sin las líneas `import`/`export` ni las etiquetas JSX, y el código sí cuenta. Se calcula en el build desde `entry.body`.
- **Por qué**: FR-002 fija la fórmula. El código también se lee, y sin `remark` extra no hace falta otra dependencia.
- **Alternativas**: `reading-time` o un plugin de remark (dependencias) o excluir el código (subestima las notas técnicas).

## 3. Notas relacionadas, anterior y siguiente

- **Decisión**:
  - **Anterior y siguiente**: por `pubDate` dentro del mismo idioma.
  - **Relacionadas**: hasta 3 del mismo idioma, sin la nota misma ni la anterior y la siguiente. Se ordenan por número de etiquetas compartidas (por slug), luego por fecha más reciente; si faltan, se completan con las más recientes. Si no queda ninguna, la sección no se muestra.
- **Por qué**: es el criterio de la spec. Quitar la anterior y la siguiente evita repetir la misma nota dos veces al pie cuando hay pocas notas.
- **Alternativas**: relacionadas por similitud de texto (costoso y opaco) o mostrar duplicados.

## 4. Rutas de etiqueta e idioma

- **Decisión**:
  - Las rutas son `/notas/etiquetas/<slug>/` y `/en/notes/tags/<slug>/`. Se arman con `tagPath(slug, lang)` sin pasar por `localizePath`, porque esta solo traduce el primer segmento.
  - En una página de etiqueta, el selector de idioma lleva a la misma etiqueta si existe en el otro idioma; si no, al índice de notas de ese idioma; y si tampoco hay notas, a su portada.
  - Una nota sin traducción ahora lleva al índice de notas del otro idioma (antes llevaba a la portada), o a la portada si no hay notas.
- **Por qué**: es la aclaración del 2026-12-15 y evita un 404.
- **Alternativas**: generalizar `translatedSections` a segmentos anidados (más complejo para dos rutas).

## 5. SEO de la nota

- **Decisión**: `Seo.astro` gana dos props, `type` (`website` | `article`) y `article` (fechas y etiquetas). Con `article` emite:
  - `og:type=article`, `article:published_time`, `article:modified_time` y `article:tag`;
  - un `<script type="application/ld+json">` con `BlogPosting`: `headline`, `description`, `datePublished`, `dateModified`, `inLanguage`, `url`, `image`, `keywords`, `author` (`Person`, con nombre y URL del sitio) y `mainEntityOfPage`.

  El índice, las etiquetas y las notas usan `og-notes-<lang>.png`.
- **Por qué**: FR-005 y la aclaración de la imagen genérica. El JSON-LD es datos, no JavaScript que se ejecute, así que no afecta a SC-005.
- **Alternativas**: imagen generada por nota (fuera de alcance) o microdatos en el HTML (más ruido en los componentes).

## 6. Imagen Open Graph del blog

- **Decisión**: `design/brand/og-notes-{es,en}.svg`, con la misma base que `og-es.svg` (fondo, retícula y campo de partículas):
  - etiqueta mono "Notas técnicas" / "Technical notes";
  - el titular "Notas sobre IA, software empresarial y desarrollo" / "Notes on AI, enterprise software and development";
  - `crisscott.dev/notas`.

  Se exporta a PNG de 1200 × 630 con el comando documentado en `identity.md` › "Recursos de marca".
- **Por qué**: reutiliza el proceso de v3.0.0, sin herramientas nuevas.

## 7. Resaltado de código (FR-007)

- **Decisión**: se mantiene el tema `css-variables` de Shiki con los tokens actuales. El contraste medido sobre `surface-2` es:

  | Tema | text | muted | link (cadenas) | signal (comentarios) |
  |---|---|---|---|---|
  | Oscuro (`#1f2124`) | 13,77 | 6,47 | 9,08 | 5,00 |
  | Claro (`#f1f1ef`) | 15,71 | 5,57 | 6,29 | 4,93 |

  Todo pasa AA (≥ 4,5:1). Se documenta en `identity.md` y se revisa en el navegador con una nota con código.
- **Por qué**: ya cumple; cambiar colores sin necesidad agrega riesgo.

## 8. Navegación

- **Decisión**: en `navItems`, "Notas" pasa al primer lugar y mantiene `requiresNotes`.
- **Por qué**: FR-006.

## 9. Las 3 notas (SC-001)

- **Decisión**: el agente redacta 3 borradores en español con `draft: true`, a partir de trabajo público:
  1. "Validar facturas CFDI desde Claude Code con un servidor MCP": tutorial con el Asistente CFDI v0.4.0. No trata sobre Cristopher ni sobre el sitio.
  2. "Una IA que explica pero no decide": el diseño del Asistente CFDI, donde la validación es determinista y la IA queda en capa aparte, y la prueba con un modelo "hostil".
  3. "Cómo construyo este sitio con specs y agentes de IA": reescribe el borrador actual con el flujo real (Spec Kit, PRs, CI y CloudFront).

  Cristopher aprueba, corrige o reemplaza cada una; solo entonces se quita `draft`.
- **Por qué**: la aclaración del 2026-12-15 y el Principio IV.
