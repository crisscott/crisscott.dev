# Investigación: Identidad visual nueva (v3.0.0)

La spec quedó aclarada el 2026-12-10 (notas en borrador visibles en `pnpm dev`; tipografía decidida en Stitch). Esta investigación fija lo que la spec deja abierto.

## 1. Punto de partida del código

- **Decisión**: el cambio se concentra en `src/styles/global.css` y en los componentes que usan utilitarios de acento. No hace falta limpiar colores sueltos antes.
- **Hallazgos** (revisión del 2026-12-11):
  - Ningún `.astro`, `.tsx`, `.ts` ni `.mdx` de `src/` tiene hex, `rgb()` ni colores de la paleta por defecto de Tailwind. SC-002 ya se cumple hoy y hay que mantenerlo.
  - Los tokens son semánticos (`bg`, `surface`, `surface-2`, `text`, `muted`, `border`, `border-strong`, `accent-from`, `accent-to`, `link`, `signal`, `on-accent`) y se exponen con `@theme inline` a partir de variables `--nc-*` por tema.
  - Usan el gradiente de acento: `Button`, `Hero`, `CasePage`, `Experience` y `404`. Usan `signal` (lima): `Card` y `Tag`. Usa `font-serif`: solo `Hero`. Usa `accent-from/to` directo: `Constellation` (y `Button`, para `::selection` y el anillo).
  - Los hex de Nocturne fuera de `src/` están en `public/favicon.svg`. `og-es.png`, `og-en.png` y `apple-touch-icon.png` son mapas de bits con la paleta vieja.

## 2. Tokens: qué se conserva y qué cambia

- **Decisión**: se conservan **todos** los nombres de utilitario (FR-005). Cambian sus valores, y dos cambian de significado:
  - `accent-from` / `accent-to`: el degradado pasa a ser de verde pasto a su variante oscura (o a café, si así lo decide la variante elegida). `bg-accent-gradient` y `text-accent-gradient` siguen existiendo.
  - `signal`: deja de ser un tercer acento (lima) y pasa a ser el **café** de apoyo (FR-002). `Card` y `Tag` no cambian de clases.
- **Variables internas**: el prefijo `--nc-*` y la clase `.prose-nc` se conservan en esta versión para no tocar componentes sin necesidad. Renombrarlos es un refactor sin cambio visible; queda para un PATCH posterior.
- **Alternativas descartadas**: renombrar tokens a `green`/`coffee` (obligaría a cambiar clases en más de 15 componentes y ata los nombres a los colores).

## 3. Contraste del verde pasto

- **Hecho**: `#4C9A2A` (verde de partida) contra blanco da unos 3,6:1. Alcanza para texto grande e íconos (3:1), no para texto normal (4,5:1).
- **Decisión**: la paleta define dos verdes: el de acento (superficies, íconos, bordes, texto grande) y uno "para texto" más oscuro en tema claro y más claro en tema oscuro, usado en `link` y en texto sobre fondos verdes. Es el caso límite de la spec; se documenta en `identity.md`.
- **Cómo se mide**: con la fórmula de luminancia relativa de WCAG 2.x, con un script de Node de un solo uso sin dependencias (no se versiona) o con la herramienta de contraste del navegador. La tabla completa va en `identity.md` (FR-003, SC-003).

## 4. Flujo con Stitch

- **Decisión**: se usa el MCP de Stitch (`mcp__stitch__*`) desde el agente y el lienzo web para que Cristopher compare y elija. Un proyecto de Stitch para la versión: "crisscott.dev v3".
- **Orden de generaciones** (cada una es una ronda separada; como máximo 3 variantes, FR-004):
  1. `create_design_system_from_design_md` con `docs/design/identity.md` (paleta inicial, tipografía candidata, principios y "no hacer").
  2. Hero de la portada, escritorio, tema oscuro, con el contenido real de `src/i18n/es.ts`. `generate_variants` con 3 variantes: al menos una con Space Grotesk + Instrument Serif y al menos una con la pareja que proponga el design system (FR-007). **Cristopher elige.**
  3. Hero elegido en móvil (375 px) y en tema claro: dos pantallas derivadas de la elegida, ajustadas con `edit_screens`. **Cristopher aprueba.**
  4. Hoja de componentes (navbar, footer, botón primario y secundario, tarjeta, etiqueta, enlace, bloque de artículo con h2, lista, cita y código), en oscuro y claro. **Cristopher aprueba.**
