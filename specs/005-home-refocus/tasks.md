---
description: "Tareas de la versión v3.3.0: portada centrada en notas y proyectos"
---

# Tareas: Portada centrada en notas y proyectos (v3.3.0)

**Entrada**: documentos de diseño en `specs/005-home-refocus/`

**Requisitos previos**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/home.md](contracts/home.md), [quickstart.md](quickstart.md)

**Pruebas**:
- no hay lógica pura nueva, así que no hay pruebas nuevas de `node --test`; `node --test src/lib/` debe seguir en verde;
- el resto se verifica con los pasos de `quickstart.md`.

**Organización**: por historia de usuario. Cada tarea es un PR hacia `005-home-refocus`, salvo T007, que es el PR final a `main`.

## Formato: `[ID] [P?] [Historia] Descripción`

- **[P]**: se puede hacer en paralelo (otros archivos, sin depender de tareas pendientes).
- **[Historia]**:
  - US1: entender el sitio y empezar a leer;
  - US2: conocer a Cristopher sin que sea el centro.

## Antes de abrir cada PR

1. `pnpm check && pnpm build` sin errores, warnings ni hints, y `node --test src/lib/` en verde.
2. Si cambia algo visible:
   - revisión en el navegador a 375 px y 1280 px, en claro y oscuro;
   - una línea en `## [Sin publicar]` de `CHANGELOG.md`.
3. Revisar el diff con el agente (`/code-review` o `/review`) y resolver lo que encuentre.

## PRs

| Tarea | Rama | Necesita a Cristopher |
|---|---|---|
| T001 | `chore/home-cleanup` | No |
| T002 | `docs/stitch-hero` | Elegir la variante del hero, aprobar la móvil y aprobar los textos (hero, SEO, OG) |
| T003 | `feat/home-hero` | Revisar en el navegador |
| T004 | `docs/stitch-home` | Elegir las variantes de últimas notas, proyectos y sobre mí con contacto, y aprobar las móviles |
| T005 | `feat/home-notes` | Revisar en el navegador |
| T006 | `feat/home-about` | Aprobar el párrafo de "Sobre mí" y revisar en el navegador |
| T007 | `005-home-refocus` → `main` | Aprobar las 8 combinaciones, el merge y el tag |

---

## Fase 1: Limpieza (sin diseño nuevo)

- [ ] T001 [P] Quitar los bloques que salen de la portada (FR-003, SC-003; research.md §6 y §7):
  - Borrar `src/components/sections/WhatIDo.astro`, `src/components/sections/HowIWork.astro`, `src/components/sections/Stack.astro` y `src/data/aiStack.ts`, y quitarlos de `src/pages/index.astro` y `src/pages/en/index.astro`.
  - `src/data/navigation.ts`: quitar "Cómo trabajo" (data-model.md › Enlace de navegación). "Sobre mí" se agrega en T006, cuando exista la sección.
  - `src/i18n/{es,en}.ts`: borrar `whatIDo.*`, `howIWork.*`, `stack.ai*`, `stack.heading`, `stack.tech*`, `stack.main`, `nav.howIWork` y las claves que ya estaban sin uso (`site.role`, `site.tagline`, `lang.name`, `nav.home`, `note.otherVersion`). Las categorías `stack.backend/frontend/data/ops` y `techStack.ts` se quedan hasta T006, porque las sigue importando `techStack.ts`.
  - Correr el paso 3 de `quickstart.md`: lo único "sin uso" que puede quedar es lo que T006 retira (`techStack.ts` y sus categorías).
  - Línea en el CHANGELOG: la portada deja "Qué hago", "Cómo trabajo con IA" y "Stack".

---

## Fase 2: Historia 1, entender el sitio y empezar a leer (P1) 🎯 MVP

**Objetivo**: el hero dice qué es el sitio, lleva a las notas y la primera nota se ve sin desplazarse.

**Prueba independiente**: pasos 2, 4.1 a 4.4 y 5 de `quickstart.md`.

- [ ] T002 [US1] Diseñar el hero en Stitch y proponer los textos (FR-002, FR-002a, FR-004, FR-005; research.md §3, §4, §8 y §9):
  - Dónde: proyecto `projects/17685696584201812217`, design system `assets/17601974502948692005`.
  - Qué: una generación del hero en escritorio, tema oscuro, con como máximo 3 variantes. Requisitos de las tres:
    - campo de partículas detrás;
    - titular con el propósito nuevo;
    - párrafo corto;
    - "Leer las notas" (principal) y "Ver proyectos" (secundaria);
    - sin píldora de disponibilidad, email ni CV;
    - la parte de arriba de la primera nota visible debajo en 1280 × 800.
  - Textos: proponer en ES y EN el titular, el párrafo, `home.title`, `home.description` y el texto de la imagen OG.
  - Cristopher elige una variante y aprueba los textos. Luego se genera la móvil (375 px) hasta que la apruebe.
  - Registrar en `docs/design/identity.md`: actualizar "Hero" y abrir la sección "Portada" con IDs elegidos y descartados y su motivo. Solo valores; el HTML no entra al repo.
- [ ] T003 [US1] Hero y metadatos según T002 (FR-002, FR-002a, FR-005, SC-002; contracts/home.md):
  - `src/components/sections/Hero.astro`: `id="hero"`, acciones según data-model.md › Acción del hero (`label`, `href`, `variant`) con `hasNotes` de `getNotes(lang)`, sin píldora, email ni CV. Altura según research.md §4; `ParticleField.astro` se mantiene y se ajusta solo si hace falta.
  - `src/i18n/{es,en}.ts`: textos aprobados (`hero.*`, `home.title`, `home.description`, `og.alt`); borrar `hero.ctaContact`, `hero.status` (pasa a `about.status` en T006, que la recrea) y `hero.domains` si el diseño la quita.
  - `design/brand/og-{es,en}.svg` con el titular nuevo y sin píldora, exportadas a `public/og-{es,en}.png` con el comando de `identity.md` › Recursos de marca. Actualizar su descripción ahí.
  - Verificar el paso 4.2 de `quickstart.md`. El paso 5 (SC-002) se cierra en T005, cuando exista la sección de notas.
