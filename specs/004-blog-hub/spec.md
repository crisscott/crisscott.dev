# Spec: El blog como sección principal

**Rama de la versión**: `004-blog-hub`

**Versión a publicar**: v3.2.0 (MINOR: el blog gana funcionalidades y peso en la navegación)

**Creada**: 2026-12-10

**Estado**: Aclarada (2026-12-15)

**Origen**: "Darle un peso importante al blog del sitio para tener visibilidad no solo sobre mí, sino con notas tech."

## Contexto

El blog ya existe (`/notas/`, `/en/notes/`, RSS por idioma), pero no tiene ninguna nota publicada: la única está en borrador, así que el menú lo oculta. Esta versión convierte el blog en un lugar al que se llega por un tema técnico (búsqueda, RSS o un enlace compartido) y en el que dan ganas de leer otra nota. El contenido lo escribe Cristopher; la versión pone la estructura y el diseño.

## Clarifications

### Session 2026-12-15

Respuestas tomadas por el agente con la opción recomendada, según el flujo autónomo que pidió Cristopher; él puede corregir cualquiera en el PR.

- Q: Si no hay ninguna nota publicada en inglés, ¿a dónde lleva el selector de idioma de una nota que solo existe en español? → A: Al índice de notas en inglés si existe; si no hay notas en inglés (el índice no se genera), a la portada en inglés. Nunca a un 404.
- Q: ¿El índice de notas y las páginas de etiqueta se paginan? → A: No en v3.2.0: muestran la lista completa. Se revisa cuando un idioma pase de 20 notas.
- Q: ¿Hay una página que liste todas las etiquetas (`/notas/etiquetas/`)? → A: No. La lista de etiquetas con su número de notas vive en el índice de notas; solo se generan las páginas de cada etiqueta.
- Q: ¿Quién escribe las 3 notas de SC-001? → A: El agente propone temas y redacta borradores con `draft: true` a partir de trabajo público (repos de Cristopher). Cristopher aprueba o reescribe cada una antes de quitar el borrador; la versión no se publica sin su aprobación.
- Q: ¿Qué imagen Open Graph usan las notas? → A: Una imagen genérica del blog por idioma (`og-notes-es.png`, `og-notes-en.png`), hecha con la identidad de v3.0.0 y exportada como las de la portada.

## Escenarios de usuario y pruebas

### Historia 1: Leer una nota técnica cómodamente (Prioridad: P1)

Alguien llega desde un buscador a una nota, la lee sin distracciones, con código legible, y al terminar encuentra otra nota relacionada.

**Por qué esta prioridad**: la nota es la página por la que más gente entrará al sitio.

**Prueba independiente**: abrir una nota publicada en móvil y escritorio; se ven el título, la fecha, el tiempo de lectura, las etiquetas, los bloques de código con buen contraste y, al final, notas relacionadas.

**Escenarios de aceptación**:

1. **Dado** una nota, **cuando** la abro, **entonces** veo título, descripción, fecha de publicación (y de actualización si existe), tiempo estimado de lectura y etiquetas enlazadas.
2. **Dado** una nota con bloques de código, **cuando** la leo en ambos temas, **entonces** el código tiene resaltado de sintaxis con contraste AA y no desborda el ancho en 375 px (se desplaza dentro de su bloque).
3. **Dado** el final de una nota, **cuando** termino de leer, **entonces** veo hasta 3 notas relacionadas (por etiquetas compartidas, luego las más recientes) y la nota anterior y la siguiente.

### Historia 2: Explorar por tema (Prioridad: P1)

Alguien interesado en un tema (por ejemplo "MCP" o "Astro") ve todas las notas de esa etiqueta.

**Por qué esta prioridad**: agrupar por tema hace que el blog sea sobre tecnología y no solo sobre el autor.

**Prueba independiente**: cada etiqueta usada en una nota publicada tiene su página con la lista de sus notas.

**Escenarios de aceptación**:

1. **Dado** el índice de notas, **cuando** lo abro, **entonces** veo todas las notas del idioma (sin paginación), de la más reciente a la más vieja, y la lista de etiquetas con su número de notas.
2. **Dado** una etiqueta, **cuando** la abro (`/notas/etiquetas/<etiqueta>/`, `/en/notes/tags/<tag>/`), **entonces** veo solo las notas de esa etiqueta en ese idioma.

