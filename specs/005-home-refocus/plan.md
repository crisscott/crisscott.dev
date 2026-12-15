# Plan de implementación: Portada centrada en notas y proyectos

**Rama**: `005-home-refocus` | **Fecha**: 2026-12-15 | **Spec**: [spec.md](spec.md)

**Entrada**: spec de la versión en `specs/005-home-refocus/spec.md`, aclarada el 2026-12-15 (PR #66)

## Resumen

La portada pasa de 7 secciones pensadas para reclutadores a 5 pensadas para quien llega a leer o usar algo:
1. hero breve, con "Leer las notas" y "Ver proyectos";
2. últimas notas (las 3 más recientes del idioma; se oculta si el idioma no tiene notas);
3. proyectos;
4. sobre mí (párrafo, disponibilidad, experiencia resumida, stack principal y CV);
5. contacto.

"Qué hago", "Cómo trabajo con IA" y "Stack" desaparecen como bloques, con sus componentes, datos y claves de i18n. Cada sección se diseña en Stitch por separado, primero en escritorio y luego en móvil. El hero conserva el campo de partículas, pero se acorta para que la primera nota quede por encima del pliegue en 1280 × 800. Los textos del hero, el título y la descripción SEO y la imagen OG de la portada cambian en ES y EN, con aprobación de Cristopher. Las decisiones están en [research.md](research.md).

## Contexto técnico

**Lenguaje/versión**: TypeScript (strict), Astro 7, Tailwind CSS 4, sobre Node 26 LTS

**Dependencias principales**: sin dependencias nuevas

**Almacenamiento**: colecciones `notes` y `projects` de Astro y datos en `src/data/`, sin campos nuevos en el contenido

**Pruebas**:
- `pnpm check` y `pnpm build`.
- `node --test src/lib/` sigue en verde (no hay lógica pura nueva: la portada solo reutiliza `getNotes` y `getProjects`).
- Comprobaciones sobre `dist/` para SC-001 y SC-003 (ver [quickstart.md](quickstart.md)).
- SC-002 con el navegador a 1280 × 800.
- Lighthouse móvil en `/` y `/en/` (SC-004).

**Plataforma**: sitio estático en S3 + CloudFront (sin cambios de infraestructura)

**Tipo de proyecto**: sitio web estático (un solo proyecto)

**Metas de rendimiento**: presupuesto del Principio VI en `/` y `/en/`. El titular del hero sigue siendo el LCP y el campo de partículas no mueve el layout.

**Restricciones**:
- El texto del hero, el SEO y la imagen OG los aprueba Cristopher (FR-002, FR-005).
- ES y EN en el mismo PR.
- Stitch: una sección por generación y como máximo 3 variantes; al repo pasan valores.
- Sin JavaScript nuevo en el cliente.
- Sin anuncios en la portada (Principio VI).

**Alcance**:
- Código:
  - `src/pages/index.astro` y `src/pages/en/index.astro`;
  - `src/components/sections/`: `Hero` (cambia), `LatestNotes` (nueva), `FeaturedProjects` (ajustes del diseño), `About` (nueva, reemplaza a `Experience`), `Contact` (cambia); se borran `WhatIDo`, `HowIWork`, `Stack` y `Experience`;
  - `src/data/`: se borra `aiStack.ts`; `techStack.ts` se reduce al stack principal; `experience.ts` se queda sin los campos que ya no se muestran;
  - `src/data/navigation.ts` (sin "Cómo trabajo");
  - `src/i18n/{es,en}.ts`.
- Marca: `design/brand/og-{es,en}.svg` y `public/og-{es,en}.png`.
- Documentación: `docs/design/identity.md` (secciones "Hero" y "Portada", y la tabla de "Stitch").

**Herramientas externas**:
- MCP de Stitch;
- Chrome headless para exportar las imágenes OG.

## Revisión de la constitución

*Compuerta: debe pasar antes de la fase 0 y revisarse después de la fase 1.*

| Principio | Cómo lo cumple este plan | Estado |
|---|---|---|
| I. Primero la spec | Spec aclarada (PR #66); plan y tareas antes del código | ✅ |
| II. Fases pequeñas y medibles | Un objetivo (reorganizar la portada); 7 tareas y 4 criterios medibles; cada tarea deja el sitio construible | ✅ |
| III. Solo trabajo público | La portada solo enlaza notas publicadas, proyectos con repo público, el CV y perfiles reales. La experiencia queda en empresa, puesto y periodo | ✅ |
| IV. Blog de primera clase | Es el objetivo: la acción principal del hero y la segunda sección son las notas | ✅ |
| V. Stitch puntual | Cuatro piezas separadas (hero, últimas notas, proyectos, sobre mí con contacto), cada una con ≤ 3 variantes y su versión móvil; al repo pasan valores | ✅ |
| VI. Rápido y privado | Sin JS ni terceros nuevos; menos secciones; Lighthouse en `/` y `/en/`; sin anuncios en la portada | ✅ |
| VII. SemVer visible | MINOR 3.3.0: la portada se reorganiza con una sección nueva (últimas notas) | ✅ |
| VIII. Bilingüe | Textos, SEO y OG en ES y EN; la portada en inglés oculta "últimas notas" mientras no haya notas en inglés (aclaración de la spec) | ✅ |

**Después de la fase 1**: sin cambios. No hay dependencias nuevas ni excepciones.

## Estructura del proyecto

### Documentación (esta versión)

```text
specs/005-home-refocus/
├── spec.md
├── plan.md            # este archivo
├── research.md        # decisiones (fase 0)
├── data-model.md      # secciones, acciones y datos de "Sobre mí" (fase 1)
├── quickstart.md      # guía de verificación (fase 1)
├── contracts/
│   └── home.md        # secciones, ids, acciones del hero, navegación y metadatos
└── tasks.md           # /speckit-tasks
```

### Código (raíz del repo)

```text
src/
├── pages/index.astro, pages/en/index.astro   # 5 secciones (4 sin notas)
├── components/sections/
│   ├── Hero.astro             # 2 acciones, sin píldora ni email/CV, más bajo
│   ├── ParticleField.astro    # se mantiene
│   ├── LatestNotes.astro      # nueva: 3 NoteRow y enlace a todas
│   ├── FeaturedProjects.astro # ajustes según Stitch
│   ├── About.astro            # nueva: párrafo, disponibilidad, experiencia, stack principal, CV
│   └── Contact.astro          # email, LinkedIn, GitHub y CV
├── data/techStack.ts          # solo el stack principal
├── data/experience.ts         # empresa, puesto y periodo (+ formación)
├── data/navigation.ts         # sin "Cómo trabajo"
└── i18n/                      # claves hero.*, latestNotes.*, about.*, home.*; se borran whatIDo.*, howIWork.*, stack.*
design/brand/og-{es,en}.svg    # nueva composición
public/og-{es,en}.png          # exportadas
```

Se borran: `WhatIDo.astro`, `HowIWork.astro`, `Stack.astro`, `Experience.astro` y `src/data/aiStack.ts`.

**Decisión de estructura**: un solo proyecto Astro. Cada sección es un componente estático en `src/components/sections/` y la página solo las ordena. La regla "sin notas no hay sección" vive en la sección (igual que `FeaturedProjects` con los proyectos), y la regla de las acciones del hero depende de si el idioma tiene notas.

## Seguimiento de complejidad

Sin violaciones de la constitución que justificar.