- [x] T004 [US1] [US2] Diseñar en Stitch las otras tres piezas (FR-004; research.md §2, §5 y §9), cada una en su generación, en escritorio, tema oscuro y con como máximo 3 variantes:
  1. **Últimas notas**: 3 notas (fecha, tiempo de lectura, título, descripción, etiquetas) y "Todas las notas", partiendo de la fila del índice de notas.
  2. **Proyectos**: con 1 proyecto (el caso de hoy) y enlace a todos.
  3. **Sobre mí con contacto**: párrafo, "Disponible para proyectos", experiencia resumida (empresa, puesto y periodo), formación en una línea, stack principal, CV; y contacto con email, LinkedIn, GitHub y CV.

  Cristopher elige una variante de cada pieza. Después se genera la versión móvil de cada una, hasta que la apruebe. Se registran en `docs/design/identity.md` › "Portada".

  Resultado (2026-12-18): Últimas notas C (destacada y dos columnas), Proyectos C (tarjeta con terminal, con la salida real del README del Asistente CFDI) y Sobre mí A (dos columnas y franja de contacto), con sus móviles y el párrafo aprobado.
- [x] T005 [US1] Últimas notas y proyectos según T004 (FR-001, SC-001, SC-002; contracts/home.md):
  - `src/components/sections/LatestNotes.astro` (nuevo, `id="latest-notes"`): data-model.md › Nota reciente, con la nota más reciente destacada y las dos siguientes en columnas (variante C, así que no reutiliza `NoteRow` tal cual); no se renderiza si el idioma no tiene notas (data-model.md › Sección de portada.visible).
  - `src/components/sections/FeaturedProjects.astro`: tarjeta con la terminal de la variante C.
  - `src/pages/index.astro` y `src/pages/en/index.astro`: orden de data-model.md › Sección de portada.
  - Claves i18n nuevas en ES y EN.
  - Verificar los pasos 2, 4.1 a 4.4 y 5 de `quickstart.md`.

**Punto de control**: `/` muestra hero, últimas notas y proyectos, con la primera nota por encima del pliegue en 1280 × 800.

---

## Fase 3: Historia 2, conocer a Cristopher sin que sea el centro (P2)

**Objetivo**: un resumen profesional corto al final, con CV y contacto a un clic.

**Prueba independiente**: pasos 4.5 a 4.7 de `quickstart.md`.

- [x] T006 [US2] Sobre mí y contacto según T004 (FR-003, FR-006, SC-003; research.md §5 y §6):
  - `src/components/sections/About.astro` (nuevo, `id="about"`): párrafo (Cristopher lo aprueba), `about.status`, experiencia con data-model.md › Trabajo.`company`, Trabajo.`role` y Trabajo.`period`, formación en una línea, stack principal y CV.
  - `src/components/sections/Contact.astro`: ajustes del diseño.
  - Borrar `src/components/sections/Experience.astro` y sus claves `experience.*`. En `src/data/experience.ts`, quitar data-model.md › Trabajo.`summary`.
  - `src/data/techStack.ts`: pasar a `mainStack` (data-model.md › Stack principal) y borrar las claves `stack.*` que queden.
  - `src/data/navigation.ts`: agregar "Sobre mí" (`nav.about`, `/#about`) según data-model.md › Enlace de navegación.
  - Verificar los pasos 3 (sin restos) y 4.5 a 4.7 de `quickstart.md`.

---

## Fase 4: Publicación

- [ ] T007 Preparar el PR final de `005-home-refocus` a `main` (pasos de "Publicar una versión" en `AGENTS.md`):
  1. Recorrer los pasos 1 a 6 de `quickstart.md` y obtener la aprobación de Cristopher de las 8 combinaciones.
  2. Lighthouse móvil sobre `/` y `/en/` (paso 7, SC-004).
  3. Publicar la versión:
     - `version` a `3.3.0` en `package.json`;
     - `[3.3.0] - <fecha del merge>` en `CHANGELOG.md`;
     - 005 como "Publicada" en `specs/README.md`.
  4. `/code-review` del diff completo contra `main`.
  5. Tras el merge: paso 8 de `quickstart.md` y el tag `v3.3.0` sobre el commit de merge.

---

## Dependencias y orden

- **T001** no depende de nada y puede ir antes o en paralelo con T002.
- **T003** necesita **T002** (diseño y textos del hero).
- **T004** puede empezar cuando Cristopher haya elegido el hero (T002), para que las piezas sigan su estilo.
- **T005** necesita **T003** y **T004**. **T006** necesita **T001** y **T004**.
- **T007** necesita todas las anteriores fusionadas en `005-home-refocus`.

## Paralelismo

```text
En paralelo: T001 (limpieza) y T002 (Stitch del hero)
Mientras Cristopher revisa T003: T004 (Stitch de las otras piezas)
Después: T005 y T006 tocan archivos distintos (salvo i18n y las páginas), así que van uno tras otro
```

## Estrategia

- **MVP**: T001 a T003 y T005. La portada ya cuenta el propósito nuevo y lleva a las notas.
- **Completa**: T006 cierra la limpieza (SC-003) y la parte profesional; T007 publica.
