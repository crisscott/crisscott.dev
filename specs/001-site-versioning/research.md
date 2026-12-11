# Investigación: Versión visible del sitio (v2.2.0)

La spec no dejó puntos "NEEDS CLARIFICATION". Esta investigación fija las decisiones técnicas que la spec deja abiertas.

## 1. Cómo leer la versión de `package.json` al construir

- **Decisión**: importar `package.json` como JSON (`import pkg from "../../package.json"`) en `src/data/site.ts` y exponer `site.version`. El footer lo lee de ahí.
- **Razón**: Vite resuelve el import JSON en build y Astro lo renderiza en el servidor, así que no llega JavaScript al cliente (SC-004). El tsconfig `astro/tsconfigs/strict` ya trae `resolveJsonModule`. Los datos siguen viviendo en `src/data/`, como pide `AGENTS.md`.
- **Alternativas descartadas**:
  - `process.env.npm_package_version`: solo existe si el build corre con `pnpm run`. Con `astro build` directo queda vacío y el footer mostraría `vundefined`.
  - `define` en `astro.config.mjs` (`__APP_VERSION__`): funciona, pero agrega una global, su declaración de tipos y un paso de configuración que el import directo evita.
  - Escribir la versión en `es.ts`/`en.ts`: lo prohíbe FR-002.

## 2. A dónde apunta el enlace del footer

- **Decisión**: `https://github.com/crisscott/crisscott.dev/blob/main/CHANGELOG.md`, sin ancla, armado como `${site.repo}/blob/main/CHANGELOG.md` en `src/data/site.ts` (`site.changelog`).
- **Razón**: el CHANGELOG va de la versión más nueva a la más vieja, así que la versión del footer es la primera entrada que se ve. Un enlace sin ancla nunca apunta a una sección inexistente (caso límite de la spec) y sigue siendo válido entre el deploy y la creación del tag.
- **Alternativas descartadas**:
  - Ancla al encabezado (`#220---2026-12-10`): GitHub la deriva del texto completo, fecha incluida, así que depende de la fecha y se rompe con cualquier cambio de formato.
  - `blob/v2.2.0/CHANGELOG.md`: el tag se crea después del merge, y entre el deploy (automático al hacer push a `main`) y el tag el enlace daría 404.
  - Página de changelog dentro del sitio: fuera de alcance según la spec.

## 3. Texto visible y nombre accesible

- **Decisión**: el texto visible es `v2.2.0`. El `aria-label` es `"{footer.version} v2.2.0: {footer.changelog}"` (por ejemplo "Versión v2.2.0: historial de cambios en GitHub").
- **Razón**: el nombre accesible contiene el texto visible (WCAG 2.5.3, Label in Name), dice a dónde lleva (FR-004) y las dos claves nuevas viven en `es.ts` y `en.ts`.
- **Estilo**: el mismo del enlace "Código del sitio en GitHub" (`text-muted`, `hover:text-text`, misma pestaña). No hay rediseño del footer (fuera de alcance).

## 4. Prerelease y formato

- **Decisión**: el footer muestra `v` + la cadena de `version` tal cual, sin parsearla. `3.0.0-beta.1` se ve como `v3.0.0-beta.1`.
- **Razón**: cubre el caso límite sin código extra.

## 5. Formato del CHANGELOG

- **Decisión**: Keep a Changelog 1.1.0 en español. Encabezados `## [X.Y.Z] - AAAA-MM-DD`, grupos `### Agregado`, `### Cambiado`, `### Eliminado`, `### Corregido`, y enlaces de comparación al pie (`[2.2.0]: …/compare/v2.1.1...v2.2.0`).
- **Fechas históricas**: las de los commits que lleva cada tag (FR-006): v1.0.0 2025-11-23 (`9ca4996`), v2.0.0 2026-12-05 (`b67c506`), v2.1.0 2026-12-10 (`fe904b4`), v2.1.1 2026-12-10 (`30a37ab`). La de v2.2.0 se pone en el PR final con la fecha del merge.
- **Contenido**: cada entrada resume lo publicado según los PR #25, #26 y #28, `docs/archive/v2/` y `specs/README.md`, sin nombres internos ni clientes (Principio III).

## 6. Tags históricos

- **Decisión**: tags anotados (`git tag -a v2.0.0 b67c506 -m "v2.0.0"`), que se publican con `git push origin v1.0.0 v2.0.0 v2.1.0 v2.1.1` solo después del merge de la versión a `main`. `v2.2.0` va sobre el commit de merge del PR final.
- **Razón**: los tags anotados guardan fecha y autor, y GitHub los lista igual que los ligeros. Publicar los históricos junto con `v2.2.0`, y no antes, evita que los enlaces de comparación del CHANGELOG apunten a tags que todavía no están en `main`.
- **Nota**: crear y subir tags es una acción hacia fuera; se hace con aprobación explícita de Cristopher en el momento.

## 7. Cómo se verifica

- **Decisión**: sin framework de pruebas nuevo. Se verifica con `pnpm check && pnpm build`, un `grep -L` sobre `dist/**/*.html` (SC-001) y una revisión en el navegador a 375 px y escritorio, en tema claro y oscuro (Principio II). Los pasos están en `quickstart.md`.
- **Razón**: el cambio es una línea de datos y un enlace; una suite de pruebas sería una dependencia nueva sin justificación (Restricciones técnicas).
