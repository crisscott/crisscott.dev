# Modelo de datos: Versión visible del sitio (v2.2.0)

No hay base de datos ni estado en el cliente. Los "datos" son una cadena en `package.json`, dos derivados en `src/data/site.ts` y las entradas de `CHANGELOG.md`.

## Versión (`package.json` → `version`)

| Campo | Tipo | Regla |
|---|---|---|
| `version` | string SemVer 2.0.0 (`MAJOR.MINOR.PATCH`, con sufijo de prerelease opcional) | Única fuente (FR-002). Cambia solo en el PR final de cada versión hacia `main`. |

**Transiciones**: `0.0.1` → `2.2.0` en el PR final de esta versión. Después sube según la constitución (Principio VII): MAJOR si cambia la identidad o el propósito, MINOR si hay una sección o funcionalidad nueva, PATCH para correcciones.

## Datos del sitio (`src/data/site.ts`)

| Campo | Tipo | Origen |
|---|---|---|
| `site.version` | string | `version` de `package.json`, importado en build |
| `site.changelog` | string (URL) | `` `${site.repo}/blob/main/CHANGELOG.md` `` |

## Entrada del CHANGELOG (`CHANGELOG.md`)

| Campo | Regla |
|---|---|
| Encabezado | `## [X.Y.Z] - AAAA-MM-DD`; de la más nueva a la más vieja |
| Grupos | `### Agregado`, `### Cambiado`, `### Eliminado`, `### Corregido`; solo los que tengan cambios |
| Enlace de comparación | Al pie: `[X.Y.Z]: https://github.com/crisscott/crisscott.dev/compare/vANTERIOR...vX.Y.Z`; v1.0.0 enlaza a su tag (`…/releases/tag/v1.0.0`) |

**Invariante**: cada versión del CHANGELOG tiene un tag `vX.Y.Z` y viceversa (SC-002: exactamente 5 tras publicar).

## Tag de git

| Tag | Commit | Fecha |
|---|---|---|
| `v1.0.0` | `9ca4996` | 2025-11-23 |
| `v2.0.0` | `b67c506` (merge del PR #25) | 2026-12-05 |
| `v2.1.0` | `fe904b4` (merge del PR #26) | 2026-12-10 |
| `v2.1.1` | `30a37ab` (merge del PR #28) | 2026-12-10 |
| `v2.2.0` | merge del PR final de `001-site-versioning` | fecha del merge |
