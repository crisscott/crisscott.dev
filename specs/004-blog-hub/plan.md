# Plan de implementación: El blog como sección principal

**Rama**: `004-blog-hub` | **Fecha**: 2026-12-15 | **Spec**: [spec.md](spec.md)

**Entrada**: spec de la versión en `specs/004-blog-hub/spec.md`, aclarada el 2026-12-15

## Resumen

El blog pasa a ser la primera sección del menú y gana lo que le falta para que se lea y se recorra por tema:
- tiempo de lectura;
- etiquetas con página propia;
- notas relacionadas, anterior y siguiente;
- datos estructurados `BlogPosting`;
- una imagen Open Graph genérica del blog.

El índice, la nota y la página de etiqueta se diseñan en Stitch. La lógica nueva (slug de etiqueta, tiempo de lectura, relacionadas) vive en funciones puras con pruebas de `node --test`. Las 3 notas de SC-001 las redacta el agente como borradores y las aprueba Cristopher. Las decisiones están en [research.md](research.md).

## Contexto técnico

**Lenguaje/versión**: TypeScript (strict), Astro 7, Tailwind CSS 4, sobre Node 26 LTS

**Dependencias principales**: sin dependencias nuevas (`@astrojs/rss` ya está)

**Almacenamiento**: colección `notes` de Astro (MDX en `src/content/notes/`), sin campos obligatorios nuevos

**Pruebas**:
- `pnpm check` y `pnpm build`.
- `node --test src/lib/` para las funciones puras del blog (Node 26 ejecuta TypeScript sin compilar).
- Comprobaciones sobre `dist/` (SC-002 y SC-005).
- Validador de RSS de W3C sobre producción después del merge (SC-003).
- Lighthouse (SC-004) y revisión visual (ver [quickstart.md](quickstart.md)).

**Plataforma**: sitio estático en S3 + CloudFront (sin cambios de infraestructura)

**Tipo de proyecto**: sitio web estático (un solo proyecto)

**Metas de rendimiento**: presupuesto del Principio VI en el índice de notas y en una nota con código (SC-004); la nota no envía JS propio (SC-005)

**Restricciones**:
- Una nota solo se publica con la aprobación de Cristopher (Principio IV).
- ES y EN en el mismo PR.
- Stitch: una pantalla por generación y como máximo 3 variantes.
- Sin JavaScript nuevo en el cliente.

**Alcance**:
- Código:
  - `src/lib/blog.ts` (puro) y `src/lib/notes.ts`;
  - `src/components/notes/` (índice, nota y etiqueta) y las páginas de etiqueta en ES y EN;
  - `Seo.astro` (tipo artículo y JSON-LD);
  - `src/data/navigation.ts`;
  - `src/i18n/{es,en,utils}.ts`.
- Marca: `design/brand/og-notes-{es,en}.svg` y `public/og-notes-{es,en}.png`.
- Contenido: 3 notas en `src/content/notes/es/`.
- Documentación: `docs/design/identity.md` (blog y contraste del código).

**Herramientas externas**:
- MCP de Stitch;
- Chrome headless para exportar las imágenes;
- validador de feeds de W3C, solo sobre URLs públicas.

## Revisión de la constitución

*Compuerta: debe pasar antes de la fase 0 y revisarse después de la fase 1.*

| Principio | Cómo lo cumple este plan | Estado |
|---|---|---|
| I. Primero la spec | Spec aclarada; plan y tareas antes del código | ✅ |
| II. Fases pequeñas y medibles | Un objetivo (el blog como sección principal); 6 tareas con 5 criterios medibles; cada tarea deja el sitio construible | ✅ |
| III. Solo trabajo público | Las notas tratan de repos públicos (Asistente CFDI, este sitio) | ✅ |
| IV. Blog de primera clase | Es el objetivo de la versión: "Notas" pasa a ser el primer enlace. Las notas quedan en `draft: true` hasta que Cristopher las aprueba | ✅ |
| V. Stitch puntual | Tres piezas separadas (índice, nota, etiqueta), cada una con ≤ 3 variantes y su versión móvil; al repo pasan valores | ✅ |
| VI. Rápido y privado | Sin JS ni terceros nuevos; Lighthouse en el índice y en una nota con código | ✅ |
| VII. SemVer visible | MINOR 3.2.0: funcionalidades nuevas y visibles en el blog | ✅ |
| VIII. Bilingüe | Interfaz, rutas de etiqueta, OG y RSS en ES y EN; las notas pueden estar en un solo idioma | ✅ |

**Después de la fase 1**: sin cambios. No hay dependencias nuevas ni excepciones.

## Estructura del proyecto

### Documentación (esta versión)

```text
specs/004-blog-hub/
├── spec.md
├── plan.md            # este archivo
├── research.md        # decisiones (fase 0)
├── data-model.md      # nota, etiqueta y relaciones (fase 1)
├── quickstart.md      # guía de verificación (fase 1)
├── contracts/
│   └── routes.md      # rutas del blog, selector de idioma y metadatos
└── tasks.md           # /speckit-tasks
```

### Código (raíz del repo)

```text
src/
├── lib/blog.ts                     # nuevo y puro: tagSlug, readingTime, pickRelated, neighbors
├── lib/blog.test.ts                # nuevo: pruebas con node --test
├── lib/notes.ts                    # + getTags, tagPath, readingMinutes, relatedNotes
├── components/notes/               # NotesIndex, NotePage y TagPage (nuevo), NoteRow y TagLink (nuevos)
├── components/Seo.astro            # + type="article" y JSON-LD
├── pages/notas/etiquetas/[tag].astro
├── pages/en/notes/tags/[tag].astro
├── data/navigation.ts              # "Notas" primero
└── i18n/                           # claves note.*, notes.*, tags.*
design/brand/og-notes-{es,en}.svg   # nuevo
public/og-notes-{es,en}.png         # exportadas
```

**Decisión de estructura**: un solo proyecto Astro. La lógica que no depende de Astro va a `src/lib/blog.ts` para probarla con `node --test`. `notes.ts` la usa con las colecciones.

## Seguimiento de complejidad

Sin violaciones de la constitución que justificar.
