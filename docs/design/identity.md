# Identidad visual: verde pasto y café

Referencia de diseño del sitio desde v3.0.0 (`specs/002-visual-identity/`). Reemplaza a "Nocturne Editorial", que queda en `docs/archive/v2/direction.md`.

**Estado**: aprobada (T004, 2026-12-11). La primera dirección, con fondos café, se descartó en la ronda 1 de T003 porque el café pesaba demasiado y el hero se parecía al de v2. La base es neutra (grafito y blanco hueso) y el verde pasto y el café son complementarios. Estos valores son los que T005 lleva a `global.css`; si después cambia alguno, se actualiza aquí junto con la tabla de contraste.

- **Origen**: "Mis colores preferidos son el verde pasto y un café no tan oscuro."
- **Para qué sirve el sitio**: notas técnicas y proyectos públicos que la gente lea y use. La identidad tiene que facilitar la lectura antes que llamar la atención.
- **Lo que no se copia de Stitch**: el HTML exportado no entra al repo. Solo pasan los valores de este documento.

## Principios

1. **Base neutra, color con intención.** Fondos y texto en grises neutros (grafito en oscuro, blanco hueso en claro). El verde y el café no tiñen superficies grandes: aparecen en puntos, líneas, partículas y unas pocas palabras. El texto largo es lo más importante de la página.
2. **Dos complementarios, un acento.** El verde pasto es el acento (acción, estado activo, énfasis). El café es el complementario de detalle (puntos de estado, partículas, bordes en hover). Ninguno es color de fondo. No hay tercer color.
3. **El verde se gana su lugar.** El degradado verde se reserva para el botón principal, la palabra destacada del titular y los indicadores activos.
4. **Dos verdes con funciones distintas.** El de acento vive en superficies, íconos y texto grande; el "para texto" (`link`) es el único verde para texto normal. El verde pasto `#4C9A2A` contra blanco da unos 3,6:1, así que no se usa para texto pequeño sobre claro.
5. **Oscuro por defecto.** El tema oscuro sigue siendo el predeterminado; el claro es una versión fiel, no otro diseño.
6. **Profundidad por tonos, no por sombras.** Cada superficie sube un tono y lleva un borde de 1 px. La única sombra es el halo suave del botón principal.
7. **Contraste AA en ambos temas.** Cada pareja de la tabla se mide antes de usarse.

## Referencias (research de sitios tech/dev, 2026-12-11)

Lo que se toma de cada uno, no su diseño:

