---
description: "Tareas de la versión v3.2.0: el blog como sección principal"
---

# Tareas: El blog como sección principal (v3.2.0)

**Entrada**: documentos de diseño en `specs/004-blog-hub/`

**Requisitos previos**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/routes.md](contracts/routes.md), [quickstart.md](quickstart.md)

**Pruebas**:
- `node --test src/lib/` para las funciones puras de `src/lib/blog.ts`;
- el resto se verifica con los pasos de `quickstart.md`.

**Organización**: por historia de usuario. Cada tarea es un PR hacia `004-blog-hub`, salvo T006, que es el PR final a `main`.

## Formato: `[ID] [P?] [Historia] Descripción`

- **[P]**: se puede hacer en paralelo (otros archivos, sin depender de tareas pendientes).
- **[Historia]**:
  - US1: leer una nota cómodamente;
  - US2: explorar por tema;
  - US3: el blog se encuentra.

## Antes de abrir cada PR

1. `pnpm check && pnpm build` sin errores ni warnings, y `node --test src/lib/` en verde.
2. Si cambia algo visible:
   - revisión en el navegador a 375 px y escritorio, en claro y oscuro;
   - una línea en `## [Sin publicar]` de `CHANGELOG.md`.
3. Revisar el diff con el agente (`/code-review` o `/review`) y resolver lo que encuentre.

## PRs

| Tarea | Rama | Necesita a Cristopher |
|---|---|---|
| T001 | `feat/blog-lib` | No |
| T002 | `feat/blog-seo` | No |
| T003 | `docs/stitch-blog` | Elegir las variantes de índice, nota y etiqueta, y aprobar las móviles |
| T004 | `feat/blog-pages` | Revisar en el navegador |
| T005 | `docs/blog-notes` | Aprobar, corregir o reemplazar las 3 notas |
| T006 | `004-blog-hub` → `main` | Aprobar las 12 combinaciones, el merge y el tag |

---

## Fase 1: Base (sin cambios visibles de diseño)

- [x] T001 [P] [US1] [US2] Lógica del blog (FR-002, FR-003, FR-004; research.md §1 a §3):
  - `src/lib/blog.ts`, sin imports de Astro, con:
    - `tagSlug(texto)`, que calcula data-model.md → Etiqueta.`slug`;
    - `readingTime(cuerpo)`, que calcula data-model.md → Nota.`readingMinutes`;
    - `neighbors(lista, índice)`, que da Nota.`previous` y Nota.`next`;
    - `pickRelated(actual, candidatas, excluir)`, que da Nota.`related`.
  - `src/lib/blog.test.ts`, con pruebas de `node --test`:
    - el slug de "Flujo de trabajo", "IA", "Árbol" y "C#";
    - el mínimo de 1 minuto y el redondeo hacia arriba;
    - que el código cuenta y los imports no;
    - que las relacionadas no repiten la nota, la anterior ni la siguiente, y que se completan con las recientes;
    - que una nota sin etiquetas no rompe nada.
  - En `src/lib/notes.ts`:
    - `getTags(lang)`, que devuelve data-model.md → Etiqueta.`slug`, Etiqueta.`name`, Etiqueta.`notes` y Etiqueta.`count`;
    - `tagPath(slug, lang)`;
    - `readingMinutes(entry)`;
    - `relatedNotes(entry)`, con `{ related, previous, next }`.
- [x] T002 [P] [US3] Descubrimiento y SEO (FR-005, FR-006, FR-007; research.md §5 a §8):
  - `src/data/navigation.ts`: "Notas" pasa a ser el primer enlace.
  - `Seo.astro`: props `type` y `article`, con las etiquetas `og:type`/`article:*` y el JSON-LD `BlogPosting` de `contracts/routes.md`.
  - `NotePage` las pasa; `NotesIndex` y `NotePage` usan `og-notes-<lang>.png`.
  - `design/brand/og-notes-{es,en}.svg` y su exportación a `public/og-notes-{es,en}.png`, con el texto alternativo en i18n.
  - Selector de idioma de una nota sin traducción: al índice de notas del otro idioma, o a su portada si no hay notas.
  - `docs/design/identity.md`: la tabla de contraste del código (research.md §7) y las imágenes nuevas en "Recursos de marca".

