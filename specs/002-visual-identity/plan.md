# Plan de implementación: Identidad visual nueva (verde pasto y café)

**Rama**: `002-visual-identity` | **Fecha**: 2026-12-11 | **Spec**: [spec.md](spec.md)

**Entrada**: spec de la versión en `specs/002-visual-identity/spec.md`, aclarada el 2026-12-10

## Resumen

La identidad "Nocturne Editorial" se reemplaza por una en verde pasto y café medio. Primero se escribe la dirección en `docs/design/identity.md`; luego se explora en Stitch, pieza por pieza (hero escritorio con ≤ 3 variantes, hero móvil y claro, hoja de componentes), y Cristopher elige. Los valores aprobados pasan a los tokens de `global.css`, conservando sus nombres, y de ahí a los componentes base y al hero. Se rehacen el favicon y las imágenes OG desde SVG versionados. Para revisar el diseño de nota, los borradores se ven solo en `pnpm dev`. Las decisiones están en [research.md](research.md).

## Contexto técnico

**Lenguaje/versión**: TypeScript (strict), Astro 7, Tailwind CSS 4, sobre Node 26 LTS

**Dependencias principales**: sin cambios, salvo las fuentes de Fontsource si gana otra tipografía (máximo dos familias)

**Almacenamiento**: N/A

**Pruebas**: `pnpm check`, `pnpm build`, comprobaciones con `grep` (SC-001, SC-002, FR-010), tabla de contraste y revisión visual (ver [quickstart.md](quickstart.md)). Sin framework nuevo.

**Plataforma**: sitio estático en S3 + CloudFront

**Tipo de proyecto**: sitio web estático (un solo proyecto)

**Metas de rendimiento**: presupuesto de Lighthouse del Principio VI en `/`, `/en/` y un caso

**Restricciones**: contraste AA en claro y oscuro; sin colores sueltos; máximo 3 variantes por ronda de Stitch; al repo pasan valores, no HTML; ES y EN en el mismo PR

**Alcance**: `global.css`, ~10 componentes, `src/lib/notes.ts`, 2 diccionarios, `docs/design/`, `design/brand/` (nuevo), 4 recursos en `public/`, `AGENTS.md`

**Herramientas externas**: MCP de Stitch (`mcp__stitch__*`) y lienzo web de Stitch; Chrome headless para exportar PNG

## Revisión de la constitución

*Compuerta: debe pasar antes de la fase 0 y revisarse después de la fase 1.*

| Principio | Cómo lo cumple este plan | Estado |
|---|---|---|
| I. Primero la spec | Spec aprobada y aclarada; plan y tareas antes del código | ✅ |
| II. Fases pequeñas y medibles | Un objetivo (la identidad); 8 tareas; 5 criterios medibles; revisión a 375 px y escritorio, claro y oscuro | ✅ |
| III. Solo trabajo público | No cambia contenido; el borrador no se publica (solo se ve en dev) | ✅ |
| IV. Blog de primera clase | La nota en borrador sigue en `draft: true` y fuera del build; el diseño de artículo se revisa sobre ella | ✅ |
| V. Diseño puntual con Stitch y tokens en el repo | Una pieza por generación, ≤ 3 variantes, ajustes con `edit_screens`, `identity.md` como fuente de verdad, sin HTML exportado; verde pasto y café medio con tabla de contraste AA | ✅ |
| VI. Rápido, accesible, privado | Sin JS nuevo ni terceros; fuentes desde el sitio; Lighthouse en la tarea de publicación | ✅ |
| VII. SemVer visible | v3.0.0 (MAJOR: cambia la identidad visual); CHANGELOG y tag en el PR final | ✅ |
| VIII. Bilingüe | Las únicas cadenas nuevas ("Borrador"/"Draft") van en `es.ts` y `en.ts` en el mismo PR; OG en ES y EN | ✅ |
| Restricciones técnicas | Dependencia nueva solo si cambia la tipografía, justificada aquí (research.md §5) y respetando `minimumReleaseAge` | ✅ |
| Flujo de desarrollo | Una tarea por PR hacia `002-visual-identity`, `/code-review` antes de cada uno | ✅ |

**Resultado antes de la fase 0**: pasa.

**Resultado después de la fase 1**: pasa. El contrato conserva los utilitarios, así que no hay cambios de clases en masa; `signal` pasa a café para no tener un tercer acento (FR-002).

## Estructura del proyecto

### Documentación (esta versión)

```text
specs/002-visual-identity/
├── spec.md
├── plan.md              # Este archivo
├── research.md          # Fase 0
├── data-model.md        # Fase 1
├── quickstart.md        # Fase 1
├── contracts/
│   └── design-tokens.md
└── tasks.md             # Fase 2 (/speckit-tasks)
```

### Código y archivos que cambian

```text
AGENTS.md                                   # referencia de diseño y fuentes
CHANGELOG.md                                # [Sin publicar] en cada PR visible
docs/design/identity.md                     # nuevo: dirección, paleta, contraste, tipografía, Stitch
docs/design/direction.md → docs/archive/v2/direction.md
design/brand/                               # nuevo: favicon, apple-touch-icon y OG en SVG
public/favicon.svg, apple-touch-icon.png, og-es.png, og-en.png
package.json, pnpm-lock.yaml                # solo si cambia la tipografía
src/
├── styles/global.css                       # tokens, fuentes, prose-nc, animación del hero
├── lib/notes.ts                            # borradores visibles en dev (FR-010)
├── i18n/es.ts, en.ts                       # etiqueta "Borrador" / "Draft"
└── components/
    ├── layout/Navbar.astro, Footer.astro, MobileMenu.tsx, ThemeToggle.tsx, LanguagePicker.astro
    ├── ui/Button.astro, Card.astro, Tag.astro
    ├── notes/NotePage.astro, NotesIndex.astro   # etiqueta de borrador
    └── sections/Hero.astro, Constellation.astro
```

**Decisión de estructura**: proyecto único de Astro. La carpeta nueva `design/brand/` guarda las fuentes editables de los recursos de marca, fuera de `public/` para que no se publiquen.

## Orden propuesto

1. **Dirección inicial** (docs): `identity.md` con la paleta de partida y su contraste, archivo de `direction.md`, `AGENTS.md`.
2. **Borradores en dev** (FR-010): independiente; se puede hacer en paralelo con las rondas de Stitch.
3. **Ronda del hero en Stitch** (Historia 1): design system y ≤ 3 variantes del hero; Cristopher elige; `identity.md` registra la decisión.
4. **Hero móvil, claro y hoja de componentes** (Historias 1 y 2): aprobación; valores finales y tabla de contraste definitiva en `identity.md`.
5. **Tokens y tipografía**: `global.css` (y fuentes si cambian).
6. **Componentes base y hero** (Historia 2).
7. **Marca**: favicon, apple-touch-icon y OG.
8. **Publicación v3.0.0**: revisión de las 12 combinaciones, Lighthouse, `version`, CHANGELOG, roadmap y tag.

Las tareas 3 y 4 necesitan a Cristopher frente al lienzo de Stitch. La tarea 2 no depende de ninguna otra.

## Seguimiento de complejidad

No hay violaciones de la constitución que justificar.