### Historia 3: El blog se encuentra (Prioridad: P2)

El blog está a la vista en la navegación, se suscribe por RSS y se ve bien al compartir una nota.

**Por qué esta prioridad**: sin descubrimiento, el contenido no gana visitas.

**Prueba independiente**: "Notas" es el primer enlace del menú; el validador de RSS y el depurador de Open Graph aceptan una nota.

**Escenarios de aceptación**:

1. **Dado** cualquier página, **cuando** miro la navegación, **entonces** "Notas" / "Notes" es el primer enlace.
2. **Dado** una nota compartida en redes, **cuando** se genera la vista previa, **entonces** muestra título, descripción e imagen con la identidad del sitio.
3. **Dado** un buscador, **cuando** lee una nota, **entonces** encuentra datos estructurados de tipo artículo (autor, fechas, título).

### Casos límite

- Una nota solo en español no aparece en el índice ni en las etiquetas en inglés, y su selector de idioma lleva al índice de notas en inglés, o a la portada en inglés si no hay notas en ese idioma; nunca a un 404.
- Una etiqueta con una sola nota también tiene su página.
- Las etiquetas se normalizan a minúsculas y sin acentos en la URL ("Flujo de trabajo" → `flujo-de-trabajo`) y conservan su texto original al mostrarse.
- Una nota sin etiquetas no rompe el build ni las notas relacionadas.

## Requisitos

### Requisitos funcionales

- **FR-001**: El índice de notas, la página de nota y la página de etiqueta MUST diseñarse en Stitch como tres piezas separadas, con la identidad de v3.0.0.
- **FR-002**: Cada nota MUST mostrar el tiempo de lectura calculado al construir el sitio (palabras / 200, redondeado hacia arriba), sin JavaScript en el cliente.
- **FR-003**: MUST existir una página por etiqueta y por idioma, generada a partir de las notas publicadas.
- **FR-004**: Cada nota MUST mostrar hasta 3 notas relacionadas, además de la anterior y la siguiente por fecha.
- **FR-005**: Cada nota MUST incluir datos estructurados `BlogPosting` (JSON-LD) y una imagen Open Graph genérica del blog por idioma (`og-notes-es.png`, `og-notes-en.png`) con la identidad de v3.0.0.
- **FR-006**: "Notas" / "Notes" MUST ser el primer enlace de la navegación y mostrarse siempre que haya al menos una nota publicada en ese idioma.
- **FR-007**: Los bloques de código MUST tener un tema de resaltado acorde a la identidad nueva, con contraste AA en claro y oscuro.
- **FR-008**: El esquema de notas MUST conservar los campos actuales y no exigir campos nuevos a las notas existentes.

### Entidades clave

- **Nota**: título, descripción, fechas, etiquetas, idioma, clave de traducción, borrador.
- **Etiqueta**: nombre visible, slug y notas por idioma.

## Criterios de éxito

- **SC-001**: Al publicar la versión hay **al menos 3 notas técnicas publicadas** en español, escritas o aprobadas por Cristopher, y al menos una no trata sobre él ni sobre este sitio.
- **SC-002**: El 100 % de las etiquetas usadas en notas publicadas tienen su página, comprobado contra `dist/`.
- **SC-003**: El RSS de cada idioma pasa el validador de W3C sin errores.
- **SC-004**: El presupuesto de Lighthouse de la constitución se cumple en el índice de notas y en una nota con código.
- **SC-005**: La página de nota no envía JavaScript al cliente, salvo el que ya comparte todo el sitio (tema e idioma).

## Supuestos

- Las notas nuevas las aprueba Cristopher: el agente puede proponer temas y redactar borradores con `draft: true`, y él los aprueba o reescribe. Si al terminar el código no hay 3 notas aprobadas, la versión se publica cuando las haya; el código puede esperar en su rama.
- El español es el idioma principal del blog; traducir cada nota al inglés es opcional.
- No hay comentarios en las notas.

## Fuera de alcance

- Búsqueda dentro del blog (candidata a una spec futura, por ejemplo con Pagefind).
- Newsletter o suscripción por email.
- Anuncios en las notas (v3.4).
- Imagen Open Graph generada por nota.
