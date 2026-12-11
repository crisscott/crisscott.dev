# Identidad visual: verde pasto y café

Referencia de diseño del sitio desde v3.0.0 (`specs/002-visual-identity/`). Reemplaza a "Nocturne Editorial", que queda en `docs/archive/v2/direction.md`.

**Estado**: paleta de partida (T001). Es la entrada del design system de Stitch. Las rondas de T003 y T004 pueden ajustar valores; cuando lo hagan, se actualizan aquí junto con la tabla de contraste.

- **Origen**: "Mis colores preferidos son el verde pasto y un café no tan oscuro."
- **Para qué sirve el sitio**: notas técnicas y proyectos públicos que la gente lea y use. La identidad tiene que facilitar la lectura antes que llamar la atención.
- **Lo que no se copia de Stitch**: el HTML exportado no entra al repo. Solo pasan los valores de este documento.

## Principios

1. **Cálido y legible.** Fondos derivados del café, no negros neutros ni violetas. El texto largo es lo más importante de la página.
2. **Dos colores, un acento.** El verde pasto es el único acento. El café es el color de apoyo: etiquetas, realces secundarios y neutros. No hay tercer color.
3. **El verde se gana su lugar.** El degradado verde se reserva para el botón principal, la palabra destacada del titular y los indicadores activos.
4. **Dos verdes con funciones distintas.** El de acento vive en superficies, íconos y texto grande; el "para texto" (`link`) es el único verde para texto normal. El verde pasto `#4C9A2A` contra blanco da unos 3,6:1, así que no se usa para texto pequeño sobre claro.
5. **Oscuro por defecto.** El tema oscuro sigue siendo el predeterminado; el claro es una versión fiel, no otro diseño.
6. **Profundidad por tonos, no por sombras.** Cada superficie sube un tono y lleva un borde de 1 px. La única sombra es el halo suave del botón principal.
7. **Contraste AA en ambos temas.** Cada pareja de la tabla se mide antes de usarse.

## Paleta

### Oscuro (por defecto)

| Token | Valor | Uso |
| --- | --- | --- |
| `bg` | `#1C1612` | Lienzo: café muy oscuro, no negro |
| `surface` | `#261E18` | Tarjetas, navbar |
| `surface-2` | `#312720` | Hover, paneles anidados, chips, código |
| `text` | `#F6F0E7` | Titulares y texto principal (crema) |
| `muted` | `#C4B6A6` | Descripciones y metadatos |
| `border` | `rgb(246 240 231 / 0.10)` | Bordes decorativos |
| `border-strong` | `rgb(246 240 231 / 0.36)` | Bordes de controles (≥ 3:1) |
| `accent-from` | `#6CC24A` | Inicio del degradado (verde pasto claro) |
| `accent-to` | `#4C9A2A` | Fin del degradado (verde pasto) |
| `link` | `#8FD46E` | Enlaces, estado activo y foco |
| `signal` | `#B98457` | Café: puntos de estado, borde de tarjeta en hover |
| `on-accent` | `#1C1612` | Texto sobre el degradado |

### Claro

| Token | Valor | Uso |
| --- | --- | --- |
| `bg` | `#FAF6EF` | Lienzo crema |
| `surface` | `#FFFFFF` | Tarjetas, navbar |
| `surface-2` | `#F1E9DD` | Hover, chips, código |
| `text` | `#2A1F17` | Titulares y texto principal (café oscuro) |
| `muted` | `#68574A` | Descripciones y metadatos |
| `border` | `rgb(42 31 23 / 0.12)` | Bordes decorativos |
| `border-strong` | `rgb(42 31 23 / 0.50)` | Bordes de controles (≥ 3:1) |
| `accent-from` | `#3D7A21` | Inicio del degradado (verde oscurecido para texto blanco) |
| `accent-to` | `#2E6418` | Fin del degradado |
| `link` | `#2E6418` | Enlaces, estado activo y foco |
| `signal` | `#8B5E3C` | Café medio: puntos de estado, borde en hover |
| `on-accent` | `#FFFFFF` | Texto sobre el degradado |

En claro el degradado es más oscuro que en oscuro para que el texto blanco del botón pase AA. El café medio de partida (`#8B5E3C`) se usa tal cual en claro; en oscuro sube a `#B98457` para destacar sobre el fondo.

### Contraste (WCAG 2.x)

Medido con la fórmula de luminancia relativa. Mínimos: 4,5 para texto normal y 3 para texto grande (≥ 24 px, o ≥ 18,66 px en negrita), íconos y bordes de controles. Los bordes translúcidos se miden ya compuestos sobre `bg`.

