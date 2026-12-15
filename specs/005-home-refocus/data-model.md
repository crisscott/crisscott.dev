# Modelo de datos: Portada (v3.3.0)

No hay colecciones ni campos nuevos en el contenido. La portada combina datos que ya existen.

## Sección de portada

| Campo | Valor |
|---|---|
| `id` | `hero`, `latest-notes`, `projects`, `about` o `contact` (research.md §1) |
| `lang` | `es` o `en` |
| visible | `latest-notes`: solo si el idioma tiene al menos 1 nota publicada. `projects`: solo si el idioma tiene al menos 1 proyecto. Las demás siempre |

**Reglas**:
- Orden fijo: `hero` → `latest-notes` → `projects` → `about` → `contact` (FR-001).
- Una sección oculta no deja hueco ni título vacío.

## Acción del hero

| Campo | Tipo | Notas |
|---|---|---|
| `label` | clave de i18n | `hero.ctaNotes` o `hero.ctaProjects` |
| `href` | ruta en español | `/notas/` o `/proyectos/`, localizada con `localizePath` |
| `variant` | `primary` o `secondary` | prop de `Button.astro` |

**Reglas** (FR-002a, research.md §3):
- Con notas en el idioma: `[notas (primary), proyectos (secondary)]`.
- Sin notas: `[proyectos (primary)]`.

## Nota reciente

Es la `NoteEntry` que ya existe (`src/lib/notes.ts`), sin campos nuevos.
- **Fuente**: `getNotes(lang)`, de la más reciente a la más antigua.
- **Se muestran**: las primeras 3 (o las que haya).
- **Datos visibles**: título, fecha, tiempo de lectura, descripción y etiquetas, los mismos que en `NoteRow`.

## Trabajo (`src/data/experience.ts` › `jobs`)

| Campo | Tipo | Cambio |
|---|---|---|
| `company` | `string` | se queda |
| `role` | `Record<Lang, string>` | se queda |
| `period` | `Record<Lang, string>` | se queda |
| `start` / `end` | `string` (AAAA-MM) | se quedan (para `<time>`) |
| `summary` | `Record<Lang, string>` | **se borra** (research.md §5) |

`education` se queda como está y se muestra en una línea.

## Stack principal (`src/data/techStack.ts`)

- **Antes**: `techStack: TechGroup[]`, con categorías, íconos y `main`.
- **Después**: `mainStack: string[]`, solo con las tecnologías que se muestran en "Sobre mí".
- Las claves `stack.*` de categorías se borran. La lista exacta (con o sin herramientas de IA) la fija el diseño aprobado en Stitch.

## Enlace de navegación (`src/data/navigation.ts`)

| `label` | `href` | Condición |
|---|---|---|
| `nav.notes` | `/notas/` | `requiresNotes` |
| `nav.projects` | `/proyectos/` | `requiresProjects` |
| `nav.about` (nueva) | `/#about` | — |
| `nav.contact` | `/#contact` | — |

`nav.howIWork` se borra.
