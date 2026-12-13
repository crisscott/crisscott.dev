# Spec: Identidad visual nueva (verde pasto y café)

**Rama de la versión**: `002-visual-identity`

**Versión a publicar**: v3.0.0 (MAJOR: cambia la identidad visual)

**Creada**: 2026-12-10

**Estado**: Aprobada

**Origen**: "Reestilizar el sitio casi en su totalidad con Stitch, enfocado en cambios puntuales. Mis colores preferidos son el verde pasto y un café no tan oscuro."

## Contexto

La identidad actual, "Nocturne Editorial" (violeta-índigo con gradiente magenta → coral), responde al posicionamiento anterior. El giro pide una identidad nueva que sirva a un sitio de **notas técnicas y proyectos públicos**. Esta versión cambia **cómo se ve** el sitio (tokens, tipografía y componentes base), no **qué contiene** ni cómo está organizado: eso llega en v3.1 a v3.3.

### Cómo se usa Stitch

Se usa **el MCP de Stitch desde el agente, con el lienzo web de Stitch para revisar y elegir**:

1. **La dirección se escribe primero en el repo** (`docs/design/identity.md`): paleta, tipografía, principios y qué evitar. Ese archivo se sube a Stitch como design system (`create_design_system_from_design_md`), así cada generación parte de las mismas reglas y no las inventa.
2. **Una pantalla o un componente por generación.** Cada prompt describe una sola pieza (por ejemplo "hero de la portada, escritorio, tema oscuro") con su contenido real. Nunca "diseña el sitio completo".
3. **Variantes cortas.** Para explorar se piden como máximo 3 variantes de la misma pieza (`generate_variants`). Cristopher las compara en el lienzo de Stitch y elige una.
4. **Ajustes puntuales.** Lo que falte se corrige sobre la pantalla elegida (`edit_screens`) con cambios concretos ("borde de tarjeta 1 px", "titular más corto"), no regenerando todo.
5. **Al repo pasan valores, no HTML.** De la pantalla aprobada se toman colores, tamaños, radios y composición, y se registran en `docs/design/identity.md`.

Se descarta escribir un prompt grande en el lienzo de Stitch: produce diseños extensos que no se pueden revisar pieza por pieza y cuya calidad baja en los detalles.

## Clarifications

### Session 2026-12-10

- Q: ¿Cómo se revisa el diseño de nota si no hay ninguna publicada? → A: los borradores se muestran solo en `pnpm dev`; el build de producción los sigue excluyendo.
- Q: ¿Se conserva la tipografía actual (Space Grotesk + Instrument Serif)? → A: se explora en Stitch junto con el hero; se conserva solo si gana frente a la alternativa.

### Session 2026-12-11

- Q: ¿Qué pasa si ninguna variante de la primera ronda del hero convence? → A: se descartaron las 3 (el café pesaba demasiado y el hero se parecía al de v2). La base pasa a ser neutra, el verde y el café quedan como complementarios (FR-002) y el hero se rehace con un campo de partículas solo CSS, a partir del research de sitios tech/dev de `identity.md`.

## Escenarios de usuario y pruebas

### Historia 1: Elegir la dirección visual (Prioridad: P1)

Cristopher compara como máximo 3 variantes del hero de la portada en la paleta verde pasto y café, y elige una.

**Por qué esta prioridad**: todo lo demás se construye sobre esta decisión.

**Prueba independiente**: existe un proyecto de Stitch con el design system cargado, las variantes del hero y la elegida marcada; `docs/design/identity.md` registra la decisión y las descartadas.

**Escenarios de aceptación**:

1. **Dado** `docs/design/identity.md` con la paleta inicial, **cuando** se carga a Stitch y se genera el hero, **entonces** las variantes usan solo colores de esa paleta.
2. **Dado** el hero elegido, **cuando** se generan su versión móvil y su versión en tema claro, **entonces** las tres pantallas son coherentes entre sí y Cristopher las aprueba.

### Historia 2: Componentes base con la identidad nueva (Prioridad: P1)

Los componentes que comparte todo el sitio (navbar, footer, botón, tarjeta, etiqueta, enlaces y tipografía de artículo) se ven con la identidad nueva.

**Por qué esta prioridad**: al cambiar los tokens y estos componentes, todas las páginas actuales adoptan la identidad sin rehacer cada una.

**Prueba independiente**: una hoja de componentes generada en Stitch y aprobada; la portada y un caso (en el build) y una nota en borrador (en `pnpm dev`) usan la identidad nueva en ambos temas.

**Escenarios de aceptación**:

1. **Dado** el build, **cuando** abro cualquier página, **entonces** no queda ningún color de la paleta Nocturne (magenta, coral, lima ni violeta).
2. **Dado** el selector de tema, **cuando** cambio entre claro y oscuro, **entonces** no hay parpadeo y ambos temas usan la paleta nueva.

