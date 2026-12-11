---
description: "Tareas de la versión v3.0.0: identidad visual nueva (verde pasto y café)"
---

# Tareas: Identidad visual nueva (v3.0.0)

**Entrada**: documentos de diseño en `specs/002-visual-identity/`

**Requisitos previos**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/design-tokens.md](contracts/design-tokens.md), [quickstart.md](quickstart.md)

**Pruebas**: la spec no pide pruebas automatizadas. Se verifica con los pasos de `quickstart.md`.

**Organización**: por historia de usuario. Cada tarea es un PR hacia `002-visual-identity`, salvo T008, que es el PR final a `main`.

## Formato: `[ID] [P?] [Historia] Descripción`

- **[P]**: se puede hacer en paralelo (otros archivos, sin depender de tareas pendientes).
- **[Historia]**: US1 (elegir la dirección visual) o US2 (componentes base con la identidad nueva).

## Antes de abrir cada PR

1. `pnpm check && pnpm build` sin errores ni warnings.
2. Si cambia algo visible, una línea en `## [Sin publicar]` de `CHANGELOG.md`.
3. Revisar el diff con el agente (`/code-review` o `/review`) y resolver lo que encuentre.

## PRs

| Tarea | Rama | Necesita a Cristopher |
|---|---|---|
| T001 | `docs/identity-direction` | Revisar la paleta de partida |
| T002 | `feat/drafts-in-dev` | No |
| T003 | `docs/stitch-hero` | Elegir la variante del hero en Stitch |
| T004 | `docs/stitch-components` | Aprobar hero móvil, hero claro y hoja de componentes |
| T005 | `feat/identity-tokens` | No |
| T006 | `feat/identity-components` | Revisar en el navegador |
| T007 | `feat/brand-assets` | Revisar las imágenes |
| T008 | `002-visual-identity` → `main` | Aprobar las 12 combinaciones, el merge y el tag |

---

## Fase 1: Base

**Propósito**: fijar la dirección por escrito antes de generar nada en Stitch y dejar visible la nota en borrador para revisar el diseño de artículo.

- [x] T001 Crear `docs/design/identity.md` con la estructura de `docs/design/direction.md` (principios, paleta oscuro y claro, contraste, tipografía candidata, espaciado, radios, componentes de referencia, movimiento, "no hacer"), partiendo de la paleta de los Supuestos de la spec (verde pasto ≈ `#4C9A2A`, café ≈ `#8B5E3C`) y de research.md §2–3: dos verdes (acento y "para texto"), `signal` como café y neutros derivados de ambos. Incluir la tabla de contraste según `data-model.md` → Pareja de contraste (Tema, Texto / fondo, Ratio, Mínimo, Resultado) para cada token de `data-model.md` → Token de color en ambos temas. Mover `docs/design/direction.md` a `docs/archive/v2/direction.md` con `git mv` y actualizar en `AGENTS.md` las referencias a `direction.md` (Stack y "Movimiento") para que apunten a `docs/design/identity.md` (FR-001, FR-009).

- [ ] T002 [P] Mostrar las notas en borrador solo en desarrollo (FR-010, research.md §7, `contracts/design-tokens.md` → Notas en borrador): en `src/lib/notes.ts`, una nota es visible si `!entry.data.draft || import.meta.env.DEV`, aplicado en `getNotes` y `getNoteTranslation`; revisar que `src/pages/notas/[slug].astro`, `src/pages/en/notes/[slug].astro`, `src/pages/[feed].xml.ts` y `src/pages/en/[feed].xml.ts` usan ese criterio. Mostrar la etiqueta de borrador en `src/components/notes/NotePage.astro` y `NotesIndex.astro` con la clave nueva `notes.draft` en `src/i18n/es.ts` ("Borrador") y `src/i18n/en.ts` ("Draft"). Verificar el paso 5 de `quickstart.md` y revisar la etiqueta de borrador en el navegador a 375 px y escritorio, en tema claro y oscuro (Principio II).

