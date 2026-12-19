# Roadmap por versiones

Cada versión del sitio es una spec de Spec Kit en `specs/NNN-<tema>/`. Se construyen **en este orden** y una a la vez: la siguiente empieza cuando la anterior está publicada en `main` con su tag.

Las reglas que rigen todas las versiones están en la constitución (`.specify/memory/constitution.md`).

| # | Carpeta | Versión | Objetivo en una línea | Estado |
|---|---|---|---|---|
| 001 | [`001-site-versioning`](001-site-versioning/spec.md) | v2.2.0 | La versión del sitio se ve en el footer y tiene historial (CHANGELOG y tags) | Publicada |
| 002 | [`002-visual-identity`](002-visual-identity/spec.md) | v3.0.0 | Identidad visual nueva en verde pasto y café, diseñada en Stitch y aplicada a tokens y layout | Publicada |
| 003 | [`003-public-projects`](003-public-projects/spec.md) | v3.1.0 | Los casos de estudio pasan a "Proyectos" y solo se muestra trabajo con repo público | Publicada |
| 004 | [`004-blog-hub`](004-blog-hub/spec.md) | v3.2.0 | El blog se vuelve sección principal: etiquetas, tiempo de lectura y páginas de nota rediseñadas | Publicada |
| 005 | [`005-home-refocus`](005-home-refocus/spec.md) | v3.3.0 | La portada se reorganiza alrededor de notas y proyectos | Publicada |
| 006 | [`006-ethical-ads`](006-ethical-ads/spec.md) | v3.4.0 | Un anuncio no invasivo de EthicalAds en las notas | En espera |

**Estados**: "Spec escrita" → "Aprobada" (spec revisada) → "En curso" (rama de la versión abierta) → "Publicada" (fusionada en `main` y con su tag `vX.Y.Z`). Una versión no cuenta como publicada hasta que su tag existe. "En espera" es una spec detenida por una condición externa, anotada en su `spec.md`.

## Historial previo a Spec Kit

| Versión | Fecha | Qué fue |
|---|---|---|
| v1.0.0 | 2025-11-23 | Sitio original (landing con terminal animada) |
| v2.0.0 | 2026-12-05 | Rediseño AI-first "Nocturne Editorial", bilingüe, con casos y blog (PR #25) |
| v2.1.0 | 2026-12-10 | Caso de estudio del Asistente CFDI (PR #26) |
| v2.1.1 | 2026-12-10 | Proyecto renombrado a crisscott.dev (PR #28) |

La spec y el plan de v2 quedan como referencia en `docs/archive/v2/`.

## Cómo avanzar una versión

1. Revisar y aprobar su `spec.md`. Si hay ambigüedades, `/speckit-clarify`.
2. Crear la rama `NNN-<tema>` desde `main`.
3. `/speckit-plan` → `plan.md` y `/speckit-tasks` → `tasks.md`.
4. `/speckit-analyze` para comprobar spec, plan y tareas contra la constitución.
5. `/speckit-implement`, una tarea por PR hacia la rama de la versión.
6. PR final a `main` con `version`, `CHANGELOG.md` y el estado "Publicada", y tag `vX.Y.Z` tras el merge (pasos en `AGENTS.md`, "Publicar una versión").
