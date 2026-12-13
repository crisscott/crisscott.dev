# Plan de implementación: Solo proyectos públicos

**Rama**: `003-public-projects` | **Fecha**: 2026-12-12 | **Spec**: [spec.md](spec.md)

**Entrada**: spec de la versión en `specs/003-public-projects/spec.md`, aclarada el 2026-12-12

## Resumen

Los casos de estudio dejan paso a **proyectos públicos**. Se crea una colección `projects` con `repo` obligatorio. El Asistente CFDI migra a ella con el enfoque de "cómo lo usas", y los 4 casos de empleadores se borran. Las rutas pasan a `/proyectos/` y `/en/projects/`, con su página de proyecto diseñada en Stitch (escritorio y móvil). La portada lee de `projects`: con un solo proyecto muestra una tarjeta ancha. Las 12 URLs viejas redirigen con 301 desde la CloudFront Function. Las decisiones están en [research.md](research.md).

## Contexto técnico

**Lenguaje/versión**: TypeScript (strict), Astro 7, Tailwind CSS 4, sobre Node 26 LTS

**Dependencias principales**: sin dependencias nuevas

**Almacenamiento**: colecciones de contenido de Astro (MDX en `src/content/`)

**Pruebas**:
- `pnpm check` y `pnpm build`.
- `node --test infra/cloudfront/` para las redirecciones (SC-002).
- Comprobaciones con `grep` sobre `dist/` (SC-001) y `curl` a los repos (SC-003).
- Revisión visual (ver [quickstart.md](quickstart.md)).

**Plataforma**: sitio estático en S3 + CloudFront, con la CloudFront Function `index-rewrite` en viewer-request

**Tipo de proyecto**: sitio web estático (un solo proyecto)

**Metas de rendimiento**: presupuesto de Lighthouse del Principio VI en `/proyectos/` y en la página del Asistente CFDI (SC-004)

**Restricciones**:
- Solo repos públicos: el esquema exige `repo` de `https://github.com/`.
- Ningún enlace roto ni a `#`.
- ES y EN en el mismo PR.
- Stitch: una pantalla por generación y como máximo 3 variantes.
- La CloudFront Function se publica a mano en AWS.

**Alcance**:
- Contenido: `src/content.config.ts` y la colección nueva `src/content/projects/`.
- Código: `src/lib/projects.ts` (reemplaza a `cases.ts`), 3 componentes en `src/components/projects/`, 4 páginas, `FeaturedCases` → `FeaturedProjects`, `Experience.astro`, `src/data/{navigation,experience}.ts`, `src/i18n/{es,en,utils}.ts`.
- Infraestructura: `infra/cloudfront/`.
- Documentación: `docs/design/identity.md` (página de proyecto).

**Herramientas externas**: MCP de Stitch y API pública de GitHub (solo para comprobar SC-003)

## Revisión de la constitución

*Compuerta: debe pasar antes de la fase 0 y revisarse después de la fase 1.*

| Principio | Cómo lo cumple este plan | Estado |
|---|---|---|
| I. Primero la spec | Spec aclarada; plan y tareas antes del código | ✅ |
| II. Fases pequeñas y medibles | Un objetivo (solo proyectos públicos); 6 tareas; 4 criterios medibles; cada tarea deja el sitio construible y se revisa a 375 px y escritorio, en claro y oscuro | ✅ |
| III. Solo trabajo público | `repo` obligatorio y público; se borran los 4 casos privados; los datos del proyecto (23 códigos, 261 pruebas, release) se comprueban en el repo | ✅ |
| IV. Blog de primera clase | Sin cambios en notas; "Proyectos" ocupa el lugar de "Casos" en el menú | ✅ |
| V. Stitch puntual | Una pantalla (página de proyecto), escritorio y luego móvil, con ≤ 3 variantes; al repo pasan valores | ✅ |
| VI. Rápido y privado | Sin JS ni terceros nuevos; Lighthouse en `/proyectos/` y en la página del proyecto | ✅ |
| VII. SemVer visible | MINOR 3.1.0: la sección cambia de propósito y de ruta | ✅ |
| VIII. Bilingüe | Rutas, textos e índices en ES y EN en cada PR | ✅ |

**Después de la fase 1**: sin cambios. No hay dependencias nuevas ni excepciones.

## Estructura del proyecto

### Documentación (esta versión)

```text
specs/003-public-projects/
├── spec.md
├── plan.md               # este archivo
├── research.md           # decisiones (fase 0)
├── data-model.md         # colección projects y tabla de redirecciones (fase 1)
├── quickstart.md         # guía de verificación (fase 1)
├── contracts/
│   ├── routes.md         # rutas nuevas y redirecciones 301
│   └── project-schema.md # esquema de la colección projects
└── tasks.md              # /speckit-tasks
```

### Código (raíz del repo)

```text
src/
├── content.config.ts            # + projects, − cases
├── content/projects/{es,en}/    # cfdi-assistant.mdx (nuevo); src/content/cases/ se borra
├── assets/projects/             # cfdi-assistant-demo.png (antes en assets/cases/)
├── lib/projects.ts              # reemplaza a lib/cases.ts
├── components/projects/         # ProjectCard, ProjectsIndex, ProjectPage (reemplazan a components/cases/)
├── components/sections/         # FeaturedProjects (antes FeaturedCases), Experience sin enlaces a casos
├── pages/proyectos/             # index.astro, [slug].astro (antes pages/casos/)
├── pages/en/projects/           # index.astro, [slug].astro (antes pages/en/case-studies/)
├── data/                        # navigation.ts (Proyectos), experience.ts (sin `cases`)
└── i18n/                        # es.ts, en.ts (claves project*), utils.ts (proyectos ↔ projects)
infra/cloudfront/
├── index-rewrite.js             # + tabla de redirecciones 301
└── index-rewrite.test.mjs       # + 12 URLs viejas
```

**Decisión de estructura**: un solo proyecto Astro. `projects` reemplaza a `cases` sin convivir más de una tarea: T002 la crea al lado de `cases`, y la tarea que cambia la portada y el menú (T004) borra todo lo de casos.

## Seguimiento de complejidad

Sin violaciones de la constitución que justificar.