**Punto de control**: `identity.md` existe, su tabla no tiene filas que fallen, Cristopher aprueba la paleta de partida y la nota en borrador se ve en `pnpm dev`.

---

## Fase 2: Historia 1, elegir la dirección visual (Prioridad: P1)

**Objetivo**: Cristopher compara como máximo 3 variantes del hero y aprueba la elegida en móvil y en tema claro.

**Prueba independiente**: un proyecto de Stitch con el design system cargado, las variantes del hero y la elegida; `identity.md` registra la decisión, las descartadas y los ids de pantalla.

- [ ] T003 [US1] Ronda del hero en Stitch (research.md §4, pasos 1 y 2): crear el proyecto "crisscott.dev v3", cargar `docs/design/identity.md` con `create_design_system_from_design_md`, generar el hero de la portada (escritorio, tema oscuro, con los textos reales de `src/i18n/es.ts`) y pedir 3 variantes con `generate_variants`: al menos una con Space Grotesk + Instrument Serif y al menos una con la pareja que proponga el design system (FR-004, FR-007). Comprobar que todas usan solo colores de la paleta (escenario 1). Cristopher elige en el lienzo. Registrar en `docs/design/identity.md` la elegida, las descartadas (con el motivo), la tipografía ganadora y qué pasa con la constelación (research.md §8), según `data-model.md` → Pieza de Stitch (Nombre, Variantes, Estado, Registro). Si el MCP de Stitch no responde, detenerse y avisar.
- [ ] T004 [US1] [US2] Derivadas y hoja de componentes en Stitch (research.md §4, pasos 3 y 4): generar la versión móvil (375 px) y la de tema claro del hero elegido, ajustarlas con `edit_screens` hasta que Cristopher las apruebe (escenario 2), y generar la hoja de componentes (navbar, footer, botón primario y secundario, tarjeta, etiqueta, enlace y bloque de artículo con h2, lista, cita y código) en oscuro y claro. Marcar cada pieza como `aprobada` según `data-model.md` → Pieza de Stitch.Estado y Pieza de Stitch.Registro. Pasar a `docs/design/identity.md` los valores aprobados (hex por token y tema, tipografía y escala, radios, espaciado, composición del hero) y rehacer la tabla de contraste con los valores finales: el 100 % en AA o mejor (FR-003, SC-003). Si un verde no alcanza AA con su texto, usar la variante más oscura y documentarlo (caso límite).

**Punto de control**: dirección visual cerrada y documentada; no hay más generaciones en Stitch en esta versión.

---

## Fase 3: Historia 2, componentes base con la identidad nueva (Prioridad: P1)

**Objetivo**: todas las páginas actuales adoptan la identidad nueva al cambiar los tokens y los componentes compartidos.

**Prueba independiente**: pasos 1 a 6 de `quickstart.md`.

- [ ] T005 [US2] Reemplazar los valores de los tokens en `src/styles/global.css` (`:root, .dark` y `.light`) por los de `docs/design/identity.md`, según `data-model.md` → Token de color (`bg`, `surface`, `surface-2`, `text`, `muted`, `border`, `border-strong`, `accent-from`, `accent-to`, `link`, `signal`, `on-accent`), conservando todos los utilitarios de `contracts/design-tokens.md`. Actualizar la tipografía según `data-model.md` → Tipografía.`font-sans`, Tipografía.`font-serif` (o quitarla si la variante no usa familia de énfasis) y Tipografía.Escala, y los radios si la variante elegida lo pide. Si cambió la tipografía: `pnpm add` de las fuentes nuevas de Fontsource (máximo dos familias), importar en `global.css` solo lo que se use, quitar las que sobren y actualizar la línea de fuentes de `AGENTS.md` (research.md §5). Cambiar el comentario de cabecera de `global.css` para que apunte a `identity.md`. Verificar los pasos 1 a 3 y 6 de `quickstart.md` (revisión en el navegador a 375 px y escritorio, en claro y oscuro).
- [ ] T006 [US2] Aplicar la hoja de componentes aprobada a los componentes de la tabla "Reglas por componente" de `contracts/design-tokens.md`: `src/components/layout/{Navbar.astro,Footer.astro,MobileMenu.tsx,ThemeToggle.tsx,LanguagePicker.astro}`, `src/components/ui/{Button.astro,Card.astro,Tag.astro}`, `.prose-nc` en `src/styles/global.css` y el hero (`src/components/sections/Hero.astro`, más `Constellation.astro` y la animación `constellation-draw` si se conservan, o su eliminación si no). Solo con utilitarios de tokens. Verificar los pasos 1 a 3 y 6 de `quickstart.md` (incluida la captura de la demo CFDI sobre el fondo nuevo).

