# Constitución de crisscott.dev

Principios que rigen todo cambio en este repo. Ninguna spec, plan o tarea puede contradecirlos; si hace falta, se enmienda primero la constitución (ver "Gobierno").

## Principios

### I. Primero la spec (Spec Kit)

Todo cambio visible del sitio sigue el flujo **constitución → spec → plan → tareas → implementación** de GitHub Spec Kit (`/speckit-specify`, `/speckit-plan`, `/speckit-tasks`, `/speckit-analyze`, `/speckit-implement`).

- Cada versión del sitio tiene **una** spec en `specs/NNN-<tema>/spec.md`, con su `plan.md` y `tasks.md` al lado.
- No se escribe código de una versión sin que su spec esté aprobada y su plan exista.
- Las correcciones pequeñas (una errata, un enlace roto, una dependencia) no necesitan spec: van como PATCH directo con su PR.
- El orden y el alcance de las versiones viven en `specs/README.md`.

### II. Fases pequeñas, medibles y verificables

- Una versión resuelve **un** objetivo. Si una spec necesita más de unas 8 tareas o mezcla objetivos, se divide en dos versiones.
- Cada tarea cabe en un PR, se puede revisar por separado y deja el sitio construible (`pnpm check && pnpm build`).
- Cada spec define criterios de éxito **medibles** (número, umbral o comprobación de sí o no). "Se ve mejor" no es un criterio.
- Cuando una tarea cambia la UI, se revisa en el navegador a 375 px y a escritorio, en tema claro y oscuro, antes de abrir el PR.

### III. Solo trabajo público y verificable

- El sitio muestra únicamente proyectos con **repositorio público** que cualquiera puede abrir, clonar y usar. Un proyecto privado no se muestra como proyecto.
- Todo enlace del sitio lleva a algo real y público. Nada de `#`, demos privadas ni "próximamente".
- No se publican métricas inventadas ni sin confirmar. Lo que se afirma se puede comprobar en el repo, la demo o la nota.
- La experiencia laboral se cuenta sin código, nombres internos, clientes ni capturas de sistemas de empleadores.

### IV. El blog es contenido de primera clase

- Las notas técnicas son, junto con los proyectos, la razón principal para visitar el sitio. Las decisiones de navegación y portada las priorizan.
- Una nota se publica solo cuando Cristopher la aprueba. La IA puede ayudar a redactar, pero el borrador queda en `draft: true` hasta esa aprobación.
- Cada nota publicada tiene título, descripción, fecha, etiquetas y aparece en el RSS de su idioma.

### V. Diseño puntual con Stitch y tokens en el repo

- Las pantallas se diseñan en **Google Stitch** con cambios **acotados**: una pantalla o un componente por generación, nunca el sitio entero en un solo prompt.
- La fuente de verdad del diseño es el repo: la dirección visual en `docs/design/` y los tokens en `src/styles/global.css`. El HTML que exporta Stitch no entra al repo; solo se toman valores (colores, tamaños, espaciados, composición).
- La paleta parte del **verde pasto** y un **café medio** (no casi negro). Todo color nuevo se mide con contraste AA en tema claro y oscuro antes de usarse.
- Se mantienen tema claro y oscuro, y las animaciones solo CSS, pocas y desactivadas con `prefers-reduced-motion`.

### VI. Rápido, accesible y respetuoso con la privacidad

- El sitio es **estático** (Astro, S3 y CloudFront). No hay backend propio.
- Presupuesto en Lighthouse móvil para cada página tipo (portada, proyecto, índice de notas, nota): Performance ≥ 95, Accessibility = 100, Best Practices ≥ 95, SEO = 100; LCP < 2,5 s y CLS < 0,1.
- Sin analítica ni anuncios que usen cookies de terceros o rastreen a la persona. Todo script de terceros se justifica en una spec, carga sin bloquear el render y reserva su espacio para no mover el layout.
- Los anuncios son no invasivos: nada de pop-ups, intersticiales, autoplay, anuncios fijos que tapen el contenido ni anuncios dentro de la portada.

### VII. Versionado semántico visible

- El sitio usa **SemVer** y su versión actual se ve en el footer de todas las páginas.
  - **MAJOR**: cambia la identidad visual o el propósito del sitio.
  - **MINOR**: nueva sección o funcionalidad visible.
  - **PATCH**: correcciones, contenido o dependencias sin cambio funcional.
- La versión vive en `package.json` (`version`). Cada publicación a `main` que cambia la versión agrega su entrada en `CHANGELOG.md` y un tag `vX.Y.Z` sobre el commit de merge.
- La spec de cada versión declara el número que va a publicar.

### VIII. Bilingüe por diseño

- Español en `/` (idioma por omisión) e inglés en `/en/`. Los textos de interfaz cambian en ES y EN dentro del mismo PR.
- Las notas pueden existir en un solo idioma; la interfaz que las rodea, no.

## Restricciones técnicas

El stack, los comandos y las reglas de dependencias están en `AGENTS.md` y siguen vigentes: Node 26, pnpm 12, Astro estático, islas de React solo para lo interactivo, Tailwind 4 con tokens propios, `minimumReleaseAge` de 7 días, `allowBuilds` cerrado y `trustPolicy: no-downgrade`. Una dependencia nueva se justifica en el plan de su versión.

## Flujo de desarrollo

- **Ramas:**
  - `main` es producción: cada push se publica.
  - Cada versión tiene su rama de integración con el nombre de su carpeta de spec (`NNN-<tema>`), que sale de `main`.
  - Las tareas salen de la rama de la versión como `feat/`, `fix/`, `chore/` o `docs/<tema>` y vuelven a ella por PR.
  - Al cerrar la versión, un solo PR de `NNN-<tema>` a `main`; tras el merge se crea el tag `vX.Y.Z`.
- **Nunca** commit ni push directo a `main`. Todo entra por PR con el CI en verde (`audit`, `check`, `build`).
- Antes de abrir o fusionar un PR se revisa el diff con el agente (`/code-review` o `/review`).
- Commits en Conventional Commits. Sin atribución de IA en commits ni PRs.

## Gobierno

- Esta constitución tiene prioridad sobre specs, planes y tareas. `AGENTS.md` es la guía operativa del día a día y no puede contradecirla.
- Toda enmienda se hace por PR, explica el motivo y sube la versión de la constitución: MAJOR si quita o cambia un principio, MINOR si agrega uno, PATCH si solo aclara redacción.
- `/speckit-analyze` se corre antes de implementar cada versión para comprobar que spec, plan y tareas cumplen esta constitución.

**Versión**: 1.0.1 | **Ratificada**: 2026-12-10 | **Última enmienda**: 2026-12-10