### Casos límite

- Texto sobre verde pasto: si el verde no alcanza contraste AA con texto blanco o café, se usa una variante más oscura del verde para fondos con texto, y se documenta.
- Imágenes con fondo propio (captura de la demo CFDI, imágenes OG) deben seguir viéndose bien sobre el fondo nuevo.
- El elemento visual del hero actual (la constelación) se rehace, se reemplaza o se elimina según lo que decida la dirección elegida; no puede quedar con los colores viejos.

## Requisitos

### Requisitos funcionales

- **FR-001**: `docs/design/identity.md` MUST definir la paleta (claro y oscuro), la tipografía, los radios, los principios y los "no hacer", y reemplaza a `docs/design/direction.md`, que se mueve a `docs/archive/v2/`.
- **FR-002**: La paleta MUST basarse en un verde pasto como acento y un café medio (no casi negro) como complementario de detalle. Fondos y texto son neutros (grafito en oscuro, blanco hueso en claro); ni el verde ni el café se usan como color de fondo de superficies grandes. Sin tercer color de acento.
- **FR-003**: Cada pareja texto/fondo de la paleta MUST cumplir contraste AA (4,5:1 para texto normal, 3:1 para texto grande e íconos) en ambos temas, con la tabla de mediciones en `identity.md`.
- **FR-004**: Cada pieza diseñada en Stitch MUST generarse por separado (hero escritorio, hero móvil, hero claro, hoja de componentes) y con como máximo 3 variantes por ronda.
- **FR-005**: Los tokens de `src/styles/global.css` MUST reemplazarse por los nuevos, conservando los nombres semánticos (`bg`, `surface`, `text`, `muted`, `accent`…) para que los componentes no cambien de clases sin necesidad.
- **FR-006**: Navbar, footer, `Button`, `Card`, `Tag`, la tipografía de artículos (casos y notas) y el hero MUST adoptar la identidad nueva.
- **FR-007**: El design system de Stitch MUST proponer la tipografía y la ronda del hero MUST incluir al menos una variante con la pareja actual (Space Grotesk + Instrument Serif) y al menos una con la pareja propuesta. La elegida se registra en `identity.md`; si cambia, las fuentes nuevas MUST servirse desde el sitio con Fontsource, como máximo dos familias, y quitar las que dejen de usarse.
- **FR-008**: Las imágenes OG (`og-es.png`, `og-en.png`), el favicon (`favicon.svg`) y el ícono de iOS (`apple-touch-icon.png`) MUST rehacerse con la identidad nueva, a partir de fuentes SVG editables versionadas en `design/brand/`.
- **FR-009**: `AGENTS.md` MUST apuntar a `docs/design/identity.md` como referencia de diseño.
- **FR-010**: En `pnpm dev` las notas con `draft: true` MUST generarse y listarse, para revisar el diseño de nota; en `pnpm build` MUST seguir excluidas de páginas, índices, RSS y sitemap.

## Criterios de éxito

- **SC-001**: 0 coincidencias de los hex de Nocturne (`#120B24`, `#FF2E93`, `#FF6B4A`, `#D9FF00` y el resto de su paleta) en `src/` y `public/` tras el cambio.
- **SC-002**: 0 colores sueltos (hex, `rgb()` o colores de la paleta por defecto de Tailwind) en componentes fuera de `global.css`. Los SVG de marca (`design/brand/` y `public/favicon.svg`) llevan hex de la paleta nueva y quedan fuera de esta cuenta.
- **SC-003**: Tabla de contraste en `identity.md` con el 100 % de las parejas en AA o mejor.
- **SC-004**: El presupuesto de Lighthouse de la constitución se cumple en `/`, `/en/` y un caso, sobre el build de producción. La nota no se mide mientras no haya una publicada.
- **SC-005**: Cristopher aprueba la portada, un caso y una nota (en borrador, vista en `pnpm dev`) en escritorio y móvil, en claro y oscuro (12 combinaciones).

## Supuestos

- Paleta inicial de partida, que la exploración en Stitch puede ajustar: verde pasto alrededor de `#4C9A2A` y café medio alrededor de `#8B5E3C`. Los valores finales los decide la variante aprobada.
- Tema oscuro por defecto, igual que hoy, salvo que la dirección elegida justifique lo contrario.
- La estructura y el contenido de las páginas no cambian en esta versión; v3.1 a v3.3 rediseñan cada página con la identidad ya lista.

## Fuera de alcance

- Reorganizar la portada, los proyectos o el blog (v3.1 a v3.3).
- Logotipo o marca personal más allá del favicon.
