# Research: Portada centrada en notas y proyectos (v3.3.0)

Decisiones de la fase 0. No quedan dudas abiertas: las dos que tenía la spec se resolvieron en sus aclaraciones (PR #66).

## §1. Ids y orden de las secciones

- **Decisión**: cinco `<section>` con `id` en inglés, iguales en ES y EN: `hero`, `latest-notes`, `projects`, `about` y `contact`. `projects` y `contact` conservan el id actual, así que los enlaces viejos a `/#contact` siguen funcionando.
- **Por qué**: SC-001 pide ids estables, y la navegación ya usa ids en inglés que no se traducen (`navigation.ts`).
- **Alternativas**: ids traducidos (`#notas`, `#sobre-mi`): obligarían a `localizePath` a traducir anclas, y hoy no lo hace.

## §2. Últimas notas

- **Decisión**: `LatestNotes.astro` toma `getNotes(lang).slice(0, 3)` y pinta cada nota con `NoteRow` (variante `row`, `headingLevel={3}`), más un enlace "Todas las notas" a `/notas/` o `/en/notes/`. Con 0 notas no renderiza nada, como `FeaturedProjects` con 0 proyectos. Si Stitch propone otra presentación, se agrega como variante de `NoteRow` y no como un componente aparte.
- **Por qué**: `NoteRow` ya muestra fecha, tiempo de lectura y etiquetas (escenario 2 de la historia 1) y es el diseño aprobado del blog. Reutilizarlo evita un segundo componente de nota.
- **Alternativas**: tarjetas nuevas solo para la portada, que duplican datos y estilos; una función pura `latestNotes()`, que sería solo un `slice` y no justifica pruebas propias.
- **Borradores**: `getNotes` ya los incluye solo en `pnpm dev`, así que en el build la sección solo ve notas publicadas.

## §3. Acciones del hero

- **Decisión**: el hero recibe `hasNotes` (de `getNotes(lang).length > 0`, el mismo criterio que la navegación). Con notas: "Leer las notas" (principal, `/notas/`) y "Ver proyectos" (secundaria, `/proyectos/`). Sin notas: solo "Ver proyectos", como principal. Se quitan la píldora "Disponible para proyectos", el botón de email y el de CV.
- **Por qué**: FR-002a. Hoy `/en/` no tiene notas, así que su hero muestra una sola acción.
- **Caso que no se da hoy**: un idioma sin notas y sin proyectos. El hero quedaría sin acciones; se acepta, porque ambos idiomas tienen proyectos.

## §4. Altura del hero (SC-002)

- **Decisión**: el hero deja de ocupar `100svh`. Su altura la marca el contenido, con un relleno vertical que deja visible la primera fila de "últimas notas" en 1280 × 800 (navbar de 64 px incluida). La medida exacta sale del diseño elegido en Stitch, y se comprueba en el navegador con `getBoundingClientRect()` del titular y de la primera nota.
- **Campo de partículas**: `ParticleField` se mantiene (aclaración de la spec). Ya está posicionado en absoluto, así que se adapta a la nueva altura sin mover el layout. Si en un hero más bajo hay que reducir partículas o el velo, se ajusta en el mismo PR y se registra en `identity.md`.
- **Alternativas**: un hero a pantalla completa con un indicador de "desplázate": no cumple SC-002.

## §5. "Sobre mí" y contacto

- **Decisión**: `About.astro` (id `about`) reúne:
  - un párrafo corto, donde puede seguir la idea de "la IA como herramienta principal" (supuesto de la spec);
  - la píldora "Disponible para proyectos" (FR-006);
  - la experiencia resumida: empresa, puesto y periodo de cada trabajo, y la formación en una línea;
  - el stack principal: las tecnologías marcadas `main` hoy (Java, NestJS, Next.js, PostgreSQL) más las de IA, como etiquetas de texto;
  - el botón de CV.

  `Contact.astro` (id `contact`) conserva email, LinkedIn, GitHub y CV. Las dos secciones se diseñan en una sola generación de Stitch (FR-004) pero se quedan como dos `<section>` (FR-001).
- **Datos**:
  - `experience.ts` pierde `summary` (deja de mostrarse) y conserva `company`, `role`, `period`, `start`, `end` y `education`;
  - `techStack.ts` pasa a ser una lista plana `mainStack: string[]`;
  - `aiStack.ts` se borra. Si Stitch deja fuera las herramientas de IA, sus nombres van al párrafo y no a un archivo de datos.
- **Por qué**: la historia 2 pide un resumen, no la línea de tiempo completa; el CV tiene el detalle. SC-003 no permite dejar datos sin uso.
- **Alternativas**:
  - conservar `Experience.astro` tal cual dentro de "Sobre mí": hace la sección más larga que todo lo demás;
  - un "Sobre mí" en una página aparte: añade una ruta que la spec no pide.

## §6. Navegación

- **Decisión**: se quita "Cómo trabajo" (`/#how-i-work`, que deja de existir) y se agrega "Sobre mí" (`/#about`). El orden queda: Notas, Proyectos, Sobre mí, Contacto.
- **Por qué**: un enlace a un ancla borrada rompe el Principio III ("todo enlace lleva a algo real"). "Sobre mí" es la sección nueva que no tiene otra entrada.
- **Alternativas**: dejar solo tres enlaces: "Sobre mí" quedaría sin acceso directo desde las páginas internas.

## §7. Limpieza (FR-003, SC-003)

- **Decisión**: se borran `WhatIDo.astro`, `HowIWork.astro`, `Stack.astro`, `Experience.astro` y `aiStack.ts`, y las claves `whatIDo.*`, `howIWork.*`, `stack.*`, `experience.*`, `nav.howIWork`, `hero.status` (pasa a `about.status`), `hero.ctaContact`, `hero.domains` (si el diseño la quita) y cualquier otra que quede sin uso. También las que ya estaban sin uso antes de esta versión (búsqueda del 2026-12-15): `site.role`, `site.tagline`, `lang.name`, `nav.home` y `note.otherVersion`.
- **Cómo se comprueba**: un script de `quickstart.md` recorre las claves de `es.ts` y busca cada una en `src/`, fuera de `src/i18n/`; también busca referencias a cada archivo de `src/components/` y `src/data/`. Las claves que se arman con plantillas (`` `howIWork.${step}` ``) desaparecen con su componente.
- **Alternativas**: una herramienta de código muerto (knip u otra): es una dependencia nueva para una comprobación de una vez.

## §8. SEO y Open Graph (FR-005)

- **Decisión**:
  - `home.title` y `home.description` nuevos en ES y EN, con el propósito nuevo (notas técnicas y proyectos abiertos);
  - `og-es.svg` y `og-en.svg` se rehacen con el titular nuevo, sin la píldora de disponibilidad, sobre la misma base (retícula, partículas y velo), y se exportan con el comando de `identity.md`;
  - `og.alt` cambia si cambia el texto de la imagen.

  Cristopher aprueba los textos junto con los del hero.
- **Por qué**: la imagen actual dice "Disponible para proyectos" y el titular de "IA como herramienta principal", que deja de ser el mensaje central.
- **Alternativas**: reutilizar `og-notes-*`: confundiría la portada con el índice de notas.

## §9. Orden de diseño en Stitch

- **Decisión**: el hero va primero, porque fija el mensaje, la altura y las acciones. Luego últimas notas, proyectos y "sobre mí con contacto". Cada pieza tiene una generación en escritorio con un máximo de 3 variantes; tras la elección, su versión móvil. Proyecto `projects/17685696584201812217` con el design system `assets/17601974502948692005`. Las pantallas elegidas y descartadas se registran en `identity.md`, en una sección "Portada" como la de "Blog".
- **Por qué**: FR-004 y el Principio V. Como la portada ya existe, cada pieza puede implementarse en cuanto su diseño está aprobado, sin esperar a las demás.
