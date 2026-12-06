# Dirección visual: Nocturne Editorial

Decisión de T3. Es la referencia que usa T4 para crear los tokens (`@theme` de Tailwind 4) y el layout base.

- **Elegida:** propuesta 2, "Nocturne Editorial", generada en Google Stitch (proyecto privado "crisscott.dev · rediseño AI-first"). Hay pantallas de escritorio oscuro, escritorio claro y móvil oscuro.
- **Descartadas:**
  - Las direcciones A ("Señal": navy con ámbar) y B ("Talavera": cobalto con ocre). Eran muy sobrias, su color no convencía y les faltaba un elemento visual con fuerza.
  - La propuesta 1 de Stitch, "Obsidian": cobalto con bermellón, Syne y esquinas rectas.
- **Lo que pidió Cristopher:** algo audaz y llamativo, con tema oscuro por defecto.
- **Lo que no se copia:** el HTML que exporta Stitch no entra al repo. Solo se toman de ahí los valores de este documento.

## Principios

1. **Oscuro por defecto y con color.** Fondo violeta-índigo profundo, no negro neutro. El claro es una versión fiel del oscuro, no otro diseño.
2. **Un solo acento fuerte.** El gradiente magenta → coral se reserva para el CTA principal, la palabra destacada del titular y los indicadores activos. Si aparece en todas partes, deja de llamar la atención.
3. **El lima es un detalle, nunca un relleno.** Sirve para puntos de estado, de unos 6 px, y bordes de 1 px en hover. Nunca se usa para texto largo ni para fondos grandes.
4. **Voz editorial.** El titular va en Space Grotesk bold y una o dos palabras clave van en Instrument Serif itálica con el gradiente. En el hero, la palabra destacada es "IA".
5. **Elemento visual propio.** En el hero hay una constelación: un nodo "Agente" al centro, unido con curvas finas a nodos redondeados (POS, Delivery, ERP, CFDI). No es un diagrama de flujo, ni una terminal, ni un orbe brillante.
6. **Profundidad por capas tonales, no por sombras.** Cada superficie sube un tono y lleva bordes "fantasma" de 1 px. La única sombra permitida es el halo suave del CTA principal.
7. **Geometría redondeada.** Botones y campos de 12 px, tarjetas de 16 a 20 px y etiquetas tipo píldora.
8. **Sin trucos de plantilla.** Nada de eyebrows en MAYÚSCULAS con tracking amplio, métricas inventadas, fotos de stock, teléfono ni dirección.
9. **Contraste AA en ambos temas.** Este documento ya lo verificó (ver la tabla de contraste) y cualquier color nuevo se mide antes de usarse.

## Paleta

### Oscuro (por defecto)

| Token | Hex | Uso |
| --- | --- | --- |
| `bg` | `#120B24` | Lienzo |
| `surface` | `#1B1233` | Tarjetas, navbar |
| `surface-2` | `#241942` | Hover, paneles anidados, chips |
| `text` | `#F8F7FF` | Titulares y texto principal |
| `muted` | `#B8B0D0` | Descripciones, metadatos |
| `border` | `rgba(248, 247, 255, 0.08)` | Bordes de tarjeta (0.14 en botón secundario) |
| `accent-from` | `#FF2E93` | Inicio del gradiente; también como color sólido |
| `accent-to` | `#FF6B4A` | Fin del gradiente (135°) |
| `link` | `#FF7AB8` | Enlaces de texto y estado activo de la navegación |
| `signal` | `#D9FF00` | Puntos de estado y borde en hover (`rgba(217, 255, 0, 0.35)`) |
| `on-accent` | `#120B24` | Texto sobre el gradiente |

### Claro

| Token | Hex | Uso |
| --- | --- | --- |
| `bg` | `#FAF7FF` | Lienzo |
| `surface` | `#FFFFFF` | Tarjetas, navbar |
| `surface-2` | `#F1ECFB` | Hover, chips |
| `text` | `#1A1033` | Titulares y texto principal |
| `muted` | `#5B5275` | Descripciones, metadatos |
| `border` | `rgba(26, 16, 51, 0.12)` | Bordes |
| `accent-from` | `#D6146F` | Inicio del gradiente |
| `accent-to` | `#C73E22` | Fin del gradiente (135°) |
| `link` | `#B3125A` | Enlaces de texto y estado activo |
| `signal` | `#D9FF00` | Solo puntos con contorno `#1A1033`; sobre claro no se lee solo |
| `on-accent` | `#FFFFFF` | Texto sobre el gradiente |

En el tema claro el gradiente es más oscuro que en el oscuro para que el texto blanco del botón pase AA. Stitch usó el gradiente oscuro también en claro, pero aquí se corrige.

### Contraste verificado (WCAG 2.x)

