# Modelo de datos: Identidad visual nueva (v3.0.0)

No hay datos de aplicación. Las "entidades" son los tokens de diseño, la paleta documentada, las piezas de Stitch y los recursos de marca.

## Token de color (`src/styles/global.css`)

Cada token tiene un valor por tema en `:root, .dark` y `.light`, y se expone como utilitario con `@theme inline`.

| Token | Uso | Regla |
|---|---|---|
| `bg` | Fondo de página | Neutro: grafito casi negro (oscuro) o blanco hueso (claro); no negro puro |
| `surface`, `surface-2` | Tarjetas, bloques de código, menús | Escalones de `bg` hacia el texto |
| `text` | Texto principal | AA con `bg`, `surface` y `surface-2` |
| `muted` | Texto secundario | AA (4,5:1) con `bg`, `surface` y `surface-2` |
| `border`, `border-strong` | Bordes y separadores | Pueden ser translúcidos; `border-strong` ≥ 3:1 con `bg` si delimita un control |
| `accent-from`, `accent-to` | Degradado de acento (botón primario, titulares destacados) | Verde pasto y su variante; sin tercer color |
| `link` | Enlaces y foco | Verde "para texto": AA con `bg` y `surface` |
| `signal` | Etiquetas y realces secundarios | **Café medio** (antes lima) |
| `on-accent` | Texto sobre el acento | AA con `accent-from` y `accent-to` |

**Invariantes**:
- Ningún hex de Nocturne (`#120B24`, `#1B1233`, `#241942`, `#F8F7FF`, `#B8B0D0`, `#FF2E93`, `#FF6B4A`, `#FF7AB8`, `#D9FF00`, `#FAF7FF`, `#F1ECFB`, `#1A1033`, `#5B5275`, `#D6146F`, `#C73E22`, `#B3125A`) en `src/` ni `public/` (SC-001).
- Ningún color fuera de `global.css` y de `design/brand/*.svg` (SC-002).

## Pareja de contraste (`docs/design/identity.md` → tabla de contraste)

| Campo | Regla |
|---|---|
| Tema | `oscuro` o `claro` |
| Texto / fondo | Tokens (por ejemplo `muted` / `surface-2`) |
| Ratio | Con dos decimales, fórmula WCAG 2.x |
| Mínimo | 4,5 (texto normal), 3 (texto grande ≥ 24 px o ≥ 18,66 px en negrita, íconos y bordes de controles) |
| Resultado | `AA`, `AAA` o `falla`; una fila con `falla` bloquea la tarea (SC-003) |

## Tipografía (`identity.md` y `@theme`)

| Campo | Regla |
|---|---|
| `font-sans` | Una familia de Fontsource para texto y títulos |
| `font-serif` (o el énfasis que se elija) | Opcional; segunda y última familia (FR-007) |
| Escala | Se conservan los nombres `text-display`, `text-display-sm`, `text-h2`, `text-h3`, `text-body-lg`, `text-label`; cambian sus valores si la variante lo pide |

## Pieza de Stitch

| Campo | Regla |
|---|---|
| Nombre | Hero escritorio oscuro, hero móvil, hero claro u hoja de componentes |
| Variantes | ≤ 3 por ronda (FR-004) |
| Estado | `generada` → `elegida` o `descartada` (solo la ronda del hero) → `aprobada` |
| Registro | Id de proyecto y de pantalla en `identity.md`, con la fecha de aprobación |

## Recurso de marca (`design/brand/` → `public/`)

| Fuente SVG | Salida | Tamaño |
|---|---|---|
| `design/brand/favicon.svg` | `public/favicon.svg` (copia) | 32×32 de vista |
| `design/brand/apple-touch-icon.svg` | `public/apple-touch-icon.png` | 180×180 |
| `design/brand/og-es.svg` | `public/og-es.png` | 1200×630 |
| `design/brand/og-en.svg` | `public/og-en.png` | 1200×630 |
