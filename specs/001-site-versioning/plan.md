# Plan de implementación: Versión visible del sitio

**Rama**: `001-site-versioning` | **Fecha**: 2026-12-10 | **Spec**: [spec.md](spec.md)

**Entrada**: spec de la versión en `specs/001-site-versioning/spec.md`

## Resumen

El footer de todas las páginas muestra `vX.Y.Z`, leído en build de `version` de `package.json`, y enlaza a `CHANGELOG.md` en GitHub. El repo gana un `CHANGELOG.md` en formato Keep a Changelog con las versiones de v1.0.0 a v2.2.0, y tags `v*` sobre los commits históricos. `AGENTS.md` documenta cómo se publica una versión. Las decisiones están en [research.md](research.md).

## Contexto técnico

**Lenguaje/versión**: TypeScript (strict) en Astro 7, sobre Node 26 LTS

**Dependencias principales**: Astro 7 (salida estática), Tailwind CSS 4. Ninguna nueva.

**Almacenamiento**: N/A. La versión vive en `package.json`; el historial, en `CHANGELOG.md` y en los tags de git.

**Pruebas**: `pnpm check` (tipos y claves de i18n), `pnpm build` y comprobaciones con `grep` sobre `dist/` (ver [quickstart.md](quickstart.md)). No se agrega framework de pruebas.

**Plataforma**: sitio estático en S3 + CloudFront

**Tipo de proyecto**: sitio web estático (un solo proyecto)

**Metas de rendimiento**: presupuesto de Lighthouse del Principio VI sin cambios; cero JavaScript de cliente nuevo

**Restricciones**: versión con una sola fuente (FR-002); ES y EN en el mismo PR; contraste AA en claro y oscuro

**Alcance**: 1 componente (`Footer.astro`), 1 archivo de datos, 2 diccionarios, 2 documentos (`CHANGELOG.md`, `AGENTS.md`), 5 tags

## Revisión de la constitución

*Compuerta: debe pasar antes de la fase 0 y revisarse después de la fase 1.*

| Principio | Cómo lo cumple este plan | Estado |
|---|---|---|
| I. Primero la spec | Spec aprobada; este plan y `tasks.md` antes de escribir código | ✅ |
| II. Fases pequeñas y medibles | Un objetivo; 4 criterios medibles (SC-001 a SC-004); tareas de un PR cada una; revisión en navegador a 375 px y escritorio, claro y oscuro | ✅ |
| III. Solo trabajo público | El enlace va a un archivo real del repo público; el CHANGELOG no menciona clientes, nombres internos ni métricas | ✅ |
| IV. Blog de primera clase | No aplica: no toca notas ni navegación | ✅ |
| V. Diseño puntual y tokens | Sin rediseño: reutiliza el estilo del enlace al código fuente con tokens existentes (`text-muted`, `hover:text-text`). No pasa por Stitch porque no hay pantalla ni componente nuevo | ✅ |
| VI. Rápido, accesible, privado | Render en servidor, sin JS de cliente ni terceros; nombre accesible que contiene el texto visible | ✅ |
| VII. SemVer visible | Es la implementación de este principio: versión en el footer, `version` en `package.json`, CHANGELOG y tags | ✅ |
| VIII. Bilingüe | `footer.version` y `footer.changelog` en `es.ts` y `en.ts` en el mismo PR | ✅ |
| Restricciones técnicas | Ninguna dependencia nueva | ✅ |
| Flujo de desarrollo | Tareas en ramas `feat/`/`docs/` hacia `001-site-versioning`; PR final a `main` con `version`, CHANGELOG y tag | ✅ |

**Resultado antes de la fase 0**: pasa sin violaciones.

**Resultado después de la fase 1**: pasa. El diseño no agrega dependencias, JavaScript de cliente ni estilos nuevos, y el contrato de UI exige las dos claves en ambos idiomas.

## Estructura del proyecto

### Documentación (esta versión)

```text
specs/001-site-versioning/
├── spec.md
├── plan.md              # Este archivo
├── research.md          # Fase 0
├── data-model.md        # Fase 1
├── quickstart.md        # Fase 1
├── contracts/
│   └── footer-version.md
└── tasks.md             # Fase 2 (/speckit-tasks)
```

### Código y archivos que cambian

```text
package.json                        # version: 0.0.1 → 2.2.0 (solo en el PR final)
CHANGELOG.md                        # nuevo
AGENTS.md                           # cómo publicar una versión (FR-007)
specs/README.md                     # estado "Publicada" de 001
src/
├── data/site.ts                    # site.version y site.changelog
├── components/layout/Footer.astro  # enlace con la versión
└── i18n/
    ├── es.ts                       # footer.version, footer.changelog
    └── en.ts                       # footer.version, footer.changelog
```

**Decisión de estructura**: proyecto único de Astro. No se crean carpetas; los cambios caen en los archivos existentes de datos, layout e i18n.

## Orden propuesto

1. **Footer con la versión** (Historia 1, P1): datos, i18n y `Footer.astro`. Con `version` aún en `0.0.1` el footer mostrará `v0.0.1`; es esperado hasta el PR final.
2. **CHANGELOG** (Historia 2, P2): `CHANGELOG.md` con v1.0.0 a v2.1.1 y una sección `[Sin publicar]` con lo de esta versión.
3. **AGENTS.md** (FR-007): pasos para publicar una versión, formato del CHANGELOG y comandos de tags.
4. **PR final a `main`**: `version` a `2.2.0`, `[Sin publicar]` pasa a `[2.2.0] - fecha`, y tras el merge se crean y publican los 5 tags (con aprobación de Cristopher).

## Seguimiento de complejidad

No hay violaciones de la constitución que justificar.