| Tema | Texto / fondo | Ratio | Mínimo | Resultado |
| --- | --- | --- | --- | --- |
| oscuro | `text` / `bg` | 15.80 | 4,5 | AAA |
| oscuro | `text` / `surface` | 14.47 | 4,5 | AAA |
| oscuro | `text` / `surface-2` | 12.86 | 4,5 | AAA |
| oscuro | `muted` / `bg` | 9.03 | 4,5 | AAA |
| oscuro | `muted` / `surface` | 8.26 | 4,5 | AAA |
| oscuro | `muted` / `surface-2` | 7.34 | 4,5 | AAA |
| oscuro | `link` / `bg` | 10.07 | 4,5 | AAA |
| oscuro | `link` / `surface` | 9.22 | 4,5 | AAA |
| oscuro | `link` / `surface-2` | 8.19 | 4,5 | AAA |
| oscuro | `on-accent` / `accent-from` | 8.06 | 4,5 | AAA |
| oscuro | `on-accent` / `accent-to` | 5.08 | 4,5 | AA |
| oscuro | `accent-from` / `bg` | 8.06 | 3 | AA |
| oscuro | `accent-to` / `bg` | 5.08 | 3 | AA |
| oscuro | `signal` / `bg` | 5.54 | 3 | AA |
| oscuro | `signal` / `surface` | 5.07 | 3 | AA |
| oscuro | `border-strong` / `bg` | 3.07 | 3 | AA |
| claro | `text` / `bg` | 14.92 | 4,5 | AAA |
| claro | `text` / `surface` | 16.07 | 4,5 | AAA |
| claro | `text` / `surface-2` | 13.35 | 4,5 | AAA |
| claro | `muted` / `bg` | 6.39 | 4,5 | AA |
| claro | `muted` / `surface` | 6.88 | 4,5 | AA |
| claro | `muted` / `surface-2` | 5.72 | 4,5 | AA |
| claro | `link` / `bg` | 6.60 | 4,5 | AA |
| claro | `link` / `surface` | 7.11 | 4,5 | AAA |
| claro | `link` / `surface-2` | 5.91 | 4,5 | AA |
| claro | `on-accent` / `accent-from` | 5.24 | 4,5 | AA |
| claro | `on-accent` / `accent-to` | 7.11 | 4,5 | AAA |
| claro | `accent-from` / `bg` | 4.87 | 3 | AA |
| claro | `accent-to` / `bg` | 6.60 | 3 | AA |
| claro | `signal` / `bg` | 5.18 | 3 | AA |
| claro | `signal` / `surface` | 5.58 | 3 | AA |
| claro | `border-strong` / `bg` | 3.12 | 3 | AA |

Cuidados:

- `accent-from` y `accent-to` de oscuro (`#6CC24A`, `#4C9A2A`) no sirven como texto sobre claro. En claro, el verde para texto es `link`.
- `signal` es un color de detalle (puntos, bordes). No se usa para texto largo.

## Tipografía

**Candidata** (se decide en la ronda del hero de T003, FR-007):

- **Actual**: Space Grotesk (variable) para texto, títulos y UI; Instrument Serif itálica solo para una o dos palabras de énfasis en titulares.
- **Alternativa**: la pareja que proponga el design system de Stitch, con un tono más cálido y editorial que acompañe al café (por ejemplo, una sans humanista para el texto y una serif para titulares o énfasis).

Reglas para cualquier pareja: como máximo dos familias, con licencia OFL, servidas desde el sitio con Fontsource (`woff2`, subset latino) y sin CDNs.

La escala conserva los roles actuales; los valores pueden cambiar con la variante elegida.

| Rol | Escritorio | Móvil (< 768 px) | Peso | Interlineado |
| --- | --- | --- | --- | --- |
| `display` | 56 px | 36 px | 700 | 1.1 |
| `h2` | 36 px | 28 px | 700 | 1.2 |
| `h3` | 24 px | 20 px | 600 | 1.33 |
| `body-lg` | 18 px | 18 px | 400 | 1.55 (1.7 en artículos) |
| `body` | 16 px | 16 px | 400 | 1.5 |
| `label` | 12 px | 12 px | 500 | 1.33 |

Títulos y etiquetas en sentence case, nunca en mayúsculas sostenidas.

## Espaciado y layout

Sin cambios respecto a v2: base de 4 px (escala numérica de Tailwind), contenedor de 1280 px como máximo, márgenes laterales de 40 px en escritorio y 24 px en móvil, y 96 px entre secciones en escritorio (64 px en móvil). Los artículos (`.prose-nc`) miden como máximo 42rem.

## Radios

| Token | Valor | Uso |
| --- | --- | --- |
| `sm` | 4 px | Código en línea, detalles |
| `md` | 12 px | Botones, inputs, chips |
| `lg` | 16 px | Tarjetas |
| `xl` | 20 px | Tarjetas destacadas, panel del hero |
| `full` | 9999 px | Píldoras, puntos de estado |

Son los de v2; la hoja de componentes de T004 puede ajustarlos.

## Componentes de referencia

- **Botón primario**: degradado `accent-from` → `accent-to` a 135°, texto `on-accent` semibold, radio `md`; en hover, halo de `accent-from` al 35 %.
- **Botón secundario**: `surface` con borde `border-strong`; en hover pasa a `surface-2`.
- **Tarjeta**: `surface`, borde `border`, radio `lg`, padding de 24 px; en hover, borde `signal` al 35 %.
- **Etiqueta**: `surface-2`, texto `muted`, radio `md` o píldora, con punto de estado `signal` de 6 px.
- **Enlace**: `link`, subrayado con offset de 0,2em en artículos.
- **Foco visible**: contorno de 2 px en `link` con offset de 3 px, en ambos temas.
- **Artículo**: código en `surface-2`, citas con borde izquierdo `border-strong` y texto `muted`, marcadores de lista en `muted`.

## Hero

La constelación de v2 (nodo "Agente" unido a POS, Delivery, ERP y CFDI) se rehace, se reemplaza o se quita según la variante elegida en T003. No puede quedar con los colores anteriores.

## Movimiento

- Animaciones solo CSS, pocas y una sola vez al cargar (1,2 s o menos).
- Con `prefers-reduced-motion` no hay animaciones.
- Nada en bucle.

## No hacer

- Ningún color de Nocturne: violeta, índigo, magenta, coral ni lima.
- Ningún tercer color de acento, ni neón.
- Verde de acento como texto pequeño sobre fondo claro.
- Degradado fuera del botón principal, la palabra destacada del titular y los indicadores activos.
- Eyebrows en MAYÚSCULAS con tracking amplio, fotos de stock, métricas inventadas, teléfono ni dirección.
- Copiar el HTML exportado de Stitch.

## Stitch

Se llena en T003 y T004: id del proyecto, ids de las pantallas aprobadas, variantes descartadas con su motivo y fecha de aprobación.