- **Qué pasa al repo**: valores (hex, tamaños, pesos, radios, espaciado, composición del hero) en `identity.md`, con el id de proyecto y de las pantallas aprobadas. Nunca el HTML exportado.
- **Sin acceso al MCP**: si Stitch no responde, la tarea se detiene y se avisa; no se sustituye por diseño a mano.

## 5. Tipografía

- **Decisión**: el design system propone una pareja de Fontsource (una sans para texto y títulos y, si hace falta, una de énfasis), y compite con la actual en la ronda del hero.
- **Si cambia**: se instala con `pnpm add` respetando `minimumReleaseAge` (7 días); se importa en `global.css` solo el subconjunto que se use (variable o pesos concretos), se quitan `@fontsource-variable/space-grotesk` y `@fontsource/instrument-serif` si dejan de usarse, y se actualiza la sección Stack de `AGENTS.md`.
- **Restricción**: máximo dos familias (FR-007), servidas desde el sitio y sin CDNs.

## 6. Imágenes OG, favicon y apple-touch-icon

- **Decisión**: fuentes en SVG versionadas en `design/brand/` (`favicon.svg`, `og-es.svg`, `og-en.svg`, `apple-touch-icon.svg`), con los hex de la paleta nueva y la tipografía elegida. `public/favicon.svg` es copia directa; los PNG (`og-es.png`, `og-en.png` de 1200×630 y `apple-touch-icon.png` de 180×180) se exportan una vez con Chrome headless, que ya está en la máquina, y se versionan.
- **Comando de exportación** (se documenta en `identity.md`): `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --screenshot=public/og-es.png --window-size=1200,630 --hide-scrollbars design/brand/og-es.svg`. Para que el texto use la fuente del sitio, el SVG declara `@font-face` apuntando al `.woff2` de Fontsource en `node_modules`.
- **Razón**: sin dependencias nuevas, editables en el repo y reproducibles. La composición sale de la pantalla aprobada del hero.
- **Alternativas descartadas**: generarlas en build con Satori (dependencias nuevas con scripts de instalación) y diseñarlas en Stitch (genera pantallas, no imágenes de tamaño exacto).

## 7. Notas en borrador en desarrollo (FR-010)

- **Decisión**: un único criterio en `src/lib/notes.ts`: una nota es visible si `!entry.data.draft || import.meta.env.DEV`. Se aplica en `getNotes` y `getNoteTranslation`. Las rutas `[slug].astro` y los índices ya pasan por esas funciones; hay que comprobar que el RSS (`[feed].xml.ts`) y `getStaticPaths` también.
- **Garantía**: en `pnpm build` `import.meta.env.DEV` es `false`, así que el resultado de producción no cambia. Se comprueba con `grep -r "como-construyo-este-sitio" dist/` sin resultados.
- **Aviso visual**: en dev, la nota en borrador muestra una etiqueta "Borrador" para no confundirla con una publicada (texto en `es.ts`/`en.ts`).

## 8. Constelación del hero

- **Decisión**: la decide la variante elegida (rehacer, reemplazar o quitar). Si se conserva, sus colores pasan a los tokens nuevos; si se quita, se borran `Constellation.astro` y la animación `constellation-draw` de `global.css`. En ningún caso quedan colores viejos (caso límite).

## 9. Tamaño de la versión

- **Decisión**: 8 tareas, dentro del límite del Principio II. Las rondas de Stitch son tareas propias porque cada una termina en una decisión de Cristopher y en un PR de documentación con los valores aprobados.
- **Si crece**: si la hoja de componentes o la tipografía obligan a más de 8 tareas, lo que sobre (por ejemplo, el renombre de `--nc-*`) pasa a una versión PATCH posterior, no a esta.
