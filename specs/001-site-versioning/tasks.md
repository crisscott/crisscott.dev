---
description: "Tareas de la versión v2.2.0: versión visible del sitio"
---

# Tareas: Versión visible del sitio (v2.2.0)

**Entrada**: documentos de diseño en `specs/001-site-versioning/`

**Requisitos previos**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/footer-version.md](contracts/footer-version.md), [quickstart.md](quickstart.md)

**Pruebas**: la spec no pide pruebas automatizadas. Se verifica con los pasos de `quickstart.md`.

**Organización**: por historia de usuario, para que cada una se implemente y se compruebe por separado. Cada tarea es un PR, como pide `AGENTS.md`.

## Formato: `[ID] [P?] [Historia] Descripción`

- **[P]**: se puede hacer en paralelo (otro archivo, sin depender de tareas pendientes).
- **[Historia]**: historia de la spec a la que pertenece (US1, US2).

## Antes de abrir cada PR

Toda tarea que abre un PR termina con estos dos pasos (Flujo de desarrollo de la constitución):

1. `pnpm check && pnpm build` sin errores ni warnings.
2. Revisar el diff con el agente (`/code-review` en Claude Code o `/review` en Codex) y resolver lo que encuentre.

## PRs

| Tarea | Rama | Destino |
|---|---|---|
| T001 | `feat/footer-version` | `001-site-versioning` |
| T002 | `docs/changelog` | `001-site-versioning` |
| T003 | `docs/release-process` | `001-site-versioning` |
| T004 | `001-site-versioning` | `main` |
| T005 | (sin PR: tags tras el merge) | — |

---

## Fase 1: Historia 1, ver la versión en el footer (Prioridad: P1) 🎯 MVP

**Objetivo**: todas las páginas, en ES y EN, muestran `vX.Y.Z` en el footer y enlazan al historial de cambios.

**Prueba independiente**: pasos 1 a 5 de `quickstart.md`. Antes del PR final el footer muestra `v0.0.1`, y es lo esperado.

- [ ] T001 [US1] Mostrar la versión en el footer, en este orden:
  1. En `src/data/site.ts`, agregar `site.version` y `site.changelog` según `data-model.md` → Datos del sitio (`site.version`, `site.changelog`) y research.md §1–2: importar `package.json` como JSON (sin `process.env` ni `define`) y armar la URL con `site.repo`.
  2. En `src/i18n/es.ts` y `src/i18n/en.ts`, agregar `footer.version` y `footer.changelog` con los textos de la tabla "Claves de i18n nuevas" de `contracts/footer-version.md`.
  3. En `src/components/layout/Footer.astro`, agregar el enlace de la versión junto al de "Código del sitio en GitHub", cumpliendo las reglas C1 a C6 de `contracts/footer-version.md` (texto `v{site.version}`, `href={site.changelog}`, `aria-label` con `footer.version` y `footer.changelog`, misma clase que el enlace del código fuente).
  4. Verificar con los pasos 1 a 5 de `quickstart.md`: `grep -rL` sin resultados sobre `dist/`, el cambio de prueba de `version` (sin commitearlo), el `aria-label` en `/` y `/en/`, y la revisión en el navegador a 375 px y escritorio, en tema claro y oscuro.
  5. Seguir "Antes de abrir cada PR".

**Punto de control**: la Historia 1 funciona sola.

---

## Fase 2: Historia 2, historial de cambios legible (Prioridad: P2)

**Objetivo**: cualquier persona puede leer qué cambió en cada versión desde v1.0.0.

**Prueba independiente**: abrir `CHANGELOG.md` en GitHub y encontrar v1.0.0 a v2.1.1 con fecha, más la sección `[Sin publicar]` con lo de v2.2.0. Las 5 versiones con fecha, como pide la spec, se ven al terminar T004.

- [ ] T002 [P] [US2] Crear `CHANGELOG.md` en la raíz en formato Keep a Changelog 1.1.0 en español, según `data-model.md` → Entrada del CHANGELOG (encabezado, grupos, enlace de comparación) y las fechas de research.md §5. Incluir `## [Sin publicar]` con lo de esta versión (versión en el footer, CHANGELOG, tags) y entradas para 2.1.1, 2.1.0, 2.0.0 y 1.0.0, resumidas de los PR #28, #26 y #25, `docs/archive/v2/` y el historial de `specs/README.md`, sin clientes, nombres internos ni métricas (Principio III). Seguir "Antes de abrir cada PR".

---

## Fase 3: Proceso de publicación (FR-007)

- [ ] T003 [P] Ampliar en `AGENTS.md` el punto "Publicar una versión" del flujo de trabajo: subir `version` en `package.json`, pasar `[Sin publicar]` a `[X.Y.Z] - AAAA-MM-DD` en `CHANGELOG.md` con su enlace de comparación, y, tras el merge, `git tag -a vX.Y.Z <merge> -m "vX.Y.Z"` y `git push origin vX.Y.Z`. Agregar en `specs/README.md` que una versión pasa a "Publicada" cuando tiene su tag. Seguir "Antes de abrir cada PR".

---

## Fase 4: Publicación de v2.2.0

- [ ] T004 Preparar el PR final de `001-site-versioning` a `main`:
  1. `version` a `2.2.0` en `package.json` (`data-model.md` → Versión.version), `[Sin publicar]` a `[2.2.0] - <fecha del merge>` en `CHANGELOG.md` y el estado de 001 a "Publicada" en `specs/README.md`.
  2. Repetir los pasos 1 y 2 de `quickstart.md` buscando `v2.2.0`.
  3. Paso 7 de `quickstart.md`: Lighthouse móvil con `pnpm preview` sobre `/` y una nota, dentro del presupuesto del Principio VI y sin scripts nuevos (SC-004).
  4. Seguir "Antes de abrir cada PR".
- [ ] T005 Justo después del merge de T004 y con aprobación de Cristopher, crear los tags anotados de `data-model.md` → Tag de git (`v1.0.0`, `v2.0.0`, `v2.1.0`, `v2.1.1` y `v2.2.0` sobre el commit de merge), publicarlos con `git push origin <tags>` y comprobar el paso 6 de `quickstart.md` (exactamente 5 tags, SC-002). Hasta este paso, los enlaces de comparación del CHANGELOG apuntan a tags que aún no existen.

---

## Dependencias y orden

- **T001** (Historia 1), **T002** (Historia 2) y **T003** no dependen entre sí: tocan archivos distintos.
- **T004** necesita T001, T002 y T003 fusionados en `001-site-versioning`.
- **T005** necesita el merge de T004 a `main`.

## Paralelismo

```text
En paralelo: T001 (src/), T002 (CHANGELOG.md) y T003 (AGENTS.md, specs/README.md)
```

## Estrategia

1. **MVP**: T001. Con eso el footer ya muestra la versión.
2. **Historial**: T002 y T003, en PRs aparte y sin tocar código.
3. **Publicación**: T004 sube la versión y comprueba el rendimiento; T005 crea los tags. Hasta T005 no se cumple SC-002.