| Par | Ratio | Resultado |
| --- | --- | --- |
| Oscuro: `text` / `bg` | 17.96 | AA |
| Oscuro: `muted` / `surface` | 8.60 | AA |
| Oscuro: `link` / `bg` | 7.94 | AA |
| Oscuro: `on-accent` / `accent-from` | 5.52 | AA |
| Oscuro: `on-accent` / `accent-to` | 6.78 | AA |
| Claro: `text` / `bg` | 16.99 | AA |
| Claro: `muted` / `bg` | 6.81 | AA |
| Claro: `link` / `bg` | 6.29 | AA |
| Claro: `on-accent` / `accent-from` | 5.01 | AA |
| Claro: `on-accent` / `accent-to` | 5.07 | AA |

Los primeros puntos se ven bien, pero hay dos cuidados:

- El texto blanco sobre el gradiente brillante del tema oscuro no pasa: da 3.46 y 2.82. Por eso, en oscuro el texto del botón es `#120B24`.
- El magenta brillante `#FF2E93` no sirve como texto en el tema claro: da 3.27.

## Tipografía

- **Space Grotesk** (400, 500, 600, 700): titulares, cuerpo y UI.
- **Instrument Serif** (400 itálica): solo el énfasis editorial dentro de titulares.
- Ambas tienen licencia OFL. En T4 se sirven desde el propio sitio con `woff2` y subset latino, no desde Google Fonts.

| Rol | Escritorio | Móvil (< 768 px) | Peso | Interlineado | Tracking |
| --- | --- | --- | --- | --- | --- |
| `display` | 56 px | 36 px | 700 | 1.1 | -0.03em / -0.02em |
| `display-serif` | 56 px | 36 px | 400 itálica | 1.1 | 0 |
| `h2` | 36 px | 28 px | 700 | 1.2 | -0.02em |
| `h3` | 24 px | 20 px | 600 | 1.33 | -0.01em |
| `body-lg` | 18 px | 18 px | 400 | 1.55 | 0 |
| `body` | 16 px | 16 px | 400 | 1.5 | 0 |
| `small` | 14 px | 14 px | 400/500 | 1.43 | 0 |
| `label` | 12 px | 12 px | 500 | 1.33 | 0 |

Los títulos y etiquetas van en sentence case, nunca en mayúsculas sostenidas.

## Espaciado y layout

- Base de 4 px. Escala: 4, 8, 16, 24, 40, 64, 96 px (`xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`).
- El contenedor mide como máximo 1280 px.
- Márgenes laterales: 40 px en escritorio y 24 px en móvil.
- La retícula es de 12 columnas en escritorio (≥ 1024 px), 8 en tablet y 4 en móvil, con canal de 24 px (16 px en móvil).
- Entre secciones hay 96 px de separación en escritorio y 64 px en móvil.
- El hero se divide en texto a la izquierda (7 columnas) y constelación a la derecha (5 columnas). En móvil la constelación pasa debajo de los botones y se simplifica.
- "Qué hago" lleva tres tarjetas en fila en escritorio y apiladas en móvil.

## Radios

| Token | Valor | Uso |
| --- | --- | --- |
| `sm` | 4 px | Detalles pequeños |
| `md` | 12 px | Botones, inputs, chips |
| `lg` | 16 px | Tarjetas |
| `xl` | 20 px | Tarjetas destacadas, panel de la constelación |
| `full` | 9999 px | Píldoras, puntos de estado |

## Componentes de referencia

- **Botón primario:**
  - Gradiente `accent-from` → `accent-to` a 135°, radio de 12 px y padding de 12 × 24 px.
  - Texto en `on-accent`, semibold.
  - En hover lleva el halo `0 8px 24px -4px` del magenta al 35 %.
- **Botón secundario:** `surface` con borde fantasma; en hover pasa a `surface-2`.
- **Tarjeta:**
  - Fondo `surface`, borde fantasma, radio de 16–20 px y padding de 24 px.
  - Ícono en un contenedor `surface-2` de 40 px.
  - En hover, el borde pasa a lima al 35 %.
- **Chip:** fondo `surface-2`, texto `muted`, radio de 12 px o píldora.
- **Punto de estado:** círculo `signal` de 6 px; en claro lleva contorno de 1 px `text`.
- **Foco visible:** contorno de 2 px en `link` con offset de 3 px, en ambos temas.

## Movimiento

- La constelación puede animar el trazo de sus líneas una vez al cargar, en 1.2 s o menos.
- Con `prefers-reduced-motion` no hay animaciones.
- No hay movimiento en bucle.

## Pendiente para fases siguientes

- Las tarjetas de casos y el resto de secciones se diseñan con estos tokens en sus propias tareas.
- No hace falta generar más pantallas en Stitch para empezar T4.
