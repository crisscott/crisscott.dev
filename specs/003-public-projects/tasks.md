---
description: "Tareas de la versión v3.1.0: solo proyectos públicos"
---

# Tareas: Solo proyectos públicos (v3.1.0)

**Entrada**: documentos de diseño en `specs/003-public-projects/`

**Requisitos previos**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/routes.md](contracts/routes.md), [contracts/project-schema.md](contracts/project-schema.md), [quickstart.md](quickstart.md)

**Pruebas**: solo las de la CloudFront Function (`node --test infra/cloudfront/`), que ya existen y se amplían. El resto se verifica con los pasos de `quickstart.md`.

**Organización**: por historia de usuario. Cada tarea es un PR hacia `003-public-projects`, salvo T006, que es el PR final a `main`.

## Formato: `[ID] [P?] [Historia] Descripción`

- **[P]**: se puede hacer en paralelo (otros archivos, sin depender de tareas pendientes).
- **[Historia]**: US1 (ver y usar el proyecto público) o US2 (sin rastro de los casos privados).

## Antes de abrir cada PR

1. `pnpm check && pnpm build` sin errores ni warnings.
2. Si cambia algo visible, revisión en el navegador a 375 px y escritorio, en claro y oscuro, y una línea en `## [Sin publicar]` de `CHANGELOG.md`.
3. Revisar el diff con el agente (`/code-review` o `/review`) y resolver lo que encuentre.

## PRs

| Tarea | Rama | Necesita a Cristopher |
|---|---|---|
| T001 | `docs/stitch-project-page` | Elegir la variante de la página de proyecto y aprobar la móvil |
| T002 | `feat/projects-collection` | Revisar el texto del proyecto |
| T003 | `feat/projects-pages` | Revisar en el navegador |
| T004 | `feat/projects-home` | Revisar en el navegador |
| T005 | `feat/cloudfront-redirects` | No (publicar la función en AWS después del merge a `main`) |
| T006 | `003-public-projects` → `main` | Aprobar las 12 combinaciones, el merge, publicar la función y el tag |

---

## Fase 1: Base

**Propósito**: tener el diseño de la página y los datos del proyecto antes de construir las rutas.

- [x] T001 [US1] Diseñar la página de proyecto en Stitch (research.md §6, FR-005): en el proyecto `projects/17685696584201812217`, con el design system "crisscott.dev v3 · base neutra", generar la página del Asistente CFDI en escritorio y tema oscuro, con los textos reales y como máximo 3 variantes. Debe incluir:
  - cabecera con nombre, resumen, "Repositorio" (primario) y "Release v0.2.0" (secundario);
  - ficha con licencia, estado, stack y papel de la IA;
  - cuerpo de artículo con un bloque de código de instalación;
  - la captura de la demo.

  Cristopher elige. Después, generar la versión móvil (375 px) de la elegida y ajustarla con `edit_screens` hasta que la apruebe. Registrar en `docs/design/identity.md`, en una sección nueva "Página de proyecto", la composición, los IDs de pantalla, las variantes descartadas y su motivo. Solo valores; el HTML no entra al repo. Si el MCP de Stitch no responde, detenerse y avisar.
- [x] T002 [P] [US1] Crear la colección `projects` en `src/content.config.ts` según `contracts/project-schema.md`, con los campos de `data-model.md`:
  - Proyecto.`title`, Proyecto.`summary`, Proyecto.`repo` (obligatorio, `https://github.com/`, sin `#`);
  - Proyecto.`release` y Proyecto.`demo` (`{ label, href }`, opcionales, sin `#`);
  - Proyecto.`license`, Proyecto.`status` (`active` | `archived`, por omisión `active`);
  - Proyecto.`stack` (al menos 1), Proyecto.`aiRole`, Proyecto.`metrics` (por omisión vacía);
  - Proyecto.`order` (por omisión 100), Proyecto.`lang` y Proyecto.`translationKey`.

  `cases` se queda por ahora. Crear también:
  - `src/lib/projects.ts`, con `projectSlug`, `projectPath`, `getProjects` (por `order`) y `getProjectTranslation`;
  - `src/content/projects/{es,en}/cfdi-assistant.mdx`, reescribiendo el caso actual con el enfoque de research.md §3 (qué resuelve, instalación o prueba rápida, uso en terminal y MCP, demo, qué hace y qué no hace la IA, stack).

  Antes de escribirlos, comprobar en `github.com/crisscott/cfdi-assistant` la release vigente (hoy v0.2.0), la licencia (MIT), el número de códigos de hallazgo, el de pruebas y los comandos de instalación del README. Copiar la captura a `src/assets/projects/cfdi-assistant-demo.png`. Verificar el paso 4 de `quickstart.md` (SC-003).

**Punto de control**: diseño aprobado y proyecto en contenido; el sitio sigue igual para quien lo visita.

---

## Fase 2: Historia 1, ver y usar el proyecto público (Prioridad: P1)

**Objetivo**: `/proyectos/` y `/en/projects/` existen, con la página del proyecto diseñada en T001.

**Prueba independiente**: paso 5 de `quickstart.md`, puntos 1 a 3.