**Punto de control**: el sitio entero se ve con la identidad nueva en ambos temas.

---

## Fase 4: Marca

- [ ] T007 [P] Rehacer los recursos de marca según `data-model.md` → Recurso de marca y research.md §6: crear `design/brand/favicon.svg`, `design/brand/apple-touch-icon.svg`, `design/brand/og-es.svg` y `design/brand/og-en.svg` con la paleta y la tipografía de `identity.md` y la composición del hero elegido; copiar el favicon a `public/favicon.svg` y exportar con Chrome headless `public/apple-touch-icon.png` (180×180), `public/og-es.png` y `public/og-en.png` (1200×630). Documentar el comando de exportación en `identity.md` (FR-008). Verificar los pasos 2 y 8 de `quickstart.md`. Depende de T004.

---

## Fase 5: Publicación de v3.0.0

- [ ] T008 Preparar el PR final de `002-visual-identity` a `main` (pasos de "Publicar una versión" en `AGENTS.md`):
  1. Recorrer los pasos 1 a 6 de `quickstart.md` y obtener la aprobación de Cristopher de las 12 combinaciones (SC-005).
  2. Lighthouse móvil con `pnpm preview` sobre `/`, `/en/` y `/casos/cfdi-assistant/` (paso 7, SC-004).
  3. `version` a `3.0.0` en `package.json`, `[Sin publicar]` a `[3.0.0] - <fecha del merge>` en `CHANGELOG.md` con su enlace de comparación, y 002 a "Publicada" en `specs/README.md`.
  4. Quitar de `AGENTS.md` la frase "Mientras v3.0.0 está en curso…" y revisar que no quede ninguna referencia a "Nocturne Editorial" fuera de `docs/archive/`.
  5. `/code-review` del diff completo contra `main`.
  6. Tras el merge, y con aprobación de Cristopher, tag `v3.0.0` sobre el commit de merge y paso 8 de `quickstart.md` en producción.

---

## Dependencias y orden

- **T001** bloquea **T003** (el design system se carga desde `identity.md`).
- **T003** → **T004** → **T005** → **T006**.
- **T007** necesita **T004** (paleta, tipografía y composición finales); puede ir en paralelo con T005 y T006.
- **T002** no depende de nada; conviene antes de T006, que revisa la nota en borrador.
- **T008** necesita todas las anteriores fusionadas en `002-visual-identity`.

## Paralelismo

```text
En paralelo con T001, T003 o T004: T002 (src/lib/notes.ts, notas, i18n)
En paralelo con T005 y T006: T007 (design/brand/, public/)
```

## Estrategia

1. **Dirección primero**: T001, T003 y T004 cierran todas las decisiones de diseño con Cristopher antes de tocar código.
2. **Cambio en dos pasos**: T005 cambia los tokens (el sitio ya adopta los colores nuevos) y T006 ajusta los componentes a la hoja aprobada.
3. **Marca y publicación**: T007 en paralelo y T008 al final, con las 12 combinaciones aprobadas.
