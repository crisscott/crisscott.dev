# Spec: Portada centrada en notas y proyectos

**Rama de la versión**: `005-home-refocus`

**Versión a publicar**: v3.3.0 (MINOR: se reorganiza la portada)

**Creada**: 2026-12-10

**Estado**: Aprobada

**Origen**: el giro del sitio: de "developer que usa IA" a un lugar con notas técnicas y proyectos públicos que la gente puede usar.

## Contexto

La portada actual tiene 7 secciones pensadas para reclutadores y clientes: hero, qué hago, cómo trabajo con IA, casos destacados, stack, experiencia y contacto. Con el giro, quien entra busca leer o usar algo. Esta versión reorganiza la portada para que lo primero sean las notas y el proyecto, y deja la parte profesional corta y al final. Llega después de v3.1 y v3.2 porque se arma con piezas que esas versiones ya construyeron.

## Aclaraciones

### Sesión 2026-12-15

- P: ¿Qué muestra la portada en inglés en "últimas notas" si las notas solo existen en español? → R: la sección se oculta hasta que haya notas en inglés; esa portada queda con 4 secciones y los criterios de 5 secciones y de nota por encima del pliegue aplican cuando el idioma tiene notas.
- P: ¿Qué botones y etiquetas lleva el hero nuevo? → R: botón principal "Leer las notas" y secundario "Ver proyectos"; la etiqueta "Disponible para proyectos" y los botones de email y CV pasan a "Sobre mí" y contacto.

## Escenarios de usuario y pruebas

### Historia 1: Entender el sitio y empezar a leer (Prioridad: P1)

Una persona que llega a la portada entiende en menos de 10 segundos qué encontrará (notas técnicas y proyectos abiertos de Cristopher) y abre una nota o el proyecto.

**Por qué esta prioridad**: la portada es la puerta de entrada para quien no llega por una nota.

**Prueba independiente**: en la portada en español, sin desplazarse en escritorio (1280 × 800), se ven el mensaje principal y la nota más reciente.

**Escenarios de aceptación**:

1. **Dado** la portada, **cuando** la abro, **entonces** veo, en este orden: hero breve, últimas notas, proyecto destacado, sobre mí y contacto.
2. **Dado** la sección de últimas notas, **cuando** la reviso, **entonces** muestra las 3 notas más recientes del idioma con fecha, tiempo de lectura y etiquetas, y un enlace a todas las notas.
3. **Dado** la sección de proyecto, **cuando** la reviso, **entonces** muestra los proyectos públicos con enlace directo al repo y a su página.

### Historia 2: Conocer a Cristopher sin que sea el centro (Prioridad: P2)

Quien quiere contratar o colaborar encuentra un resumen breve, la experiencia, el CV y el contacto.

**Por qué esta prioridad**: la parte profesional sigue siendo útil, pero ya no es el foco.

**Prueba independiente**: desde la portada se llega al CV, a LinkedIn y al email en un clic.

**Escenarios de aceptación**:

1. **Dado** la sección "Sobre mí", **cuando** la leo, **entonces** veo un párrafo, la experiencia resumida (empresa, puesto y periodo) y el stack principal.
2. **Dado** la sección de contacto, **cuando** la uso, **entonces** tengo email, LinkedIn, GitHub y CV, sin teléfono.

### Casos límite

- Con menos de 3 notas publicadas en un idioma, la sección muestra las que haya; con 0 notas, se oculta y su lugar no queda vacío.
- En inglés, si no hay notas en inglés, la sección se oculta, aunque existan en español. No se muestran notas de otro idioma ni se traducen en esta versión. Hoy es el caso: las 3 notas están solo en español.

## Requisitos

### Requisitos funcionales

- **FR-001**: La portada MUST tener 5 secciones en este orden: hero, últimas notas, proyectos, sobre mí, contacto. Si el idioma no tiene notas, "últimas notas" no se renderiza y quedan 4, en el mismo orden.
- **FR-002**: El hero MUST comunicar en una frase el nuevo propósito del sitio (notas técnicas y proyectos abiertos). El texto final, en ES y EN, lo aprueba Cristopher.
- **FR-002a**: El hero MUST tener 2 acciones: la principal, "Leer las notas" (`/notas/`), y la secundaria, "Ver proyectos" (`/proyectos/`). En un idioma sin notas, la principal es "Ver proyectos" y no hay secundaria. El hero no lleva la etiqueta de disponibilidad ni los botones de email y CV: esa etiqueta, el email y el CV van en "Sobre mí" o contacto.
- **FR-003**: Las secciones "Qué hago", "Cómo trabajo con IA" y "Stack" como bloques independientes MUST eliminarse o integrarse en "Sobre mí", y sus componentes, textos y datos sin uso MUST borrarse.
- **FR-004**: Cada sección MUST diseñarse en Stitch por separado (hero, últimas notas, proyectos, sobre mí con contacto), en escritorio y luego en móvil.
- **FR-005**: Los títulos y descripciones SEO y la imagen OG de la portada MUST reflejar el nuevo propósito en ambos idiomas.
- **FR-006**: El CV MUST seguir disponible desde "Sobre mí" o contacto, junto con la etiqueta "Disponible para proyectos" y el email.

## Criterios de éxito

- **SC-001**: La portada tiene exactamente 5 secciones con `id` estable, en el orden de FR-001, cuando el idioma tiene notas, y 4 cuando no tiene (hoy: 5 en `/` y 4 en `/en/`).
- **SC-002**: En 1280 × 800, el titular del hero y la primera tarjeta de nota quedan por encima del pliegue en la portada de cada idioma que tenga notas (hoy, `/`).
- **SC-003**: 0 componentes, claves de i18n o archivos de `src/data/` sin uso tras la limpieza (comprobado con búsqueda de referencias).
- **SC-004**: El presupuesto de Lighthouse de la constitución se cumple en `/` y `/en/`.

## Supuestos

- La experiencia laboral se mantiene con los datos actuales de `src/data/experience.ts`.
- El mensaje "IA como herramienta principal" puede seguir en "Sobre mí", pero deja de ser el mensaje central.

## Fuera de alcance

- Formulario de contacto con backend.
- Cambiar el CV (es trabajo de Cristopher fuera del repo).