**Punto de control**: `node --test src/lib/` en verde; el JSON-LD de una nota en dev (con borrador) es válido.

---

## Fase 2: Diseño y páginas

- [x] T003 [US1] [US2] Diseñar en Stitch las tres piezas (FR-001):
  - Dónde: en el proyecto `projects/17685696584201812217`, con el design system "crisscott.dev v3 · base neutra".
  - Qué: escritorio, tema oscuro, con textos realistas, una generación por pieza y como máximo 3 variantes cada una:
    1. **Índice de notas**: lista de notas (fecha, tiempo de lectura, título, descripción, etiquetas) y la lista de etiquetas con su número.
    2. **Nota**: cabecera (fecha, tiempo de lectura, etiquetas enlazadas), cuerpo con un bloque de código, y al pie las relacionadas, la anterior y la siguiente.
    3. **Etiqueta**: título con la etiqueta y el número de notas, y la lista de sus notas.

  Cristopher elige una variante de cada pieza. Después se genera la versión móvil (375 px) de cada una, hasta que la apruebe. Se registran en `docs/design/identity.md`, en la sección "Blog": composición, IDs de pantalla y variantes descartadas con su motivo. Solo valores; el HTML no entra al repo.
- [x] T004 [US1] [US2] Páginas del blog según T003 (FR-002, FR-003, FR-004):
  - `NoteRow.astro` y `TagLink.astro`: los usan el índice, la etiqueta y las relacionadas.
  - `NotesIndex.astro`: lista completa, sin paginación, y etiquetas con su número de notas.
  - `NotePage.astro`: tiempo de lectura, etiquetas enlazadas, relacionadas, y anterior y siguiente.
  - `TagPage.astro`, con las páginas `src/pages/notas/etiquetas/[tag].astro` y `src/pages/en/notes/tags/[tag].astro`, y el selector de idioma según `contracts/routes.md`.
  - Claves i18n nuevas en ES y EN.
  - Verificar los pasos 2 a 4 de `quickstart.md`. Para SC-002, comprobar que cada etiqueta de cada nota de `dist/` tiene su página.

---

## Fase 3: Contenido y publicación

- [x] T005 [US1] Las 3 notas (SC-001, research.md §9): redactar en `src/content/notes/es/` los 3 borradores con `draft: true`, con etiquetas que compartan temas y al menos un bloque de código. Cristopher aprueba, corrige o reemplaza cada una. Solo con su aprobación se quita `draft`.
- [x] T006 Preparar el PR final de `004-blog-hub` a `main` (pasos de "Publicar una versión" en `AGENTS.md`):
  1. Recorrer los pasos 1 a 5 de `quickstart.md` y obtener la aprobación de Cristopher de las 12 combinaciones.
  2. Lighthouse móvil sobre `/notas/` y una nota con código (paso 6, SC-004).
  3. Publicar la versión:
     - `version` a `3.2.0` en `package.json`;
     - `[3.2.0] - <fecha del merge>` en `CHANGELOG.md`;
     - 004 como "Publicada" en `specs/README.md`.
  4. `/code-review` del diff completo contra `main`.
  5. Tras el merge:
     - el paso 7 de `quickstart.md` (W3C para el RSS, `BlogPosting` y Open Graph en producción);
     - el tag `v3.2.0` sobre el commit de merge.

---

## Dependencias y orden

- **T001** y **T002** no dependen entre sí ni de Stitch.
- **T004** necesita **T001** (lógica) y **T003** (diseño).
- **T005** puede redactarse en cualquier momento; la aprobación es de Cristopher.
- **T006** necesita todas las anteriores fusionadas en `004-blog-hub` y las 3 notas aprobadas. Si el código está listo antes que las notas, la rama espera (spec, Supuestos).

## Paralelismo

```text
En paralelo: T001 (src/lib/) y T002 (Seo, navegación, marca)
T003 (Stitch) mientras tanto; T005 (borradores) mientras Cristopher elige diseño
```