- [x] T003 [US1] Construir las rutas de `contracts/routes.md` (FR-002):
  - páginas: `src/pages/proyectos/{index,[slug]}.astro` y `src/pages/en/projects/{index,[slug]}.astro`, generadas solo si hay proyectos en el idioma;
  - componentes: `src/components/projects/{ProjectCard,ProjectsIndex,ProjectPage}.astro`, con la composición aprobada en T001 y solo utilitarios de tokens. `ProjectCard` muestra resumen, stack, "Ver el proyecto →" y el enlace "Repositorio" con texto visible (historia 1, escenario 1), y tiene una variante `wide` para la portada (research.md §5).
  - en `src/i18n/utils.ts`, agregar la sección `proyectos` ↔ `projects`;
  - en `src/i18n/{es,en}.ts`, claves nuevas `projects.*` y `project.*`.

  El selector de idioma lleva al proyecto en el otro idioma. Revisar en el navegador a 375 px y escritorio, en claro y oscuro, contra las pantallas de Stitch.

---

## Fase 3: Historia 2, sin rastro de los casos privados (Prioridad: P1)

**Objetivo**: el sitio solo enlaza proyectos públicos y las URLs viejas redirigen.

**Prueba independiente**: pasos 2 y 3 de `quickstart.md`.

- [x] T004 [US1] [US2] Pasar la portada y el menú a proyectos y borrar los casos (FR-003, FR-006, FR-007):
  - `src/data/navigation.ts`: "Proyectos" / "Projects" a `/proyectos/` (clave `nav.projects`), solo si hay proyectos;
  - `FeaturedCases.astro` → `FeaturedProjects.astro`, que lee de `getProjects`: con un proyecto, `ProjectCard` ancha; con 2 o más, la cuadrícula; con 0, no se renderiza. Textos "Proyectos" / "Projects";
  - experiencia: quitar `data-model.md` → Experiencia.`cases` de `src/data/experience.ts` y la lista "Casos de este puesto" de `Experience.astro`.

  Borrar:
  - `src/content/cases/`, `src/lib/cases.ts`, `src/components/cases/`, `src/pages/casos/`, `src/pages/en/case-studies/` y `src/assets/cases/`;
  - la colección `cases` de `src/content.config.ts`;
  - la sección `casos` de `src/i18n/utils.ts`;
  - las claves `cases.*`, `case.*`, `featured.*`, `nav.cases` y `experience.cases` en ES y EN.

  Verificar los pasos 1, 2 y 5 de `quickstart.md`.
- [x] T005 [P] [US2] Redirecciones 301 en `infra/cloudfront/index-rewrite.js` (FR-004, research.md §1), con la tabla de `data-model.md` → Redirecciones. Toda ruta bajo `/casos` o `/en/case-studies`, con o sin `/` final, responde 301 a su destino y conserva la query. Ampliar `infra/cloudfront/index-rewrite.test.mjs` con:
  - las 12 URLs viejas y su destino;
  - la variante sin `/` final;
  - la query conservada;
  - una subruta desconocida;
  - que las rutas nuevas y los archivos con extensión no cambien.

  Actualizar el comentario de cabecera de la función. Verificar el paso 3 de `quickstart.md` (pruebas). La publicación en AWS queda para después del merge a `main` (T006).

**Punto de control**: `dist/` sin rastro de los casos y pruebas de redirección en verde.

---

## Fase 4: Publicación de v3.1.0

- [ ] T006 Preparar el PR final de `003-public-projects` a `main` (pasos de "Publicar una versión" en `AGENTS.md`):
  1. Recorrer los pasos 1 a 6 de `quickstart.md` y obtener la aprobación de Cristopher de las 12 combinaciones. Confirmar que la release enlazada sigue siendo la más reciente del repo.
  2. Lighthouse móvil con `pnpm preview` sobre `/proyectos/` y `/proyectos/cfdi-assistant/` (paso 7, SC-004).
  3. `version` a `3.1.0` en `package.json`, `[Sin publicar]` a `[3.1.0] - <fecha del merge>` en `CHANGELOG.md` con su enlace de comparación, y 003 a "Publicada" en `specs/README.md`.
  4. Revisar que `AGENTS.md` no mencione casos de estudio ni `/casos/` (por ejemplo, en "Convenciones de código") y actualizarlo.
  5. `/code-review` del diff completo contra `main`.
  6. Tras el merge:
     - Cristopher publica la CloudFront Function en AWS en cuanto termine el despliegue (antes no hay `/proyectos/` en producción; hasta entonces las URLs viejas dan 404 unos minutos);
     - se comprueba el paso 3 de `quickstart.md` con `curl` en producción (SC-002);
     - con su aprobación, se crea el tag `v3.1.0` sobre el commit de merge.

---

## Dependencias y orden

- **T001** y **T002** no dependen entre sí.
- **T003** necesita **T001** (diseño) y **T002** (colección y contenido).
- **T004** necesita **T003** (las rutas nuevas deben existir antes de borrar las viejas).
- **T005** no depende de nada; conviene fusionarla antes de T006.
- **T006** necesita todas las anteriores fusionadas en `003-public-projects`.

## Paralelismo

```text
En paralelo: T001 (Stitch, docs/design/) y T002 (content.config.ts, src/content/projects/, src/lib/projects.ts)
En paralelo con cualquiera: T005 (infra/cloudfront/)
```

## Estrategia

1. **Diseño y datos primero**: T001 y T002 cierran la página y el contenido sin cambiar lo que ve la gente.
2. **Rutas nuevas antes de borrar**: T003 publica `/proyectos/` al lado de `/casos/`, y T004 cambia la portada y borra los casos en un solo PR, así nunca hay enlaces rotos dentro del sitio.
3. **Redirecciones y publicación**: T005 deja las pruebas listas, y T006 publica y comprueba en producción.
