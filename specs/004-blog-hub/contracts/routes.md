# Contrato: rutas y metadatos del blog

## Rutas

| ES | EN | Se genera si |
|---|---|---|
| `/notas/` | `/en/notes/` | Hay ≥ 1 nota publicada en el idioma |
| `/notas/<slug>/` | `/en/notes/<slug>/` | Por cada nota publicada |
| `/notas/etiquetas/<tag>/` | `/en/notes/tags/<tag>/` | Por cada etiqueta usada en notas publicadas del idioma |
| `/rss.xml` | `/en/rss.xml` | Hay ≥ 1 nota publicada en el idioma |

No hay `/notas/etiquetas/` ni paginación.

## Selector de idioma

| Página | Destino en el otro idioma |
|---|---|
| Nota con traducción | La nota traducida (con `hreflang`) |
| Nota sin traducción | El índice de notas del otro idioma; si no existe, su portada. Sin `hreflang` |
| Índice de notas | El índice del otro idioma; si no existe, su portada |
| Etiqueta | La misma etiqueta (mismo slug) en el otro idioma; si no existe, el índice de notas; si tampoco, la portada |

## Página de nota (mínimo visible)

- Título y descripción.
- Fecha de publicación y, si existe, de actualización.
- Tiempo de lectura ("6 min de lectura" / "6 min read").
- Etiquetas enlazadas a su página.
- Cuerpo con bloques de código que se desplazan dentro de su caja en 375 px.
- Al final: hasta 3 relacionadas, y la anterior y la siguiente.

## Metadatos de la nota

- `og:type` = `article`, `article:published_time`, `article:modified_time` (si hay `updatedDate`) y un `article:tag` por etiqueta.
- `og:image` = `/og-notes-<lang>.png` (también en el índice y las etiquetas).
- JSON-LD `BlogPosting` con:
  - `headline`, `description`, `datePublished` y `dateModified` (si no hay actualización, igual a `datePublished`);
  - `inLanguage`, `url`, `image` y `keywords`;
  - `author` = `{ "@type": "Person", "name": "Cristopher Scott", "url": "https://www.crisscott.dev/" }`;
  - `mainEntityOfPage`.
- Sin JavaScript propio de la página (SC-005).
