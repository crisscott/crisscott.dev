# Modelo de datos: Solo proyectos públicos (v3.1.0)

## Proyecto (colección `projects`)

Un archivo por idioma en `src/content/projects/{es,en}/<slug>.mdx`. Esquema completo en [contracts/project-schema.md](contracts/project-schema.md).

| Campo | Tipo | Regla |
|---|---|---|
| `title` | texto | Obligatorio. Nombre del proyecto y lo que hace, en una línea |
| `summary` | texto | Obligatorio. Qué resuelve y cómo se usa, para tarjetas y la meta description |
| `repo` | URL | Obligatorio. `https://github.com/<dueño>/<repo>`, público (SC-003) |
| `release` | `{ label, href }` | Opcional. Release más reciente (por ejemplo, `v0.2.0`) |
| `demo` | `{ label, href }` | Opcional. Solo si es pública; nunca `#` |
| `license` | texto | Obligatorio. Identificador SPDX (`MIT`) |
| `status` | `active` \| `archived` | Por omisión `active` |
| `stack` | lista de texto | Al menos 1 |
| `aiRole` | `tool` \| `feature` \| `none` | Igual que en `cases` |
| `metrics` | lista de `{ value, label }` | Por omisión vacía. Solo datos que se comprueban en el repo |
| `order` | entero | Por omisión 100. Orden en el índice y en la portada (menor primero) |
| `lang` | `es` \| `en` | Obligatorio |
| `translationKey` | texto | Obligatorio. Empareja ES y EN |

**Identidad**: el slug es el nombre del archivo sin la carpeta del idioma, y es igual en ES y EN.

**Se quitan respecto a `cases`**: `client`, `role`, `period`, `featured` (todos los proyectos son públicos y se muestran) y `links` (los sustituyen `repo`, `release` y `demo`).

## Experiencia (`src/data/experience.ts`)

Se quita el campo `cases: string[]`. Lo demás no cambia.

## Redirecciones (CloudFront Function)

| URL vieja (con o sin `/` final) | Destino 301 |
|---|---|
| `/casos/` | `/proyectos/` |
| `/casos/cfdi-assistant/` | `/proyectos/cfdi-assistant/` |
| `/casos/crm/`, `/casos/delivery-pos/`, `/casos/invoicing/`, `/casos/adf-migration/` | `/proyectos/` |
| `/en/case-studies/` | `/en/projects/` |
| `/en/case-studies/cfdi-assistant/` | `/en/projects/cfdi-assistant/` |
| `/en/case-studies/crm/`, `…/delivery-pos/`, `…/invoicing/`, `…/adf-migration/` | `/en/projects/` |
| Cualquier otra ruta bajo `/casos/` o `/en/case-studies/` | Índice de proyectos de su idioma |

La query se conserva, igual que en la redirección actual de la barra final.