| Sitio | Qué se toma |
| --- | --- |
| [Supabase](https://supabase.com) | Base casi negra neutra con un solo verde como acento: el verde destaca porque ocupa poco. Es el caso más cercano a esta paleta. |
| [Linear](https://linear.app) | Titular corto y grande, mucho espacio negativo, color solo en detalles. |
| [Vercel](https://vercel.com) | Retícula de líneas finas como fondo y tipografía sans + mono. |
| [Resend](https://resend.com) | Hero con un solo objeto visual fuerte sobre fondo neutro. |
| [GitHub](https://github.com/home) | Partículas y puntos como metáfora de actividad y conexiones. |
| Portafolios personales ([Brittany Chiang](https://brittanychiang.com), [Lee Robinson](https://leerob.com)) | En un sitio personal el nombre, una frase y un CTA bastan; el resto es contenido. |

Patrones comunes en estas referencias, según el [estudio de Evil Martians de 100 landing pages de dev tools](https://evilmartians.com/chronicles/we-studied-100-devtool-landing-pages-here-is-what-actually-works-in-2025): oscuro por defecto, hero centrado o con un solo objeto visual, texto sin tono de venta, y etiquetas en monoespaciada como detalle técnico. Las bento grids ya se ven como tendencia gastada, así que se evitan.

Para las partículas: con menos de unas 50 a 80, elementos con animación CSS escalonada bastan y no ocupan el hilo principal; el canvas solo compensa con cientos o miles. Con movimiento reducido se muestra un fotograma quieto en lugar de quitar el campo ([web.dev, prefers-reduced-motion](https://web.dev/articles/prefers-reduced-motion)).

## Paleta

### Oscuro (por defecto)

| Token | Valor | Uso |
| --- | --- | --- |
| `bg` | `#0E0F10` | Lienzo: grafito casi negro, neutro |
| `surface` | `#16181A` | Tarjetas, navbar |
| `surface-2` | `#1F2124` | Hover, paneles anidados, chips, código |
| `text` | `#EDEDEB` | Titulares y texto principal |
| `muted` | `#A3A4A6` | Descripciones y metadatos |
| `border` | `rgb(237 237 235 / 0.08)` | Bordes decorativos, líneas de la retícula |
| `border-strong` | `rgb(237 237 235 / 0.38)` | Bordes de controles (≥ 3:1) |
| `accent-from` | `#6CC24A` | Inicio del degradado (verde pasto claro) |
| `accent-to` | `#4C9A2A` | Fin del degradado (verde pasto) |
| `link` | `#8FD46E` | Enlaces, estado activo y foco |
| `signal` | `#B98457` | Café: puntos de estado, partículas, borde de tarjeta en hover |
| `on-accent` | `#0E0F10` | Texto sobre el degradado |

### Claro

| Token | Valor | Uso |
| --- | --- | --- |
| `bg` | `#FAFAF9` | Lienzo blanco hueso |
| `surface` | `#FFFFFF` | Tarjetas, navbar |
| `surface-2` | `#F1F1EF` | Hover, chips, código |
| `text` | `#17181A` | Titulares y texto principal |
| `muted` | `#5E6064` | Descripciones y metadatos |
| `border` | `rgb(23 24 26 / 0.10)` | Bordes decorativos, líneas de la retícula |
| `border-strong` | `rgb(23 24 26 / 0.48)` | Bordes de controles (≥ 3:1) |
| `accent-from` | `#3D7A21` | Inicio del degradado (verde oscurecido para texto blanco) |
| `accent-to` | `#2E6418` | Fin del degradado |
| `link` | `#2E6418` | Enlaces, estado activo y foco |
| `signal` | `#8B5E3C` | Café medio: puntos de estado, partículas, borde en hover |
| `on-accent` | `#FFFFFF` | Texto sobre el degradado |

Los verdes y cafés son los mismos de la primera dirección; solo cambian los neutros. En claro el degradado es más oscuro que en oscuro para que el texto blanco del botón pase AA. El café medio de partida (`#8B5E3C`) se usa tal cual en claro; en oscuro sube a `#B98457` para destacar sobre el fondo.

**Proporción de color** (guía para Stitch y la revisión visual): alrededor de 90 % neutros, 7 % verde y 3 % café en cualquier pantalla. Si el café se nota antes que el verde, sobra café.

### Contraste (WCAG 2.x)

Medido con la fórmula de luminancia relativa. Mínimos: 4,5 para texto normal y 3 para texto grande (≥ 24 px, o ≥ 18,66 px en negrita), íconos y bordes de controles. Los bordes translúcidos se miden ya compuestos sobre `bg`.

| Tema | Texto / fondo | Ratio | Mínimo | Resultado |
| --- | --- | --- | --- | --- |
| oscuro | `text` / `bg` | 16.37 | 4,5 | AAA |
| oscuro | `text` / `surface` | 15.19 | 4,5 | AAA |
| oscuro | `text` / `surface-2` | 13.77 | 4,5 | AAA |
| oscuro | `muted` / `bg` | 7.69 | 4,5 | AAA |
| oscuro | `muted` / `surface` | 7.14 | 4,5 | AAA |
| oscuro | `muted` / `surface-2` | 6.47 | 4,5 | AA |
| oscuro | `link` / `bg` | 10.79 | 4,5 | AAA |
| oscuro | `link` / `surface` | 10.01 | 4,5 | AAA |
| oscuro | `link` / `surface-2` | 9.08 | 4,5 | AAA |
| oscuro | `on-accent` / `accent-from` | 8.64 | 4,5 | AAA |
| oscuro | `on-accent` / `accent-to` | 5.45 | 4,5 | AA |
| oscuro | `accent-from` / `bg` | 8.64 | 3 | AA |
| oscuro | `accent-to` / `bg` | 5.45 | 3 | AA |
| oscuro | `signal` / `bg` | 5.94 | 3 | AA |
| oscuro | `signal` / `surface` | 5.51 | 3 | AA |
| oscuro | `signal` / `surface-2` (comentarios de código) | 5.00 | 4,5 | AA |
| oscuro | `border-strong` / `bg` | 3.19 | 3 | AA |
| claro | `text` / `bg` | 17.01 | 4,5 | AAA |
| claro | `text` / `surface` | 17.77 | 4,5 | AAA |
| claro | `text` / `surface-2` | 15.71 | 4,5 | AAA |
| claro | `muted` / `bg` | 6.03 | 4,5 | AA |
| claro | `muted` / `surface` | 6.30 | 4,5 | AA |
| claro | `muted` / `surface-2` | 5.57 | 4,5 | AA |
| claro | `link` / `bg` | 6.81 | 4,5 | AA |
| claro | `link` / `surface` | 7.11 | 4,5 | AAA |
| claro | `link` / `surface-2` | 6.29 | 4,5 | AA |
| claro | `on-accent` / `accent-from` | 5.24 | 4,5 | AA |
| claro | `on-accent` / `accent-to` | 7.11 | 4,5 | AAA |
| claro | `accent-from` / `bg` | 5.02 | 3 | AA |
| claro | `accent-to` / `bg` | 6.81 | 3 | AA |
| claro | `signal` / `bg` | 5.34 | 3 | AA |
| claro | `signal` / `surface` | 5.58 | 3 | AA |
| claro | `signal` / `surface-2` (comentarios de código) | 4.93 | 4,5 | AA |
| claro | `border-strong` / `bg` | 3.15 | 3 | AA |

Cuidados:

- `accent-from` y `accent-to` de oscuro (`#6CC24A`, `#4C9A2A`) no sirven como texto sobre claro. En claro, el verde para texto es `link`.
- `signal` es un color de detalle (puntos, bordes). No se usa para texto largo; la única excepción son los comentarios en bloques de código sobre `surface-2`, que pasan 4,5:1. En el código, las cadenas van en `link` y el resto en `text` y `muted`.

## Tipografía

**Elegida en T003 (ronda 2, 2026-12-11)**:

- **Geist** (variable) para texto, titulares y UI.
- **JetBrains Mono** (variable) solo para etiquetas, metadatos, el logotipo `crisscott` y código.
- Sustituyen a Space Grotesk e Instrument Serif. La ronda 1 probó esa pareja y otras dos editoriales con serif, y ninguna convenció. La serif itálica desaparece: el énfasis del titular es solo color.
- Paquetes: `@fontsource-variable/geist` y `@fontsource-variable/jetbrains-mono` (OFL-1.1); se instalan en T005.

Reglas para cualquier pareja: como máximo dos familias, con licencia OFL, servidas desde el sitio con Fontsource (`woff2`, subset latino) y sin CDNs.

Escala aprobada en T004 (mismos roles que v2; cambian tamaños, pesos y tracking):

| Rol | Familia | Escritorio | Móvil (< 768 px) | Peso | Interlineado | Tracking |
| --- | --- | --- | --- | --- | --- | --- |
| `display` | Geist | 64 px | 36 px | 600 | 1.05 | -0.03em |
| `h2` | Geist | 36 px | 28 px | 600 | 1.2 | -0.02em |
| `h3` | Geist | 24 px | 20 px | 600 | 1.3 | -0.01em |
| `body-lg` | Geist | 18 px | 18 px | 400 | 1.6 (1.7 en artículos) | 0 |
| `body` | Geist | 16 px | 16 px | 400 | 1.5 | 0 |
| `label` | JetBrains Mono | 12 px | 12 px | 500 | 1.33 | 0 |

Títulos y etiquetas en sentence case, nunca en mayúsculas sostenidas.

## Espaciado y layout

Sin cambios respecto a v2: base de 4 px (escala numérica de Tailwind), contenedor de 1280 px como máximo, márgenes laterales de 40 px en escritorio y 24 px en móvil, y 96 px entre secciones en escritorio (64 px en móvil). Los artículos (`.prose-nc`) miden como máximo 42rem.

## Radios

| Token | Valor | Uso |
| --- | --- | --- |
| `sm` | 4 px | Código en línea, detalles |
| `md` | 8 px | Botones, inputs, chips, bloques de código |
| `lg` | 12 px | Tarjetas |
| `xl` | 16 px | Paneles grandes (reserva; ninguna pieza aprobada lo usa todavía) |
| `full` | 9999 px | Píldoras, puntos de estado |

Ajustados en T004: más rectos que en v2 (botones de 12 a 8 px, tarjetas de 16 a 12 px). Ya no hay panel en el hero.

## Componentes de referencia

Aprobados en la hoja de componentes de T004 (ver "Stitch").

- **Navbar**: `crisscott` en JetBrains Mono con punto `accent-from` de 6 px; enlaces en `muted`, el activo en `link` con subrayado de 2 px; separador vertical antes de idioma y tema. En reposo es transparente; con scroll pasa a `surface` con borde inferior `border`.
- **Botón primario**: degradado `accent-from` → `accent-to` a 135°, texto `on-accent` en Geist 600, radio `md`; en hover, halo de `accent-from` al 35 %; en foco, el contorno general.
- **Botón secundario**: `surface` con borde `border-strong` y texto `text`; en hover pasa a `surface-2`.
- **Enlace con flecha**: `link` con "→" al final, sin subrayado ("Ver todos los proyectos →", "Ver el proyecto →").
- **Tarjeta de caso**: `surface`, borde `border`, radio `lg`, padding de 24 px; título `h3`, una línea en `muted`, fila de etiquetas y enlace con flecha. En hover, borde `signal` al 35 %.
- **Tarjeta de nota**: igual, con metadatos en `label` (`2026-12-11 · 6 min`) sobre el título.
- **Etiqueta**: JetBrains Mono 12 px sobre `surface-2`, borde `border`, radio `md`, con punto `signal` de 6 px. La píldora de estado usa radio `full`.
- **Enlace en texto**: `link`, subrayado con offset de 0,2em.
- **Foco visible**: contorno de 2 px en `link` con offset de 3 px, en ambos temas.
- **Artículo** (columna de 42rem): `h2` y `body-lg` con interlineado 1.7; viñetas en `muted`; cita con borde izquierdo de 2 px `border-strong` y texto `muted` sin cursiva; código en línea en `surface-2` con radio `sm`; bloque de código en `surface-2`, borde `border`, radio `md`, texto en `text`/`muted`, cadenas en `link` y comentarios en `signal`.
- **Footer**: borde superior `border`; "© 2026 Cristopher Scott" en `muted` a la izquierda; GitHub, LinkedIn, código fuente y la versión en JetBrains Mono `muted` a la derecha.

## Hero

La constelación de v2 se reemplaza por un **campo de partículas**: puntos pequeños sobre el fondo neutro, casi todos en `muted` con baja opacidad y unos pocos en verde (`accent-from`/`link`) y café (`signal`). Variante aprobada en T003: **"Campo de señales"** (ver "Stitch").

Composición (desde v3.3.0, variante A de `specs/005-home-refocus/`, ver "Portada"):

- Navbar mínima y transparente: `crisscott` en mono con un punto verde a la izquierda; enlaces, idioma y tema a la derecha.
- Hero **compacto**, no a pantalla completa: su altura la marca el contenido, para que en 1280 × 800 se vea debajo el inicio de "Últimas notas". El bloque de texto se alinea al borde izquierdo del contenedor, el mismo de las secciones de abajo, con un ancho máximo de unos 20ch para el titular y 60ch para el párrafo.
- Titular de unos 56 px en Geist 600 con tracking ajustado; solo "IA" lleva el degradado verde. Debajo, un párrafo en `muted` y dos botones: "Leer las notas" (principal) y "Ver proyectos" (secundario). En un idioma sin notas queda solo "Ver proyectos", como principal.
- Sin píldora de disponibilidad, botones de email o CV, ni fila de dominios: la disponibilidad y el CV pasan a "Sobre mí" y contacto.
- Detrás, a todo lo ancho: retícula de líneas al 4 % y la red de partículas, tenue, con un velo radial del color `bg` en la zona del texto.
- **Móvil**: texto alineado a la izquierda, titular de unos 34 px, botones apilados a todo el ancho y la mitad de partículas.

Hasta v3.2.0 el hero ocupaba toda la pantalla, centrado, con la píldora "Disponible para proyectos", los botones de contacto y CV y la fila "POS · ERP · CFDI · Delivery · Agentes de IA".

Reglas del campo:

- Solo CSS: elementos posicionados (o un SVG inline) con `@keyframes`, sin canvas, sin librerías y sin JavaScript para animar.
- Unas 120 partículas en escritorio y la mitad en móvil; en CSS solo derivan unas 40, el resto (y las líneas) va en un SVG quieto. No tapan el texto: el titular queda sobre una zona despejada o con un velo de `bg`.
- Decorativo: `aria-hidden="true"` y sin contenido que haya que leer.
- No cuenta como LCP ni mueve el layout (posición absoluta, sin CLS).

## Página de proyecto

Elegida por Cristopher en T001 de v3.1.0 (`specs/003-public-projects/`): **A, una columna** (pantalla `ac9e5e48469941ef817ccf80dbe4b9bb` en Stitch). Sirve para `/proyectos/<slug>/` y `/en/projects/<slug>/`.

Composición, de arriba abajo, en el contenedor de 1280 px:

- **Cabecera** alineada a la izquierda:
  - etiqueta en `label` con punto `signal` ("Proyecto · Activo" o "Proyecto · Archivado");
  - título en `display`;
  - resumen en `body-lg` y `muted`, con un ancho máximo de unos 60ch.
- **Acciones** en una fila: botón primario "Repositorio en GitHub", botón secundario con la release (si hay) y enlace con flecha a la demo (si hay).
- **Ficha**: una tarjeta (`surface`, borde `border`, radio `lg`) con cuatro celdas en fila. Cada celda lleva la etiqueta en `label` y el valor en Geist:
  - licencia;
  - estado, con punto `signal`;
  - papel de la IA;
  - stack, con etiquetas.

  En móvil se acomoda en dos columnas; el papel de la IA y el stack van a todo el ancho.
- **Métricas**: tres tarjetas en fila, con el número en JetBrains Mono `accent-from` y la etiqueta en `muted`. En móvil se apilan. Si el proyecto no tiene métricas, la fila no se muestra.
- **Móvil** (pantalla `d7b2d9ea7f884a78965836b73b106615`): los botones van a todo el ancho y el enlace a la demo queda debajo. Cada métrica es una tarjeta compacta, con la etiqueta a la izquierda y el número a la derecha. Los bloques de código se desplazan en horizontal. Los botones conservan Geist (en la maqueta salieron en mono).
- **Artículo**: la columna de 42rem centrada (ver "Componentes de referencia"), con los `h2` del MDX, los bloques de código y la captura de la demo.

Ajustes al pasarla al sitio:

- Sin botón "Copiar" en los bloques de código: necesitaría JavaScript.
- Los textos y la versión del footer salen del contenido y de `package.json`, no de la maqueta.

Descartadas:

- **B, cabecera en dos columnas** (`1e1724b8776b45be91691317ffd8d385`): el stack se aprieta en tres renglones y en móvil acaba igual que A.
- **C, barra lateral fija** (`d72f25c40acd4baba6f4d0be46255a62`): obliga a decidir dónde va la barra en móvil y aleja las métricas del texto de la cabecera.

## Blog

Elegido por Cristopher en T003 de v3.2.0 (`specs/004-blog-hub/`). Las tres piezas comparten la misma fila de nota y la misma columna.

### Índice de notas: B, filas editoriales

Pantalla `0e6f9edc01f543fc9907b666ec9e4f18` en Stitch; móvil `1a0422a696e0487183e12c4344c8539a`. Sirve para `/notas/` y `/en/notes/`.

- **Cabecera**:
  - etiqueta `label` en `accent` ("Notas técnicas");
  - título en `display`;
  - introducción en `body-lg` y `muted`;
  - enlace secundario "RSS" a la derecha del título.
- **Etiquetas**: chips en JetBrains Mono con su número, por ejemplo "IA (2)". Enlazan a su página, en orden de más a menos notas.
- **Lista**: filas sin tarjeta, separadas por `border`. En escritorio la fecha y el tiempo de lectura van en una columna mono a la izquierda; en móvil van arriba del título. Después vienen el título (enlace), la descripción en `muted` y las etiquetas.

### Nota: C, columna estrecha

Pantalla `106be1679c6d4c4898c1d01395f71787`; móvil `908ef1d7068f4387953f830efc584c32`.

- **Cabecera**:
  - enlace "← Notas";
  - fecha y tiempo de lectura en mono;
  - título en `display`;
  - descripción;
  - etiquetas enlazadas.
- **Cuerpo**: la columna de 42rem. Los bloques de código se desplazan dentro de su caja.
- **Al final**:
  - "Notas relacionadas", una lista con divisores (título, fecha mono y etiquetas), que no se muestra si no hay;
  - anterior y siguiente como dos cajas con borde, lado a lado en escritorio y apiladas en móvil. Si falta una, la caja no se dibuja.

### Etiqueta: A, con las filas del índice

Pantalla `3e25cf3ca89f40f782b35af6d18d4c73`; móvil `57ac38b38e294972b10f9facfeaa7612`. Sirve para `/notas/etiquetas/<slug>/` y `/en/notes/tags/<slug>/`.

- **Cabecera**:
  - enlace "← Todas las notas";
  - etiqueta `label` "Etiqueta";
  - nombre en `display`;
  - número de notas en mono.
- **Lista**: las mismas filas del índice. La etiqueta actual se resalta (borde y texto `accent`), y "Otras etiquetas" va debajo con sus números.

### Ajustes al pasarlo al sitio

- El logotipo conserva el punto antes del nombre. Las fechas usan el formato largo del sitio, y el footer y la versión salen del sitio, no de la maqueta.
- El código de las maquetas es de relleno; los colores del código son los de "Resaltado de código".

### Descartadas

- **Índice A, tarjetas** (`44734e4303ae4ca7b1404de8ebb5f253`): mucho borde para tres notas; las filas se leen más rápido.
- **Índice C, barra lateral de etiquetas** (`b0c7ed786d0c40ea9ca4131bec690621`): en móvil la barra acaba arriba o abajo de todas formas.
- **Nota A, una columna con tarjetas al final** (`6e972ad3018c4c789e9ce8ff33ea77c1`): las relacionadas compiten con el artículo.
- **Nota B, riel lateral** (`ed5795fcec87480cb842cc3592f2d027`): separa fecha y etiquetas del título y en móvil se pierde.
- **Etiqueta B, filas con barra lateral** (`dbd3fbfe6c46426183952c76dd1e5a9d`): con dos notas la barra queda vacía a media página.

## Portada

Elegida por Cristopher en T002 y T004 de v3.3.0 (`specs/005-home-refocus/`). Orden de secciones: hero, últimas notas, proyectos, sobre mí y contacto.

### Hero: A, compacto

Pantalla `d73275984176403ab33f7ec314e243b6` en Stitch; móvil `2fedf8470de7405ea55791ac6912d9ef`. Composición en "Hero".

Textos aprobados el 2026-12-15:

- ES: "Notas técnicas y proyectos abiertos sobre IA y software empresarial." y "Soy Cristopher Scott, desarrollador fullstack. Escribo lo que aprendo construyendo software con agentes de IA y publico herramientas que puedes instalar y usar."
- EN: "Technical notes and open-source projects on AI and enterprise software." y "I'm Cristopher Scott, a full-stack developer. I write about what I learn building software with AI agents and publish tools you can install and use."

Ajustes al pasarlo al sitio: la fila de "Últimas notas" de la maqueta es de relleno; su diseño es el de abajo.

### Últimas notas: C, destacada y dos columnas

Pantalla `e902f371636d4c5d95432ca2ff2b0155` en Stitch; móvil (junto con Proyectos) `c487870e61bf42ceab7516d5b2008e09`. Elegida el 2026-12-18.

- Encabezado: `h2` "Últimas notas" y a la derecha el enlace "Todas las notas →" (en móvil, debajo del título).
- La nota más reciente va destacada: fecha y lectura en mono, título grande (`text-display-sm`), descripción y etiquetas.
- Las dos siguientes van en dos columnas separadas por un borde de 1 px; en móvil se apilan en una columna.
- Con una sola nota solo se ve la destacada; sin notas en el idioma, la sección no se muestra.

### Proyectos: C, tarjeta con terminal

Pantalla corregida `f3c2c47ee6944e5fabc873185c3306cb` (sale de `bf2cdf11236143fc9ef2d24ce012e67f`). Elegida el 2026-12-18.

- Tarjeta ancha: a la izquierda estado, título, resumen, stack y enlaces; a la derecha una terminal plana (`surface`, borde de 1 px, radio 8 px, barra con tres puntos grises). En móvil la terminal va debajo de los enlaces.
- La terminal muestra la salida de ejemplo del README del Asistente CFDI (`cfdi validate retencion.xml` → `INVÁLIDO` → `[error] IMP-002`), no texto inventado. `INVÁLIDO` y `[error]` en `signal`, el código en `link`, el resto en `muted`. Nada de rojo.
- Al pasarlo al sitio la terminal lleva `overflow-x-auto`: en la maqueta las líneas largas se cortan.
- La tarjeta ancha con terminal es solo para un proyecto. Desde la v3.3.2 hay dos (Asistente CFDI y Breakout) y la portada usa tarjetas normales, sin terminal: dos columnas con dos proyectos y tres desde el tercero en escritorio; una columna en móvil.

### Sobre mí y contacto: A, dos columnas y franja de contacto

Pantalla `50674933a04d4c829bb6d08bf1770ead`; móvil `5dd6fcf5a6e743368cf722a589a39470`. Elegida el 2026-12-18.

- "Sobre mí": a la izquierda la pastilla de estado, el `h2`, el párrafo y "Descargar CV"; a la derecha una tarjeta con experiencia (puesto · empresa y periodo), formación en una línea y stack principal en chips. En móvil, una columna y el periodo debajo del puesto.
- "Hablemos" va en su propia tarjeta debajo, con el correo como botón principal, el CV y los enlaces a LinkedIn y GitHub. En móvil los botones ocupan todo el ancho.
- En las maquetas móviles los botones salieron en mono; en el sitio se usan los `Button` de siempre, en Geist.

Párrafo aprobado el 2026-12-18:

- ES: "Soy desarrollador fullstack con más de 7 años integrando sistemas empresariales: puntos de venta, ERP, facturación electrónica (CFDI) y plataformas de delivery. Hoy uso agentes de IA en todo el ciclo de desarrollo y escribo aquí lo que aprendo."
- EN: "I'm a full-stack developer with more than 7 years of experience integrating enterprise systems: point of sale, ERP, electronic invoicing (CFDI) and delivery platforms. Today I use AI agents across the whole development cycle and write here about what I learn."

### Descartadas

- **Hero B, alineado a la izquierda con red densa a la derecha** (`4b7a8dcaf43143f0bf2d2171e16602c7`): la red compite con el titular y el texto queda fuera del contenedor de las otras secciones.
- **Hero C, dos columnas con la nota más reciente** (`079a204bbd214c66a98ad4ee574c89ee`): repite la misma nota justo arriba de "Últimas notas".
- **Últimas notas A, filas del índice** (`2e8d23fee69442aa90f162fdaaf0c6a5`) y **B, lista compacta** (`aadbe63fbd1040499d09d921a4b63fde`).
- **Proyectos A, tarjeta ancha** (`f9ffcab12d4644d1af03d0fec716343c`) y **B, fila editorial** (`7a9c07b4fa3c4bf18c32aed804969a83`).
- **Sobre mí B** (`5b70ccf50547407db6e0e4b39dba35f3`): salió casi idéntica a A. **C, una sola tarjeta** (`f26f71f639cf4d1a8b407de6e19e9093`): junta dos secciones distintas.

## Recursos de marca

Las fuentes son SVG en `design/brand/`, con los hex de la paleta oscura y las fuentes de Fontsource cargadas con `@font-face` desde `node_modules` (por eso se exportan desde la raíz del repo, después de `pnpm install`).

- **Favicon** (`favicon.svg`, copia directa en `public/`): cuadro grafito con el monograma CS, la C en `text` y la S en `accent-from`, separadas por un corte diagonal. El concepto se generó con ChatGPT y se redibujó a mano en SVG con la paleta del sitio. El mismo dibujo, sin esquinas redondeadas, es `apple-touch-icon.svg` (iOS las redondea).
- **Open Graph del blog** (`og-notes-es.svg`, `og-notes-en.svg`): la misma base (retícula, partículas y velo) con la píldora "Notas técnicas" / "Technical notes", el titular "Notas sobre IA, software empresarial y desarrollo" con "IA" en verde, la fila de temas y `crisscott.dev/notas` en `link`. La usan el índice de notas, las etiquetas y cada nota.
- **Open Graph** (`og-es.svg`, `og-en.svg`): logotipo `crisscott`, el titular del hero ("Notas técnicas y proyectos abiertos sobre IA y software empresarial.") con "IA" en verde y `crisscott.dev` en `link`, sobre la retícula y la red de partículas con velo `bg` en la zona del texto. Desde v3.3.0, sin la píldora de disponibilidad ni la fila de dominios.

Exportar los PNG con Chrome headless (macOS):

```bash
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for f in og-es og-en og-notes-es og-notes-en; do
  "$CHROME" --headless=new --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 \
    --window-size=1200,630 --screenshot="public/$f.png" "file://$PWD/design/brand/$f.svg"
done
"$CHROME" --headless=new --hide-scrollbars --window-size=180,180 \
  --screenshot=public/apple-touch-icon.png "file://$PWD/design/brand/apple-touch-icon.svg"
cp design/brand/favicon.svg public/favicon.svg
```

`--allow-file-access-from-files` y `--virtual-time-budget` dejan que Chrome cargue las fuentes antes de la captura; sin ellos el texto sale en la fuente del sistema.

## Resaltado de código

Los bloques de código usan el tema `css-variables` de Shiki, mapeado a los tokens en `.prose-nc pre` (`global.css`). Contraste medido sobre `surface-2` (specs/004-blog-hub, FR-007):

| Token de Shiki | Color | Oscuro (`#1f2124`) | Claro (`#f1f1ef`) |
|---|---|---|---|
| Texto, palabras clave, constantes y funciones | `text` | 13,77:1 | 15,71:1 |
| Parámetros y puntuación | `muted` | 6,47:1 | 5,57:1 |
| Cadenas | `link` | 9,08:1 | 6,29:1 |
| Comentarios | `signal` | 5,00:1 | 4,93:1 |

Todo pasa AA (≥ 4,5:1). Si cambia un token, se vuelve a medir.

## Movimiento

- Animaciones solo CSS y pocas. Las de interfaz (entrada del hero, hover) duran 1,2 s o menos y corren una sola vez.
- **Excepción**: la deriva lenta del campo de partículas del hero puede ir en bucle. Solo anima `transform` y `opacity`, con ciclos de 20 s o más, y nada parpadea más de 3 veces por segundo.
- Con `prefers-reduced-motion` no hay animaciones: el campo queda quieto como una imagen.

## No hacer

- Ningún color de Nocturne: violeta, índigo, magenta, coral ni lima.
- Ningún tercer color de acento, ni neón.
- Verde o café como color de fondo de secciones o superficies grandes.
- Verde de acento como texto pequeño sobre fondo claro.
- Degradado fuera del botón principal, la palabra destacada del titular y los indicadores activos.
- Eyebrows en MAYÚSCULAS con tracking amplio, fotos de stock, métricas inventadas, teléfono ni dirección.
- Copiar el HTML exportado de Stitch.

## Stitch

Proyecto: `crisscott.dev v3` (`projects/17685696584201812217`).

| Ronda | Pantallas | Resultado |
| --- | --- | --- |
| T003, ronda 1 (2026-12-11) | `500a9147…` (Space Grotesk + Instrument Serif), `7c5fd200…` (Fraunces + Plus Jakarta Sans), `b9fbeb6e…` (Newsreader + DM Sans) | Descartadas: fondo café demasiado dominante y composición muy parecida a v2. Cumplió FR-007 (una variante con la pareja actual y dos con parejas propuestas). |

| T003, ronda 2 (2026-12-11) | `69137af8…` "Campo de señales" (Geist + JetBrains Mono, base neutra) → ajustada en `1d67b546…` (unas 120 partículas, una sola "IA" verde) | **Aprobada** el 2026-12-11. Las variantes "Terminal" (`3ed60572…`) y "Retícula" (`2075c049…`) llegaron tarde, cuando la solicitud ya había expirado. "Retícula" se descarta; "Terminal" no se usa en el hero, pero su ventana de terminal queda como referencia para otra sección (ver abajo). |

| T004, derivadas (2026-12-11) | `b3a84b9c…` hero móvil (375 px, texto alineado a la izquierda), `c591ca2a…` hero en tema claro | **Aprobadas** el 2026-12-11. En móvil el texto va alineado a la izquierda. |
| T004, hoja de componentes (2026-12-11) | En dos pantallas por tema. Oscuro: `41a0bf66…` "Componentes 1 · Controles" (navbar, botones, etiquetas, enlaces, footer) y `a957d6e8…` "Componentes 2 · Contenido" (tarjetas y bloque de artículo). Claro: `c618f2c0…` "Componentes 2 · Contenido (claro)"; "Componentes 1 · Controles (claro)" pedida, la solicitud expiró antes de devolver la pantalla. La primera petición de hoja completa en oscuro también expiró y no apareció. | **Aprobada** el 2026-12-11. "Componentes 1 · Controles (claro)" no llegó a aparecer en el proyecto; sus valores salen de la paleta clara, ya aprobada con el hero claro y "Componentes 2 · Contenido (claro)". |
| 005 T002, hero (2026-12-15) | `d7327598…` A compacto, `4b7a8dca…` B a la izquierda, `079a204b…` C dos columnas; móvil de A `2fedf847…` | **A aprobada** el 2026-12-15, con su móvil y los textos. B y C descartadas (ver "Portada"). |
| 005 T004, secciones de la portada (2026-12-18) | Últimas notas `2e8d23fe…` A, `aadbe63f…` B, `e902f371…` C; Proyectos `f9ffcab1…` A, `7a9c07b4…` B, `bf2cdf11…` C (corregida en `f3c2c47e…` con la salida real); Sobre mí `50674933…` A, `5b70ccf5…` B, `f26f71f6…` C; móviles `c487870e…` y `5dd6fcf5…` | **Notas C, Proyectos C y Sobre mí A aprobadas** el 2026-12-18, con sus móviles y el párrafo de "Sobre mí" (ver "Portada"). |

Las rondas siguientes y las pantallas aprobadas se agregan aquí.

### Ideas para otras secciones

- **Terminal de agente** (pedida por Cristopher para otra sección, no para el hero): una ventana de terminal plana (`surface`, borde de 1 px, radio 8 px, barra con tres puntos grises) que muestra en JetBrains Mono el registro breve de un agente, por ejemplo `$ agent run --target erp`, `✓ conectado a POS`, `✓ CFDI timbrado`, `→ sincronizando delivery…`, con las palomitas en verde y un punto café. Candidata para "Cómo trabajo" o para la página de un caso. Referencia visual: la pantalla `3ed60572…` ("Portada - Variante Terminal"). Se ajusta en Stitch como pieza aparte cuando toque esa sección; no entra en v3.0.0 salvo que se agregue a sus tareas. En v3.3.0 se usa en la tarjeta de Proyectos de la portada, con la salida real del Asistente CFDI (ver "Portada").
